// 登录后首页首屏：两端共用任务文案和跳转规则，桌面端另用各项入口组成任务列表。
import { computed } from 'vue'
import { t, subjectCopy } from '@/locales'
import type { ActiveQuestionBankPractice } from '@/api/exam'
import type { AssessmentPaperItem } from '@/api/papers'
import type { ActiveExamType } from '@/stores/auth'
import type {
  HomeDashboardGoal,
  HomeDashboardReportSignal,
  HomeDashboardState,
  HomeDiagnosticProgress,
  HomeTrendScore,
} from './useHomeDashboard'

export interface StudentHomeProps {
  loading: boolean
  error: string
  username: string
  currentExam: ActiveExamType | null
  currentGoal: HomeDashboardGoal | null
  state: HomeDashboardState
  paper: AssessmentPaperItem | null
  progress: HomeDiagnosticProgress | null
  completedAttemptCount: number
  trendScores: HomeTrendScore[]
  mistakeTotal: number | null
  practice: ActiveQuestionBankPractice | null
  reportSignal: HomeDashboardReportSignal | null
}

export interface StudentHomeEvents {
  navigate: [path: string]
  'select-exam': [exam: ActiveExamType]
  retry: []
  'manage-goals': []
}

interface HeroContent {
  kicker: string
  title: string
  description?: string
  primary: string
  secondary?: string
  goodTitle: string
  goodDetail: string
  focusTitle: string
  focusDetail: string
  scopeTitle: string
  scopeText: string
  scopeAction?: string
}

// 分数保留接口返回精度，整数不额外补小数位。
export function formatScore(score: number): string {
  return Number.isInteger(score) ? String(score) : String(Number(score.toFixed(2)))
}

