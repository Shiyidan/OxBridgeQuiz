<!-- 答题结果入口：诊断真题按考试类型分流，题库练习在当前页展示解析。 -->
<template>
  <div :class="{ 'practice-report': !inlineMistake }">
    <NavBar v-if="!inlineMistake" />
    <component :is="inlineMistake ? 'div' : 'main'" :class="{ 'report-main': !inlineMistake }">
      <div v-if="loading" class="state-card">
        {{ t(inlineMistake ? '正在加载题目…' : '正在识别报告类型...') }}
      </div>
      <DiagnosticExpiredNotice v-else-if="paperExpired" />
      <div v-else-if="membershipRequired" class="state-card">
        <p>{{ t('当前会员已到期，续费后即可继续查看题目解析。') }}</p>
        <AppButton type="primary" @click="analysisMembershipOpen = true">{{
          t('立即续费')
        }}</AppButton>
        <AppButton v-if="!inlineMistake" type="text" @click="returnToSource">{{ t(returnLabel) }}</AppButton>
      </div>
      <div v-else-if="loadError" class="state-card state-card--error">
        {{ translateDiagnosticError(loadError) }}
        <AppButton v-if="inlineMistake" type="text" @click="loadAnalysis">{{ t('重试') }}</AppButton>
      </div>
      <section v-else-if="redoQuestion">
        <QuestionCard
          v-model:language="redoLanguage"
          :question="redoQuestion"
          :index="0"
          variant="exam"
          show-language-switcher
          :selected-answer="redoSelection"
          :disabled="redoSaving"
          @select="redoSelection = $event"
        />
        <div class="redo-actions">
          <span v-if="redoError" role="alert">{{ translateDiagnosticError(redoError) }}</span>
          <AppButton type="primary" :loading="redoSaving" :disabled="!redoSelection" @click="submitRedo">
            {{ t('提交答案') }}
          </AppButton>
        </div>
      </section>
      <section v-else class="practice-result">
        <p v-if="inlineMistake?.result" class="redo-result" :class="{ correct: correctCount }" role="status">
          {{ t(correctCount ? '本次重做正确' : '本次重做错误') }}
        </p>
        <header v-if="!inlineMistake" class="analysis-page-header">
          <AppButton type="text" :icon="Back" @click="returnToSource">
            {{ t(returnLabel) }}
          </AppButton>
          <i aria-hidden="true"></i>
          <h1>{{ t(analysisPageTitle) }}</h1>
        </header>
        <div
          class="analysis-page-content"
          :class="{ 'analysis-page-content--with-history': showMistakeAttemptHistory }"
        >
          <ExamQuestionAnalysis
            :show-favorite="!inlineMistake"
            :questions="questions"
            :record-id="examId"
            :correct-count="correctCount"
            :initial-question-id="resolvedTargetQuestionId"
            :single-question-mode="singleQuestionMode"
            scroll-to-question-on-select
            navigation-scroll
            :group-by="analysisSource === 'question-bank' ? 'syllabus' : 'module'"
          >
            <template v-if="showMistakeAttemptHistory && !inlineMistake" #question-actions>
              <AppButton
                class="remove-mistake-button"
                type="text"
                size="small"
                :icon="Delete"
                icon-only
                :aria-label="t('移出错题本')"
                :disabled="removingMistake"
                @click="openRemoveMistake"
              />
            </template>
          </ExamQuestionAnalysis>
          <MistakeAttemptTimeline
            v-if="showMistakeAttemptHistory"
            :items="mistakeAttempts"
            :total="mistakeAttemptTotal"
            :module-label="questionModuleLabel"
            :loading="mistakeAttemptsLoading"
            :error="mistakeAttemptsError"
            @retry="loadMistakeAttemptHistory"
          />
        </div>
      </section>
    </component>
    <AnalysisMembershipDialog
      v-model="analysisMembershipOpen"
      :exam-type="recordExamType"
      @renewed="loadAnalysis"
    />
    <AppDialog
      v-if="!inlineMistake"
      v-model="removeMistakeOpen"
      :title="t('移出错题本')"
      :confirm-text="t('确认移出')"
      confirm-type="danger"
      :loading="removingMistake"
      @confirm="confirmRemoveMistake"
    >
      <p>{{ t('确定将这道题移出错题本吗？') }}</p>
      <p>{{ t('仅从错题本移除，作答记录和收藏会保留。再次做错时会重新收录。') }}</p>
      <p v-if="removeMistakeError" class="remove-mistake-error" role="alert">
        {{ translateDiagnosticError(removeMistakeError) }}
      </p>
    </AppDialog>
  </div>
