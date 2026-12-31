// 提供考试结果、个人统计及诊断报告任务与摘要接口。
import { Prisma } from '@prisma/client'
import { randomUUID } from 'node:crypto'
import { z } from 'zod'
import { getQuestionAnswer, resolveQuestionLanguage } from '../utils/questionDocument.js'
import { prisma } from '../services/prisma.js'
import { requireAvailableDiagnosticHistory } from '../middleware/diagnosticHistory.js'
import { requireAuth } from '../middleware/auth.js'
import { success, fail } from '../utils/response.js'
import { formatQuestionRow } from '../utils/questionSync.js'
import { diagnosticHistoryQuestionFields, parseDiagnosticHistorySnapshot } from '../utils/diagnosticHistorySnapshot.js'
import { parseJsonField, parseJsonArray, parseJsonObject } from '../utils/jsonField.js'
import { orderQuestionsForResult } from '../utils/questionOrder.js'
import { hasPracticeRecordAccess } from '../services/freePracticeAccess.js'
import { attemptQuestionSelect, formatQuestionForAttempt } from './papers-shared.js'
import { createAsyncRouter } from '../utils/asyncRouter.js'
import { buildMockPaperNumber, formatMockPaperSequenceNo } from '../utils/mockPaperNumber.js'
import { REPORT_VIEW_ACTION } from '../constants/operationAudit.js'
import { computeScores } from '../services/scoring.js'
import type { QuestionResult } from '../services/scoring.js'
import { logRuntimeError } from '../utils/runtimeLogger.js'
import { setOperationAuditContext } from '../middleware/operationAudit.js'
import { diagnosticViewSummary } from '../utils/diagnosticAudit.js'
import {
  ensureDiagnosticReportTask,
  regenerateDiagnosticReportTask,
  retryDiagnosticReportTask,
  scheduleDiagnosticReportWorker,
  supportsAttemptDiagnosticReport,
} from '../services/diagnosticReportTask.js'
import {
  canUpgradeDiagnosticReport,
  productVersionForReportVersion,
} from '../constants/diagnosticReport.js'
import {
  indexSnapshotQuestionModules,
  parseModuleExamSnapshot,
  singleModuleExamTitle,
} from '../services/moduleExamSession.js'
import {
  ANSWER_RECORD_STATE,
  type AnswerRecordState,
  DIAGNOSTIC_REPORT_TASK_STATUS,
  DIAGNOSTIC_ASSEMBLY,
  EXAM_TYPE,
  EXAM_TYPES,
  EXAM_RECORD_STATUS,
  PAPER_TYPE,
  QUESTION_BANK_PAPER_TYPES,
  REAL_PAPER_TYPES,
  isExamType,
  isAnswerRecordState,
  isMockPaperType,
  normalizePaperType,
  paperTypeWhereValues,
} from '../constants/domain.js'

import { safeJsonParse, parseQueryList, parseDateBoundary, parsePositiveInt, getQuestionKey, buildAnswerRecordRows, countCorrectAnswers, ExamResponseInput, normalizeExamResponses, responseMaps, usesContinuousExamClock, buildExamDeadline, continuousExamDurationSeconds, replaceAnswerRecords, collectSyllabusCodes, jsonPointsHaveCode, calculateNinePointScore } from './exam-shared.js'
export const examResultRouter = createAsyncRouter()