// 两端共用首页容器提供的学习状态和导航事件，不重复请求学习数据。
export function useStudentOverview(
  props: StudentHomeProps,
  navigate: (path: string) => void,
  layout: 'desktop' | 'mobile',
) {
  // 考试名称在未选择目标时保持中性，避免从缓存或历史记录猜测当前考试。
  const examLabel = computed(() => props.currentExam ?? 'ESAT / TMUA')

  // 当前科目仅展示服务端备考目标中实际保存的内容，字段缺失时不补演示科目。
  const subjectSummary = computed(() => {
    const subjects = props.currentGoal?.subjects.filter(Boolean) ?? []
    return subjects.length ? subjects.map(subjectCopy).join(' · ') : '科目信息以备考目标为准'
  })

  // 报告入口优先使用明确的未读报告信号，再退回同一次真实成绩记录的考试记录 ID。
  const reportPath = computed(() => {
    const examType = props.currentExam?.toLowerCase()
    const examRecordId = props.reportSignal?.examRecordId ?? props.trendScores[0]?.examRecordId
    if (!examType || !examRecordId) return null
    return `/exam-result/${encodeURIComponent(examRecordId)}/${examType}`
  })

  // 手机从模块首页继续，桌面按已保存的试卷和记录直接恢复作答。
  const diagnosticResumePath = computed(() => {
    if (layout === 'mobile' || !props.paper?.id || !props.progress?.examRecordId)
      return '/assessment'
    return `/assessment/exam/${encodeURIComponent(props.paper.id)}?examRecordId=${encodeURIComponent(props.progress.examRecordId)}`
  })

  // 进行中专项练习使用服务端活动记录恢复，不根据首页展示字段重新组题。
  const practiceResumePath = computed(() => {
    if (layout === 'mobile' || !props.practice?.examRecordId) return '/question-bank'
    return `/practice?examId=${encodeURIComponent(props.practice.examRecordId)}`
  })

  // 错题入口始终携带当前考试，避免错题本默认展示另一考试或混合记录。
  const mistakeNotebookPath = computed(() =>
    props.currentExam
      ? `/mistake-notebook?examType=${encodeURIComponent(props.currentExam)}`
      : '/mistake-notebook',
  )

  // 首屏文案只从当前真实状态可证明的字段生成，缺失的报告洞察与知识点不会被推断。
  const heroContent = computed<HeroContent>(() => {
    const exam = examLabel.value
    if (props.state === 'no-goal') {
      return {
        kicker: '选择备考目标',
        title: '先告诉我们，你现在准备哪一项考试',
        description:
          'ESAT 与 TMUA 的诊断、模考、练习和错题记录会分开保存。选择的是当前查看目标，不会限制你以后新增另一项。',
        primary: '选择 ESAT',
        secondary: '选择 TMUA',
        goodTitle: '两项考试独立记录',
        goodDetail: '切换目标不会覆盖另一项考试的进度。',
        focusTitle: '先完成一次目标选择',
        focusDetail: '选择会同步到个人信息，之后仍可随时调整。',
        scopeTitle: '当前目标',
        scopeText: '尚未选择',
        scopeAction: '管理目标',
      }
    }

    if (props.state === 'progress' && props.progress) {
      return {
        kicker: t('{p0} / {p1} 道题的进度已保存，目前还剩 {p2} 道题。', {
          p0: t(props.progress.answeredCount),
          p1: t(props.progress.totalQuestions),
          p2: t(props.progress.remainingCount),
        }),
        title: t('继续完成 {p0}', { p0: t(props.progress.paperTitle) }),
        primary: t('继续 {p0}', { p0: t(props.progress.paperTitle) }),
        goodTitle: props.progress.totalModuleCount
          ? t('{p0} / {p1} 个模块已完成', {
              p0: t(props.progress.completedModuleCount),
              p1: t(props.progress.totalModuleCount),
            })
          : t('{p0} 道题已保存', { p0: t(props.progress.answeredCount) }),
        goodDetail: '已保存的答案和作答位置无需重新开始。',
        focusTitle: t('{p0} 道题待完成', { p0: t(props.progress.remainingCount) }),
        focusDetail: '全部完成并提交后，系统才会生成本次诊断报告。',
        scopeTitle: '当前诊断',
        scopeText: props.progress.paperTitle,
      }
    }

    if (props.state === 'report') {
      const latestScore = props.trendScores[0]
      return {
        kicker: '新报告',
        title: t('{p0} 的最新诊断报告已经准备好', { p0: t(exam) }),
        description: '先打开完整报告查看本次成绩、知识点和用时，再从真实结果决定下一步练习。',
        primary: reportPath.value ? '查看诊断报告' : '查看诊断记录',
        secondary: '看本次错题',
        goodTitle: latestScore
          ? `${latestScore.label}：${formatScore(latestScore.score)}`
          : '本次诊断已经完成',
        goodDetail: latestScore?.paperTitle || '成绩明细以完整诊断报告为准。',
        focusTitle: '先查看完整报告',
        focusDetail: '首页不推测薄弱知识点，练习依据请以本次报告为准。',
        scopeTitle: '报告范围',
        scopeText: exam,
        scopeAction: '查看报告',
      }
    }

    if (props.state === 'active' && props.practice) {
      const remaining = Math.max(0, props.practice.totalQuestions - props.practice.answeredCount)
      return {
        kicker: '接着上次继续',
        title: t('继续完成这组 {p0} 专项练习', { p0: t(exam) }),
        description: t(
          '{p0} / {p1} 道题已经作答，还剩 {p2} 道题。完成并提交后，再按真实结果选择下一项。',
          {
            p0: t(props.practice.answeredCount),
            p1: t(props.practice.totalQuestions),
            p2: t(remaining),
          },
        ),
        primary: '继续当前练习',
        secondary: '查看练习选择',
        goodTitle: '练习进度已保存',
        goodDetail: t('{p0} 道题已有作答记录。', { p0: t(props.practice.answeredCount) }),
        focusTitle: remaining ? t('继续完成剩余 {p0} 道题', { p0: t(remaining) }) : '提交当前练习',
        focusDetail: '题目与保存进度由当前练习记录恢复。',
        scopeTitle: '当前练习',
        scopeText: t('{p0} · {p1} 题', {
          p0: t(exam),
          p1: t(props.practice.totalQuestions),
        }),
        scopeAction: '查看题库',
      }
    }

    if (props.state === 'idle') {
      return {
        kicker: '',
        title: '阶段诊断已完成，选择下一步练习',
        description:
          '从知识点练习开始，针对需要提升的内容集中训练；也可以选择模考、重新诊断或回看错题。',
        primary: '选择知识点练习',
        secondary: '重新做一次诊断',
        goodTitle: props.completedAttemptCount
          ? t('已完成 {p0} 次诊断', { p0: t(props.completedAttemptCount) })
          : '备考目标已经同步',
        goodDetail: '回顾诊断报告，了解自己的薄弱知识点。',
        focusTitle: '下一步由你选择',
        focusDetail: '针对薄弱点练习，或通过模考检验学习成果。',
        scopeTitle: '当前考试',
        scopeText: exam,
        scopeAction: '管理目标',
      }
    }

    return {
      kicker: '你的备考从这里开始',
      title: '完成首次诊断\n找到最值得提升的方向',
      description:
        exam === 'TMUA'
          ? '完成 Paper 1 与 Paper 2，获得综合成绩、分卷表现与后续练习建议。'
          : '完成一套诊断，获得各科成绩、失分分析与后续练习建议。',
      primary: '开始首次诊断',
      secondary: t('了解 {p0} 考试', { p0: t(exam) }),
      goodTitle: '备考目标已经同步',
      goodDetail: subjectSummary.value,
      focusTitle: '先完成一次完整诊断',
      focusDetail:
        exam === 'TMUA' ? '完成两卷后再生成综合结果。' : '完成整套测试后查看各科独立结果。',
      scopeTitle: exam === 'TMUA' ? '当前考试' : '当前科目',
      scopeText: exam === 'TMUA' ? 'TMUA · Paper 1 ＋ Paper 2' : subjectSummary.value,
      scopeAction: exam === 'TMUA' ? '查看说明' : '调整科目',
    }
  })

  // 主行动按状态进入真实功能页；未选择目标时由两个显式选择按钮单独处理。
  function handlePrimaryAction(): void {
    if (props.state === 'progress') {
      navigate(diagnosticResumePath.value)
    } else if (props.state === 'report') navigate(reportPath.value || '/assessment')
    else if (props.state === 'active') {
      navigate(practiceResumePath.value)
    } else if (props.state === 'idle') navigate('/question-bank')
    else navigate('/assessment')
  }

  // 次行动保持状态语义：报告看错题、练习回题库，其余进入考试说明或诊断中心。
  function handleSecondaryAction(): void {
    if (props.state === 'report') navigate(mistakeNotebookPath.value)
    else if (props.state === 'active') navigate('/question-bank')
    else if (props.state === 'idle') navigate('/assessment')
    else if (props.currentExam) navigate(`/exam-intro/${props.currentExam.toLowerCase()}`)
  }

  return {
    heroContent,
    reportPath,
    diagnosticResumePath,
    practiceResumePath,
    mistakeNotebookPath,
    handlePrimaryAction,
    handleSecondaryAction,
  }
}