</template>

<script setup lang="ts">
import { t, translateDiagnosticError } from '@/locales'

import DiagnosticExpiredNotice from '@/components/DiagnosticExpiredNotice.vue'
import { hasApiErrorCode } from '@/utils/request'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Back, Delete } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import NavBar from '@/components/NavBar.vue'
import AppButton from '@/components/AppButton.vue'
import AppDialog from '@/components/AppDialog.vue'
import AnalysisMembershipDialog from '@/components/AnalysisMembershipDialog.vue'
import ExamQuestionAnalysis from '@/components/report/ExamQuestionAnalysis.vue'
import QuestionCard from '@/components/QuestionCard.vue'
import { useQuestionLanguage } from '@/composables/useQuestionLanguage'
import type { AttemptQuestion } from '@/types'
import MistakeAttemptTimeline from '@/views/mistakeNotebook/MistakeAttemptTimeline.vue'
import {
  getDiagnosticReportStatus,
  getExamResultData,
  getExamReviewAccess,
  getMistakeAttemptHistory,
  getMistakeRedoQuestion,
  submitMistakeRedo,
  type MistakeRedoResult,
  recordMistakeQuestionView,
  removeMistakeQuestions,
  type ExamQuestion,
  type MistakeAttemptHistoryItem,
} from '@/api/exam'
import { PAPER_TYPE, normalizePaperType } from '@/constants/paperTypes'
import { getApiErrorMessage } from '@/utils/request'

interface PaperMeta {
  id: string
  title: string
  paperType: string
  year?: number
  duration?: number
  code?: string | null
}

type ReportQuestion = ExamQuestion & { id: string }

const QUESTION_MODULE_LABELS: Record<string, string> = {
  maths1: 'Mathematics 1',
  maths2: 'Mathematics 2',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  paper1: 'Paper 1',
  paper2: 'Paper 2',
}

// 错题本原地展开时由列表提供答卷和题目，独立解析页仍从路由定位。
const props = defineProps<{
  inlineMistake?: { recordId: string; questionId: string; mode: 'redo' | 'analysis'; result?: MistakeRedoResult }
}>()
const emit = defineEmits<{ submitRedo: [result: MistakeRedoResult] }>()
const redoQuestion = ref<AttemptQuestion>()
const redoSelection = ref<string>()
const redoSaving = ref(false)
const redoError = ref('')
let redoRequestId = ''
let redoStartedAt = 0
const redoLanguage = useQuestionLanguage(() => redoQuestion.value?.id, () => props.inlineMistake?.recordId)

// 保存成功后才展示服务端判分与最新轨迹，失败时保留选择供重试。
async function submitRedo() {
  if (redoSaving.value || !redoSelection.value || !props.inlineMistake) return
  redoSaving.value = true
  redoError.value = ''
  try {
    const result = await submitMistakeRedo(examId.value, props.inlineMistake.questionId, {
      requestId: redoRequestId,
      selectedAnswer: redoSelection.value,
      durationSeconds: Math.round((performance.now() - redoStartedAt) / 1000),
    })
    if (detailActive) emit('submitRedo', result)
  } catch (error) {
    redoError.value = getApiErrorMessage(error, '重做记录保存失败，请重试。')
    analysisMembershipOpen.value = hasApiErrorCode(error, 'ANALYSIS_MEMBERSHIP_REQUIRED')
  } finally {
    redoSaving.value = false
  }
}

const route = useRoute()
const router = useRouter()
const loading = ref(true)
const paperExpired = ref(false)
const loadError = ref('')
const correctCount = ref(0)
const questions = ref<ReportQuestion[]>([])
const paper = ref<PaperMeta | null>(null)
const isDiagnosticRecord = ref(false)
const recordExamType = ref('')
const membershipRequired = ref(false)
const analysisMembershipOpen = ref(false)
const practiceNotebookName = ref('')
const mistakeAttempts = ref<MistakeAttemptHistoryItem[]>([])
const mistakeAttemptTotal = ref(0)
const mistakeAttemptsLoading = ref(false)
const mistakeAttemptsError = ref('')
const removeMistakeOpen = ref(false)
const removingMistake = ref(false)
const removeMistakeError = ref('')
let detailActive = true
// 离开详情后迟到的加载结果不能形成查看记录。
onBeforeUnmount(() => {
  detailActive = false
})