examResultRouter.get('/profile-stats', requireAuth, async (req, res) => {
  try {
    const userId = req.user!.userId
    const [diagnosticRecords, diagnosticSessions, answeredRows] = await Promise.all([
      prisma.examRecord.findMany({
        where: {
          userId,
          status: 'submitted',
          examType: { in: EXAM_TYPES },
          paperId: { not: 'question-bank' },
          paper: { paperType: { in: [...REAL_PAPER_TYPES] } },
        },
        select: {
          examType: true,
          totalQuestions: true,
          correctCount: true,
        },
      }),
      prisma.diagnosticSession.findMany({
        where: {
          userId,
          status: 'linked',
          examType: { in: EXAM_TYPES },
        },
        select: {
          examType: true,
          totalQuestions: true,
          correctCount: true,
        },
      }),
      prisma.answerRecord.findMany({
        where: {
          examRecord: {
            userId,
            status: 'submitted',
            examType: { in: EXAM_TYPES },
          },
        },
        select: {
          questionId: true,
          examRecord: { select: { examType: true } },
        },
      }),
    ])
    const scoresByExamType = new Map<string, number[]>()
    const answeredQuestionsByExamType = new Map<string, Set<string>>()
    const stats: Record<string, {
      estimatedScore: number | null
      answeredQuestionCount: number
      diagnosticExamCount: number
    }> = {}

    for (const examType of EXAM_TYPES) {
      scoresByExamType.set(examType, [])
      answeredQuestionsByExamType.set(examType, new Set())
      stats[examType] = {
        estimatedScore: null,
        answeredQuestionCount: 0,
        diagnosticExamCount: 0,
      }
    }


    for (const item of [...diagnosticRecords, ...diagnosticSessions]) {
      const score = calculateNinePointScore(item.examType, item.totalQuestions, item.correctCount)
      if (score === null) continue
      scoresByExamType.get(item.examType)?.push(score)
      stats[item.examType].diagnosticExamCount += 1
    }

    for (const row of answeredRows) {
      answeredQuestionsByExamType.get(row.examRecord.examType)?.add(row.questionId)
    }

    for (const examType of EXAM_TYPES) {
      const scores = scoresByExamType.get(examType) || []
      const average = scores.length
        ? scores.reduce((sum, score) => sum + score, 0) / scores.length
        : null
      stats[examType].estimatedScore = average === null ? null : Math.round(average * 10) / 10
      stats[examType].answeredQuestionCount = answeredQuestionsByExamType.get(examType)?.size || 0
    }

    res.json(success({ stats }))
  } catch (e: any) {
    logRuntimeError('exam.profile_stats_failed', e)
    res.status(500).json(fail(e.message || 'Get profile stats failed'))
  }
})

// Exam result
// 解析查看资格
examResultRouter.get('/:id/review-access', requireAuth, async (req, res) => {
  const record = await prisma.examRecord.findFirst({
    where: { id: req.params.id, userId: req.user!.userId },
    select: { examType: true, paperId: true, practiceSource: true, practiceNotebookId: true, practiceSnapshot: true },
  })
  if (!record) {
    res.status(404).json(fail('Exam record not found'))
    return
  }
  res.json(success({
    examType: record.examType,
    allowed: await hasPracticeRecordAccess(req.user!.userId, record),
  }))
})

const redoSubmission = z.object({
  requestId: z.string().uuid(),
  selectedAnswer: z.string().trim().min(1).max(64),
  durationSeconds: z.number().int().nonnegative().max(2147483647),
})

// 记录单题重做
examResultRouter.post('/:id/mistakes/:questionId/redo', requireAuth, requireAvailableDiagnosticHistory, async (req, res) => {
  const input = redoSubmission.safeParse(req.body)
  if (!input.success) {
    res.status(422).json(fail('重做答案无效，请重新选择。'))
    return
  }
  const userId = req.user!.userId
  const { id: examRecordId, questionId } = req.params
  const record = await prisma.examRecord.findFirst({
    where: { id: examRecordId, userId, status: EXAM_RECORD_STATUS.SUBMITTED },
    select: { examType: true, paperId: true, practiceSource: true, practiceNotebookId: true, practiceSnapshot: true },
  })
  if (!record) {
    res.status(404).json(fail('Exam record not found'))
    return
  }
  if (!(await hasPracticeRecordAccess(userId, record))) {
    res.status(403).json(fail('当前会员已到期，续费后即可继续查看题目解析。', 'ANALYSIS_MEMBERSHIP_REQUIRED'))
    return
  }
  const summary = await prisma.wrongQuestionSummary.findFirst({
    where: { userId, questionId, removedAt: null, attempts: { some: { examRecordId } } },
    select: { id: true, question: { select: { content: true, solution: true } } },
  })
  if (!summary) {
    res.status(404).json(fail('该题不属于本次答卷'))
    return
  }
  const { requestId, selectedAnswer, durationSeconds } = input.data
  const { options } = resolveQuestionLanguage(summary.question.content, 'content')
  if (!options.some((option: { label: string }) => option.label === selectedAnswer)) {
    res.status(422).json(fail('重做答案无效，请重新选择。'))
    return
  }
  const isCorrect = getQuestionAnswer(summary.question).includes(selectedAnswer)
  // 同一次展开只收录首次提交，网络重试返回已保存的判分结果。
  const summaryId = summary.id
  await prisma.mistakeRedo.createMany({
    data: [{ summaryId, examRecordId, requestId, selectedAnswer, durationSeconds, isCorrect }],
    skipDuplicates: true,
  })
  const saved = await prisma.mistakeRedo.findUniqueOrThrow({
    where: { summaryId_requestId: { summaryId, requestId } },
    select: { selectedAnswer: true, isCorrect: true },
  })
  res.json(success(saved))
})