// 当前答卷 ID 用于读取结果并决定后续进入哪一种报告页面。
const examId = computed(() => props.inlineMistake?.recordId ?? String(route.params.id || ''))

// 专用逐题解析路由需要保留在当前页，不能再被诊断报告自动分流逻辑重定向。
const isQuestionReview = computed(() => Boolean(props.inlineMistake) || route.name === 'exam-question-review')

// questionId 用于错题本单题模式；诊断报告则通过模块与正式题号定位整卷中的目标题。
const targetQuestionId = computed(() =>
  props.inlineMistake?.questionId ??
  (typeof route.query.questionId === 'string' ? route.query.questionId : undefined),
)
// 将报告链接携带的模块编码规范化，配合科目内题号定位解析。
const targetModuleId = computed(() =>
  typeof route.query.moduleId === 'string' ? route.query.moduleId.trim().toLowerCase() : '',
)
// 仅接受正整数题号，避免无效深链接误定位到其他题目。
const targetQuestionNumber = computed(() => {
  const value = Number(route.query.questionNumber)
  return Number.isInteger(value) && value > 0 ? value : null
})
const resolvedTargetQuestionId = ref<string | undefined>(targetQuestionId.value)

// 错题本使用专用单题模式，不能从当前入口回退为整卷解析。
const singleQuestionMode = computed(() => Boolean(isQuestionReview.value && targetQuestionId.value))

// 诊断历史和模考记录的错题回顾只展示本次错误或未作答题目。
const wrongOnlyMode = computed(() => route.query.wrongOnly === '1')

// 普通练习标题优先使用试卷标题，缺失时回退到题目科目。
const examTitle = computed(() => paper.value?.title || questions.value[0]?.subject || '题库练习')

// 旧版模考回顾链接误标为诊断记录，按模考入口识别这些链接。
const cameFromMockExam = computed(() => route.query.from === 'mock-exam')

// 题目业务来源和页面来路分开解析，错题本返回不能被诊断/题库分类覆盖。
const analysisSource = computed<'diagnostic' | 'question-bank' | 'mock-exam'>(() => {
  if (cameFromMockExam.value || route.query.recordSource === 'mock-exam') return 'mock-exam'
  if (route.query.recordSource === 'diagnostic') return 'diagnostic'
  if (route.query.recordSource === 'question-bank') return 'question-bank'
  if (route.query.from === 'diagnostic') return 'diagnostic'
  if (route.query.from === 'question-bank') return 'question-bank'
  return isDiagnosticRecord.value ? 'diagnostic' : 'question-bank'
})

// 错题本入口单独决定返回行为，并允许携带已校验的列表筛选地址。
const cameFromMistakeNotebook = computed(
  () => Boolean(props.inlineMistake) || route.query.from === 'mistake-notebook',
)
// 诊断历史的错题入口返回年份列表，不依赖报告是否已生成。
const cameFromAssessmentHistory = computed(() => route.query.from === 'assessment-history')
// 识别练习本来路，解析结束后回到原练习本流程。
const cameFromPracticeNotebook = computed(() => route.query.from === 'practice-notebook')
// 识别练习记录来路，保留历史列表的返回入口。
const cameFromPracticeRecords = computed(() => route.query.from === 'practice-records')

// 历史时间轴仅属于错题本的单题解析入口，其他整卷或报告解析保持原有布局。
const showMistakeAttemptHistory = computed(
  () =>
    cameFromMistakeNotebook.value && singleQuestionMode.value && Boolean(targetQuestionId.value),
)

// 只接受站内错题本地址，保留进入解析前的筛选条件和页码。
const mistakeNotebookReturnTo = computed(() => {
  const returnTo = String(route.query.returnTo || '')
  return returnTo === '/mistake-notebook' || returnTo.startsWith('/mistake-notebook?')
    ? returnTo
    : '/mistake-notebook'
})

// 移出操作只开放给错题本单题解析，确认前不修改题目或历史记录。
function openRemoveMistake() {
  if (!showMistakeAttemptHistory.value || !questions.value.length || removingMistake.value) return
  removeMistakeError.value = ''
  removeMistakeOpen.value = true
}