// 答卷解析与错题重做
examResultRouter.get(['/:id/result', '/:id/diagnostic-wrong-questions', '/:id/mock-wrong-questions', '/:id/mistakes/:questionId/redo'], requireAuth, requireAvailableDiagnosticHistory, async (req, res) => {
  try {
    const examRecord = await prisma.examRecord.findFirst({
      where: { id: req.params.id, userId: req.user!.userId },
    })

    if (!examRecord) {
      res.status(404).json(fail('Exam record not found'))
      return
    }

    if (examRecord.status !== EXAM_RECORD_STATUS.SUBMITTED || !examRecord.submittedAt) {
      res.status(409).json(fail('考试尚未交卷，暂不能查看结果', 'EXAM_NOT_SUBMITTED'))
      return
    }

    // 读取答案前重新验证权益，旧链接及预检后刚好到期的请求也不能获取解析。
    if (!(await hasPracticeRecordAccess(req.user!.userId, examRecord))) {
      res.status(403).json(fail('当前会员已到期，续费后即可继续查看题目解析。', 'ANALYSIS_MEMBERSHIP_REQUIRED'))
      return
    }

    // 重做沿用原答卷的归属、有效期和权益校验，只读取该错题的作答白名单。
    if (req.params.questionId) {
      const answer = await prisma.answerRecord.findFirst({
        where: { examRecordId: examRecord.id, questionId: req.params.questionId, isCorrect: false },
        select: { question: { select: attemptQuestionSelect } },
      })
      if (!answer) {
        res.status(404).json(fail('该题不属于本次答卷'))
        return
      }
      res.set('Cache-Control', 'no-store')
      res.json(success({ requestId: randomUUID(), question: formatQuestionForAttempt(answer.question) }))
      return
    }

    const answers = await prisma.answerRecord.findMany({
      where: { examRecordId: examRecord.id },
    })

    const unorderedQuestionRows = await prisma.question.findMany({
      where: { id: { in: answers.map((answer) => answer.questionId) } },
    })
    const questionRows = orderQuestionsForResult(unorderedQuestionRows)
    const storedPositionsAreComplete = answers.every((answer) => Number.isInteger(answer.position))
      && new Set(answers.map((answer) => answer.position)).size === answers.length
    const orderedAnswers = storedPositionsAreComplete
      ? [...answers].sort((left, right) => Number(left.position) - Number(right.position))
      : questionRows.flatMap((question) => {
          const answer = answers.find((item) => item.questionId === question.id)
          return answer ? [answer] : []
        })
    const questionMap = new Map(questionRows.map((question) => [question.id, question]))
    const snapshotQuestionModules = indexSnapshotQuestionModules(
      parseModuleExamSnapshot(examRecord.structureSnapshot),
    )

    const needPaperMeta = examRecord.paperId !== 'question-bank'
    const paper = needPaperMeta
      ? await prisma.paper.findUnique({
          where: { id: examRecord.paperId },
          select: {
            id: true,
            title: true,
            paperType: true,
            assemblyType: true,
            year: true,
            duration: true,
            code: true,
            mockPaperSet: {
              select: {
                seriesId: true,
                series: { select: { sequenceNo: true } },
                version: true,
                modules: {
                  select: {
                    id: true,
                    code: true,
                    title: true,
                    seriesId: true,
                    series: { select: { sequenceNo: true } },
                    version: true,
                    sourceModule: {
                      select: {
                        seriesId: true,
                        series: { select: { sequenceNo: true } },
                        version: true,
                      },
                    },
                  },
                },
              },
            },
          },
        })
      : null

    const isAnnualDiagnostic = paper?.assemblyType === DIAGNOSTIC_ASSEMBLY.ANNUAL
      || paper?.assemblyType === DIAGNOSTIC_ASSEMBLY.RETIRED
    const historicalPaper = parseDiagnosticHistorySnapshot(examRecord.structureSnapshot)?.sourcePaper
    const viewingDiagnosticWrongQuestions = req.path.endsWith('/diagnostic-wrong-questions')
    const viewingMockWrongQuestions = req.path.endsWith('/mock-wrong-questions')
    if (viewingMockWrongQuestions && !isMockPaperType(paper?.paperType)) {
      res.status(400).json(fail('该记录不是模考', 'MOCK_RECORD_REQUIRED'))
      return
    }
    if (viewingDiagnosticWrongQuestions && normalizePaperType(paper?.paperType) !== PAPER_TYPE.REAL_PAPER) {
      res.status(400).json(fail('该记录不是诊断测试', 'DIAGNOSTIC_RECORD_REQUIRED'))
      return
    }
    // 年度选科的全卷题号来自本次答卷，旧组合卷仍保留原题号；模块归属始终按快照恢复。
    const answeredQuestions = orderedAnswers.flatMap((answerRecord, answerIndex) => {
      const question = questionMap.get(answerRecord.questionId)
      if (!question) return []
      const formatted = formatQuestionRow(question)
      const snapshotModule = snapshotQuestionModules.get(question.id)
      return [{
        ...formatted,
        ...(snapshotModule
          ? {
              module_code: snapshotModule.code,
              module_order: snapshotModule.order,
              module_question_number: snapshotModule.questionNumber,
            }
          : {}),
        number: isAnnualDiagnostic ? answerIndex + 1 : (
          examRecord.paperId === 'question-bank'
          || isMockPaperType(paper?.paperType)
        ) && Number.isInteger(answerRecord.position)
          ? Number(answerRecord.position) + 1
          : question.number,
        ...diagnosticHistoryQuestionFields(examRecord.structureSnapshot, question.id),
        questionId: question.id,
        selectedAnswer: answerRecord.selectedAnswer,
        isCorrect: answerRecord.isCorrect,
        durationSeconds: answerRecord.durationSeconds,
      }]
    })

    const questionsWithResults: QuestionResult[] = answeredQuestions.map((q: any) => ({
      subject: q.subject ?? null,
      moduleCode: q.module_code ?? null,
      isCorrect: q.isCorrect ?? false,
      number: q.number ?? null,
    }))
    const scoring = computeScores(examRecord.examType, questionsWithResults)
    const practiceSnapshot = parseJsonObject(examRecord.practiceSnapshot)
    const notebookName = typeof practiceSnapshot.notebookName === 'string'
      ? practiceSnapshot.notebookName.trim()
      : ''
    const moduleSnapshot = parseModuleExamSnapshot(examRecord.structureSnapshot)
    const singleModule = moduleSnapshot?.mockExamMode === 'single'
      ? moduleSnapshot.modules[0] || null
      : null
    // 模块可以从旧父容器释放，结果页仍按答卷冻结的模块身份恢复其独立编号。
    const snapshotModule = singleModule && moduleSnapshot?.mockModuleId
      ? await prisma.mockPaperModule.findUnique({
          where: { id: moduleSnapshot.mockModuleId },
          select: {
            id: true,
            code: true,
            title: true,
            seriesId: true,
            series: { select: { sequenceNo: true } },
            version: true,
            sourceModule: {
              select: {
                seriesId: true,
                series: { select: { sequenceNo: true } },
                version: true,
              },
            },
          },
        })
      : null
    const currentModule = snapshotModule || paper?.mockPaperSet?.modules.find((module) => (
      module.id === moduleSnapshot?.mockModuleId || module.code === singleModule?.code
    ))
    const canonicalModule = currentModule?.sourceModule || currentModule
    const resultPaperTitle = singleModule && canonicalModule?.series
      ? singleModuleExamTitle(
          examRecord.examType,
          singleModule.code,
          canonicalModule.series.sequenceNo,
          currentModule?.title || singleModule.title,
        )
      : singleModule?.title || historicalPaper?.title || paper?.title || ''

    // 专用错题入口在权限校验及题目读取成功后记录，普通解析和错题本入口不计入此行为。
    if (viewingMockWrongQuestions) {
      // 单项卷按原始系列编号展示，不能借用所属完整卷的编号。
      const sequenceNo = singleModule ? canonicalModule?.series?.sequenceNo : paper?.mockPaperSet?.series?.sequenceNo
      const moduleLabel = singleModule?.subject.replace(/^Paper([12])$/, 'Paper $1')
      const title = [examRecord.examType, moduleLabel, sequenceNo && formatMockPaperSequenceNo(sequenceNo)].filter(Boolean).join(' ')
      setOperationAuditContext(req, { summary: `查看 ${title} 模考错题记录` })
    } else if (viewingDiagnosticWrongQuestions) {
      setOperationAuditContext(req, {
        summary: diagnosticViewSummary(examRecord.examType, paper?.year, examRecord.structureSnapshot, 'wrong-questions'),
        resourceType: 'ExamRecord',
        resourceId: examRecord.id,
      })
    }
    res.json(success({
      examRecord: {
        id: examRecord.id,
        examType: examRecord.examType,
        totalQuestions: examRecord.totalQuestions,
        correctCount: examRecord.correctCount,
        durationSeconds: examRecord.durationSeconds,
        startedAt: examRecord.startedAt,
        submittedAt: examRecord.submittedAt,
        status: examRecord.status,
        practiceNotebookName: notebookName || null,
        paper: examRecord.paperId === 'question-bank'
          ? {
              id: 'question-bank',
              title: '题库练习',
              paperType: PAPER_TYPE.AI_PAPER,
              year: new Date().getFullYear(),
              duration: 60,
              code: null,
            }
          : paper

          ? {
              id: paper.id,
              title: resultPaperTitle,
              paperType: paper.paperType,
              year: historicalPaper?.year ?? paper.year,
              duration: historicalPaper?.duration ?? (isAnnualDiagnostic && moduleSnapshot
                ? moduleSnapshot.modules.reduce((total, module) => total + module.durationSeconds, 0) / 60
                : paper.duration),
              ...(!isMockPaperType(paper.paperType) ? { code: historicalPaper ? historicalPaper.code : paper.code } : {}),
              seriesId: singleModule ? canonicalModule?.seriesId || null : paper.mockPaperSet?.seriesId || null,
              sequenceNo: singleModule
                ? buildMockPaperNumber(examRecord.examType, canonicalModule?.series?.sequenceNo, canonicalModule?.version, singleModule.code)
                : buildMockPaperNumber(examRecord.examType, paper.mockPaperSet?.series?.sequenceNo, paper.mockPaperSet?.version),
              version: singleModule
                ? canonicalModule?.version || 1
                : paper.mockPaperSet?.version || (isMockPaperType(paper.paperType) ? 1 : null),
            }
          : null,
      },
      questions: answeredQuestions,
      scoring,
    }))
  } catch (e: any) {
    logRuntimeError('exam.result_failed', e)
    res.status(500).json(fail(e.message || '鑾峰彇缁撴灉澶辫触'))
  }
})

// 诊断报告生成状态
examResultRouter.get('/:id/diagnostic-report/status', requireAuth, requireAvailableDiagnosticHistory, async (req, res) => {
  try {
    const examRecord = await prisma.examRecord.findFirst({
      where: { id: req.params.id, userId: req.user!.userId },
      include: {
        paper: { select: { paperType: true } },
        diagnosticReportTask: true,
      },
    })
    if (!examRecord) {
      res.status(404).json(fail('Exam record not found'))
      return
    }
    if (!supportsAttemptDiagnosticReport(
      examRecord.paper.paperType,
      examRecord.structureSnapshot,
    )) {
      res.status(400).json(fail('Only diagnostic and mock-paper records have this report'))
      return
    }
    if (examRecord.status !== EXAM_RECORD_STATUS.SUBMITTED || !examRecord.submittedAt) {
      res.status(409).json(fail('Diagnostic report is available after submission'))
      return
    }

    if (!examRecord.diagnosticReportTask) {
      await ensureDiagnosticReportTask(examRecord.id, req.user!.userId)
    }
    const [task, report] = await Promise.all([
      prisma.diagnosticReportTask.findUnique({ where: { examRecordId: examRecord.id } }),
      prisma.diagnosticReport.findUnique({
        where: { examRecordId: examRecord.id },
        select: { examRecordId: true },
      }),
    ])
    if (!task) {
      res.status(500).json(fail('诊断分析任务创建失败'))
      return
    }

    const messageByStage: Record<string, string> = {
      answers_saved: '答卷已安全保存',
      fixed_calculating: '正在计算成绩与能力表现',
      module_analyzing: '正在分析各考试模块',
      roi_analyzing: '正在定位高价值提升方向',
      path_analyzing: '正在生成个性化学习路径',
      report_saving: '正在保存诊断报告',
      completed: '诊断报告生成完成',
    }
    res.json(success({
      status: task.status,
      stage: task.stage,
      progress: task.progress,
      message: task.status === DIAGNOSTIC_REPORT_TASK_STATUS.FAILED
        ? '最新一次诊断分析失败'
        : messageByStage[task.stage] || '正在生成诊断报告',
      reportKind: task.reportKind,
      reportExamRecordId: task.status === DIAGNOSTIC_REPORT_TASK_STATUS.COMPLETED
        ? report?.examRecordId || null
        : null,
      errorMessage: task.status === DIAGNOSTIC_REPORT_TASK_STATUS.FAILED ? task.errorMessage : null,
      generationMode: task.generationMode,
    }))
  } catch (error: any) {
    logRuntimeError('diagnostic_report.status_failed', error)
    res.status(500).json(fail(error.message || '获取诊断分析状态失败'))
  }
})