// 按答卷的考试类型移出官方题目；成功后回到原列表，失败时保留解析供重试。
async function confirmRemoveMistake() {
  const question = questions.value[0]
  if (!showMistakeAttemptHistory.value || !question || removingMistake.value) return
  const reviewPath = route.fullPath
  const returnTo = mistakeNotebookReturnTo.value
  removingMistake.value = true
  removeMistakeError.value = ''
  try {
    const result = await removeMistakeQuestions({
      examType: recordExamType.value,
      questionIds: [question.questionId || question.id],
    })
    if (route.fullPath !== reviewPath) return
    removeMistakeOpen.value = false
    ElMessage.success(t(result.removedCount ? '已移出错题本' : '这道题已移出错题本'))
    await router.replace(returnTo)
  } catch (error) {
    if (route.fullPath === reviewPath)
      removeMistakeError.value = getApiErrorMessage(error, '移出失败，请重试')
  } finally {
    removingMistake.value = false
  }
}

// 错题解析优先采用最近一次答题轨迹的来源名称，其余入口沿用当前答卷或练习本名称。
const pageContextTitle = computed(() => {
  const latestAttemptSourceTitle = mistakeAttempts.value[0]?.sourceTitle?.trim()
  if (cameFromMistakeNotebook.value && singleQuestionMode.value && latestAttemptSourceTitle) {
    return latestAttemptSourceTitle
  }
  if (analysisSource.value !== 'question-bank') return examTitle.value
  return practiceNotebookName.value || '题库专项练习'
})

// 错题所属模块优先采用正式 module 编码，缺少模块时回退到科目名称。
const questionModuleLabel = computed(() => {
  const question = questions.value[0]
  const moduleCode = String(question?.module_code || '')
    .trim()
    .toLowerCase()
  return QUESTION_MODULE_LABELS[moduleCode] || String(question?.subject || '').trim()
})

// 根据单题错题、模考错题回顾或整卷解析模式组合标题，并沿用原业务来源名称。
const analysisPageTitle = computed(() =>
  singleQuestionMode.value
    ? [pageContextTitle.value, questionModuleLabel.value, '错题解析'].filter(Boolean).join(' · ')
    : wrongOnlyMode.value
      ? `${pageContextTitle.value} · 错题回顾`
      : `${pageContextTitle.value} · 题目逐题解析`,
)

// 返回按钮文案与来源保持一一对应，避免学生从解析页回到错误的业务入口。
const returnLabel = computed(() =>
  cameFromMistakeNotebook.value
    ? '返回错题本'
    : cameFromAssessmentHistory.value
      ? '返回诊断历史'
      : cameFromMockExam.value
        ? '返回模考中心'
        : cameFromPracticeNotebook.value
          ? '返回练习本'
          : cameFromPracticeRecords.value
            ? '返回练习记录'
            : analysisSource.value === 'diagnostic'
              ? '返回诊断报告'
              : '返回试题库',
)