// 失败的诊断报告重新分析
examResultRouter.post('/:id/diagnostic-report/retry', requireAuth, requireAvailableDiagnosticHistory, async (req, res) => {
  try {
    await retryDiagnosticReportTask(req.params.id, req.user!.userId)
    const task = await prisma.diagnosticReportTask.findUnique({ where: { examRecordId: req.params.id } })
    res.json(success({
      status: task?.status || DIAGNOSTIC_REPORT_TASK_STATUS.PENDING,
      stage: task?.stage || 'answers_saved',
      progress: task?.progress ?? 10,
    }))

  } catch (error: any) {
    logRuntimeError('diagnostic_report.retry_failed', error)
    res.status(500).json(fail(error.message || '重新分析失败'))
  }
})

// 升级已完成诊断报告
examResultRouter.post('/:id/diagnostic-report/regenerate', requireAuth, requireAvailableDiagnosticHistory, async (req, res) => {
  try {
    await regenerateDiagnosticReportTask(req.params.id, req.user!.userId)
    const task = await prisma.diagnosticReportTask.findUnique({ where: { examRecordId: req.params.id } })
    res.json(success({
      status: task?.status || DIAGNOSTIC_REPORT_TASK_STATUS.PENDING,
      stage: task?.stage || 'answers_saved',
      progress: task?.progress ?? 10,
    }))
  } catch (error: any) {
    logRuntimeError('diagnostic_report.regenerate_failed', error)
    res.status(500).json(fail(error.message || '升级诊断报告失败'))
  }
})

// 按考试记录读取该次测试独立持久化的诊断报告
examResultRouter.get('/:id/diagnostic-report/summary', requireAuth, requireAvailableDiagnosticHistory, async (req, res) => {
  try {
    const examRecord = await prisma.examRecord.findFirst({
      where: { id: req.params.id, userId: req.user!.userId },
      include: {
        paper: { select: {
          paperType: true, year: true,
          mockPaperSet: { select: { series: { select: { sequenceNo: true } } } },
        } },
        diagnosticReportTask: true,
      },
    })
    if (!examRecord) {
      res.status(404).json(fail('Exam record not found'))
      return
    }
    // 两类报告共用接口，按本人答卷的真实来源记录，避免模考失败请求归入诊断。
    const mockReport = isMockPaperType(examRecord.paper.paperType)
    if (mockReport) {
      const sequenceNo = examRecord.paper.mockPaperSet?.series?.sequenceNo
      const number = sequenceNo ? ` ${formatMockPaperSequenceNo(sequenceNo)}` : ''
      setOperationAuditContext(req, {
        action: REPORT_VIEW_ACTION.MOCK,
        summary: `查看 ${examRecord.examType}${number} 模考报告`,
      })
    }
    if (!supportsAttemptDiagnosticReport(
      examRecord.paper.paperType,
      examRecord.structureSnapshot,
    )) {
      res.status(400).json(fail('Only diagnostic and mock-paper records have this report'))
      return
    }
    if (examRecord.status !== EXAM_RECORD_STATUS.SUBMITTED || !examRecord.submittedAt) {
      res.status(409).json(fail('Diagnostic report is available after submission'))
      return
    }

    if (!examRecord.diagnosticReportTask) {
      await ensureDiagnosticReportTask(examRecord.id, req.user!.userId)
    }
    const [task, report] = await Promise.all([
      prisma.diagnosticReportTask.findUnique({ where: { examRecordId: examRecord.id } }),
      prisma.diagnosticReport.findUnique({
        where: { examRecordId: examRecord.id },
      }),
    ])
    if (!report) {
      res.status(409).json(fail(
        task?.status === DIAGNOSTIC_REPORT_TASK_STATUS.FAILED
          ? '诊断报告生成失败，请重新分析'
          : '诊断报告仍在生成中',
        task?.status === DIAGNOSTIC_REPORT_TASK_STATUS.FAILED ? 'REPORT_FAILED' : 'REPORT_PENDING',
      ))
      return
    }

    // 报告正文成功读取才计为一次查看，状态轮询与尚未生成的请求不会进入成功统计。
    if (!mockReport) {
      setOperationAuditContext(req, {
        summary: diagnosticViewSummary(examRecord.examType, examRecord.paper.year, examRecord.structureSnapshot, 'report'),
      })
    }
    res.json(success({
      report: report.result,
      meta: {
        reportExamRecordId: report.examRecordId,
        generationMode: report.generationMode,
        reportVersion: report.reportVersion,
        productVersion: productVersionForReportVersion(report.reportVersion),
        canUpgrade: canUpgradeDiagnosticReport(report.reportKind, report.reportVersion),
        completedAt: report.completedAt,
        sourcePaperType: examRecord.paper.paperType,
      },
    }))
  } catch (error: any) {
    logRuntimeError('diagnostic_report.summary_failed', error)
    res.status(500).json(fail(error.message || '读取诊断报告失败'))
  }
})