// 页面加载后先识别 paperType 和 examType，诊断记录随即跳到独立考试报告页。
async function loadAnalysis(): Promise<void> {
  loading.value = true
  loadError.value = ''
  paperExpired.value = false
  membershipRequired.value = false
  questions.value = []
  const openedPath = route.fullPath
  try {
    const access = await getExamReviewAccess(examId.value)
    if (!detailActive || route.fullPath !== openedPath) return
    recordExamType.value = access.examType
    if (!access.allowed) {
      membershipRequired.value = true
      analysisMembershipOpen.value = true
      return
    }
    // 自测期间只加载题干和选项，不提前读取解析或展示历史错选。
    if (props.inlineMistake?.mode === 'redo') {
      const redo = await getMistakeRedoQuestion(examId.value, props.inlineMistake.questionId)
      redoQuestion.value = redo.question
      redoRequestId = redo.requestId
      redoStartedAt = performance.now()
      return
    }
    // 只有历史记录中的错题入口独立计入审计，报告解析和普通答卷仍读取结果接口。
    const wrongReview = isQuestionReview.value && wrongOnlyMode.value
    const view = wrongReview && cameFromMockExam.value
      ? 'mock-wrong-questions'
      : wrongReview && cameFromAssessmentHistory.value
        ? 'diagnostic-wrong-questions'
        : undefined
    const data = await getExamResultData(examId.value, view)
    if (!detailActive || route.fullPath !== openedPath) return
    const isDiagnostic =
      normalizePaperType(data.examRecord.paper?.paperType) === PAPER_TYPE.REAL_PAPER
    isDiagnosticRecord.value = isDiagnostic
    recordExamType.value = data.examRecord.examType
    practiceNotebookName.value = data.examRecord.practiceNotebookName?.trim() || ''
    if (isDiagnostic && !isQuestionReview.value) {
      const status = await getDiagnosticReportStatus(examId.value)
      if (status.status === 'completed' && status.reportExamRecordId) {
        await redirectDiagnosticReport(data.examRecord.examType, status.reportExamRecordId)
      } else {
        await router.replace({
          path: '/exam-result',
          query: {
            id: examId.value,
            total: String(data.examRecord.totalQuestions),
            correct: String(data.examRecord.correctCount),
            source: 'assessment',
          },
        })
      }
      return
    }

    paper.value = data.examRecord.paper || null
    const loadedQuestions = (data.questions || []).map((question, index) => ({
      ...question,
      id: question.id || question.questionId || `result-q-${index + 1}`,
      // 后端已按试卷正式题号排序；仅在历史异常数据缺题号时才使用列表位置兜底。
      number: question.number ?? index + 1,
      images: question.images || [],
    }))
    resolvedTargetQuestionId.value =
      loadedQuestions.find((question) => question.originalQuestionId === targetQuestionId.value)
        ?.id || targetQuestionId.value
    if (!resolvedTargetQuestionId.value && targetQuestionNumber.value !== null) {
      const numberMatches = loadedQuestions.filter(
        (question) => Number(question.number) === targetQuestionNumber.value,
      )
      const moduleMatch = numberMatches.find(
        (question) =>
          String(question.module_code || '')
            .trim()
            .toLowerCase() === targetModuleId.value,
      )
      const target = moduleMatch || (numberMatches.length === 1 ? numberMatches[0] : undefined)
      resolvedTargetQuestionId.value = target?.id
    }
    if (singleQuestionMode.value) {
      const target = loadedQuestions.find(
        (question) =>
          question.id === resolvedTargetQuestionId.value ||
          question.questionId === resolvedTargetQuestionId.value,
      )
      if (!target) {
        loadError.value = '该题不属于本次答卷'
        return
      }
      const reviewed = { ...target, ...props.inlineMistake?.result }
      questions.value = [reviewed]
      correctCount.value = reviewed.isCorrect ? 1 : 0
      // 先解析原题别名，再读取新题关联的历次作答，避免旧链接显示空时间轴。
      if (showMistakeAttemptHistory.value) void loadMistakeAttemptHistory()
      return
    }
    const visibleQuestions = wrongOnlyMode.value
      ? loadedQuestions.filter((question) => !question.isCorrect)
      : loadedQuestions
    correctCount.value = visibleQuestions.filter((question) => question.isCorrect).length
    questions.value = visibleQuestions
  } catch (error: unknown) {
    if (!detailActive || route.fullPath !== openedPath) return
    membershipRequired.value = hasApiErrorCode(error, 'ANALYSIS_MEMBERSHIP_REQUIRED')
    analysisMembershipOpen.value = membershipRequired.value
    paperExpired.value = hasApiErrorCode(error, 'DIAGNOSTIC_PAPER_EXPIRED')
    loadError.value = getApiErrorMessage(error, '加载答卷失败，请稍后重试')
  } finally {
    loading.value = false
    await nextTick()
    // 只在错题本单题正文已显示后上报，整卷报告、加载失败和已离开的页面不计数。
    if (
      detailActive &&
      route.fullPath === openedPath &&
      showMistakeAttemptHistory.value &&
      !loadError.value &&
      questions.value[0]
    ) {
      const question = questions.value[0]
      void recordMistakeQuestionView(question.questionId || question.id).catch(() => undefined)
    }
  }
}

// 旧链接和续费后的重试共用同一解析加载流程。
onMounted(loadAnalysis)

// 时间轴独立加载，失败时只在右侧提供重试，不阻断题目和解析正文。
async function loadMistakeAttemptHistory(): Promise<void> {
  const questionId = String(resolvedTargetQuestionId.value || '').trim()
  if (!questionId) return

  mistakeAttemptsLoading.value = true
  mistakeAttemptsError.value = ''
  try {
    const result = await getMistakeAttemptHistory(questionId)
    mistakeAttempts.value = result.list
    mistakeAttemptTotal.value = result.total
  } catch (error: unknown) {
    mistakeAttemptsError.value = getApiErrorMessage(error, '加载历次作答失败，请稍后重试')
  } finally {
    mistakeAttemptsLoading.value = false
  }
}

// 返回目标由来源和考试类型固定决定，不依赖浏览器历史栈，刷新页面后仍能保持正确去向。
function returnToSource(): void {
  if (cameFromAssessmentHistory.value) {
    const returnTo = String(route.query.returnTo || '')
    void router.push(
      returnTo === '/assessment' || returnTo.startsWith('/assessment?') ? returnTo : '/assessment',
    )
    return
  }
  if (cameFromMistakeNotebook.value) {
    void router.push(mistakeNotebookReturnTo.value)
    return
  }
  if (cameFromMockExam.value) {
    const returnTo = String(route.query.returnTo || '')
    const safeReturnTo =
      returnTo === '/mock-exams' || returnTo.startsWith('/mock-exams?')
        ? returnTo
        : '/mock-exams?tab=records&status=completed'
    void router.push(safeReturnTo)
    return
  }
  if (cameFromPracticeNotebook.value) {
    void router.push('/practice-notebook')
    return
  }
  if (cameFromPracticeRecords.value) {
    void router.push('/practice-records')
    return
  }
  if (analysisSource.value === 'question-bank') {
    void router.push('/question-bank')
    return
  }
  const reportKind = String(route.query.report || recordExamType.value)
    .trim()
    .toLowerCase()
  if (reportKind === 'esat') {
    void router.push({ name: 'esat-diagnostic-report', params: { id: examId.value } })
    return
  }
  if (reportKind === 'tmua') {
    void router.push({ name: 'tmua-diagnostic-report', params: { id: examId.value } })
    return
  }
  void router.push('/assessment')
}

// 根据 examType 进入独立路由，后续 ESAT/TMUA 页面可以分别开发和验收。
async function redirectDiagnosticReport(examType: string, reportRecordId: string): Promise<void> {
  const normalized = examType.trim().toUpperCase()
  if (normalized === 'ESAT') {
    await router.replace({ name: 'esat-diagnostic-report', params: { id: reportRecordId } })
    return
  }
  if (normalized === 'TMUA') {
    await router.replace({ name: 'tmua-diagnostic-report', params: { id: reportRecordId } })
    return
  }
  throw new Error(`暂不支持 ${normalized || '未知考试'} 的诊断报告`)
}
</script>

<style scoped lang="scss">
.redo-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
  color: var(--color-ink-muted);
  font-size: var(--text-sm);
}

.redo-result {
  margin: 0 0 12px;
  color: var(--color-danger);
  font-weight: var(--weight-semi);
}

.redo-result.correct {
  color: var(--color-success);
}

.remove-mistake-button.app-button.el-button.app-button--text {
  --app-button-color: var(--color-danger);
}

.remove-mistake-error {
  color: var(--color-danger);
}

.practice-report {
  width: 100%;
  min-height: 100vh;
  background: var(--color-bg);
  color: var(--color-ink);
}

.report-main {
  width: var(--fluid-shell-width);
  margin: 0 auto;
  padding: 36px 0 36px;
}

.state-card {
  padding: 48px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-ink-muted);
  text-align: center;
}

.state-card--error {
  color: var(--color-danger);
}

.analysis-page-header {
  display: flex;
  gap: 14px;
  align-items: center;
  min-height: 36px;
  margin: 0 0 24px;
}

.analysis-page-header > i {
  width: 1px;
  height: 22px;
  background: var(--color-line);
}

.analysis-page-header h1 {
  margin: 0;
  font-size: var(--text-2xl);
}

.analysis-page-content {
  min-width: 0;
  --question-analysis-sticky-top: calc(var(--nav-height) + 12px);
}

.analysis-page-content--with-history {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  align-items: start;
}

@media (max-width: 1100px) {
  .analysis-page-content--with-history {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 860px) {
  .report-main {
    width: calc(100% - 32px);
    padding-top: 24px;
  }

  .analysis-page-content {
    --question-analysis-sticky-top: 12px;
  }
}

@media (max-width: 640px) {
  .analysis-page-header {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 8px;
  }

  .analysis-page-header > i {
    display: none;
  }

  .analysis-page-header h1 {
    width: 100%;
  }
}
</style>
