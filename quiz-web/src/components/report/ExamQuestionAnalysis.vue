<!-- 前台报告与后台查看共用的逐题解析，统一题号导航、题目展示和滚动定位。 -->
<template>
  <div
    ref="analysisRef"
    class="question-analysis"
    :class="{
      'question-analysis--single': singleQuestionMode,
      'question-analysis--independent-scroll': independentScroll,
      'question-analysis--navigation-scroll': navigationScroll,
    }"
  >
    <aside
      v-if="!singleQuestionMode"
      ref="navigationRef"
      class="question-nav"
      :aria-label="t('题目导航')"
    >
      <span class="section-mark" aria-hidden="true"></span>
      <h2 class="question-nav__title">{{ t('题目导航') }}</h2>
      <div class="question-nav__groups">
        <section
          v-for="group in questionNavGroups"
          :key="group.key"
          class="question-nav__group"
          :aria-label="t(`${group.label}题目`)"
        >
          <div
            v-if="showQuestionGroupLabels"
            class="question-nav__divider"
            :title="t(group.fullLabel)"
          >
            <span>{{ t(group.label) }}</span>
          </div>
          <div class="question-grid">
            <button
              v-for="item in group.items"
              :key="item.index"
              class="question-grid__item"
              :class="{
                'question-grid__item--active': currentIndex === item.index,
                'question-grid__item--correct': item.status === 'correct',
                'question-grid__item--wrong': item.status === 'wrong',
                'question-grid__item--skipped': item.status === 'skipped',
              }"
              type="button"
              @click="goToQuestion(item.index)"
            >
              {{ t(item.number) }}
            </button>
          </div>
        </section>
      </div>
      <div class="question-legend">
        <span
          ><i class="question-legend__dot question-legend__dot--correct"></i
          >{{ t('正确 {p0}', { p0: t(correctCount) }) }}</span
        >
        <span
          ><i class="question-legend__dot question-legend__dot--wrong"></i
          >{{ t('错误 {p0}', { p0: t(wrongCount) }) }}</span
        >
        <span
          ><i class="question-legend__dot question-legend__dot--empty"></i
          >{{ t('未答 {p0}', { p0: t(skippedCount) }) }}</span
        >
      </div>
    </aside>

    <section
      v-if="currentQuestion"
      ref="reportCardRef"
      class="report-card"
      :aria-label="t('题目详情')"
    >
      <QuestionCard
        :show-favorite="showFavorite"
        :question="currentQuestion"
        :language="questionLanguage"
        :index="currentIndex"
        :question-label="t(displayQuestionLabel)"
        :selected-answer="currentQuestion.selectedAnswer || undefined"
        :show-answer="true"
        variant="exam"
        @select="noop"
      >
        <template #header-actions>
          <div class="question-language-actions">
            <QuestionLanguageSwitcher v-if="rawQuestion?.localizations" v-model="questionLanguage" />
            <slot name="question-actions" :question="currentQuestion" />
          </div>
        </template>
      </QuestionCard>

      <div class="answer-summary">
        <span v-if="showUserAnswer">{{
          t('你的答案：{p0}', { p0: t(currentQuestion.selectedAnswer || '未作答') })
        }}</span>
        <span>{{ t('正确答案：{p0}', { p0: t(answerText) }) }}</span>
      </div>

      <OriginalContentNote v-if="!currentQuestion.localizations" :content="currentQuestion" kind="question" />
      <div class="analysis-stack">
        <section v-if="examFocusText" class="analysis-box">
          <h3>{{ t('考察点') }}</h3>
          <div class="analysis-box__body">
            <p><LatexText :text="examFocusText" /></p>
          </div>
        </section>

        <section v-if="hasSolution" class="analysis-box">
          <h3>{{ t('题目解析') }}</h3>
          <div class="analysis-box__body">
            <p v-if="correctSolution"><LatexText :text="correctSolution" /></p>
            <ol v-if="showStructuredSolution && solutionSteps.length" class="analysis-steps">
              <li v-for="(step, i) in solutionSteps" :key="i"><LatexText :text="step" /></li>
            </ol>
            <p v-if="showStructuredSolution && finalValue" class="analysis-final">
              <strong>{{ t('最终结论：') }}</strong
              ><LatexText :text="finalValue" />
            </p>
            <ul v-if="showStructuredSolution && distractorReasons.length" class="reason-list">
              <li v-for="(reason, i) in distractorReasons" :key="i">
                <LatexText :text="reason" />
              </li>
            </ul>
          </div>
        </section>

        <section v-if="hasReviewGuide" class="analysis-box">
          <h3>{{ t('复习引导') }}</h3>
          <div class="analysis-box__body">
            <p v-if="reviewGuidance"><LatexText :text="reviewGuidance" /></p>
            <ul v-if="commonErrorCauses.length">
              <li v-for="(cause, i) in commonErrorCauses" :key="i"><LatexText :text="cause" /></li>
            </ul>
          </div>
        </section>

        <section v-if="!hasSolution && !hasReviewGuide && !examFocusText" class="analysis-box">
          <h3>{{ t('题目解析') }}</h3>
          <div class="analysis-box__body">
            <p>{{ t('当前题目暂无解析内容。') }}</p>
          </div>
        </section>
      </div>
    </section>

    <section v-else class="report-card">
      <p class="empty-text">{{ t('暂无题目数据') }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import OriginalContentNote from '@/components/OriginalContentNote.vue'
import { t } from '@/locales'
import QuestionLanguageSwitcher from '@/components/QuestionLanguageSwitcher.vue'
import { localizeQuestion } from '@/utils/questionLocalization'
import { useQuestionLanguage } from '@/composables/useQuestionLanguage'

// 公共逐题解析组件：诊断测试和试题库报告共用同一套题目解析展示。
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import QuestionCard from '@/components/QuestionCard.vue'
import LatexText from '@/components/LatexText.vue'
import type { ExamQuestion } from '@/api/exam'

type QuestionStatus = 'correct' | 'wrong' | 'skipped'
type ReportQuestion = ExamQuestion & { id: string }
interface QuestionNavItem {
  index: number
  number: number
  status: QuestionStatus
}

interface QuestionNavGroup {
  key: string
  identity: string
  label: string
  fullLabel: string
  items: QuestionNavItem[]
}

const MODULE_LABELS: Record<string, string> = {
  maths1: 'Mathematics 1',
  maths2: 'Mathematics 2',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  paper1: 'Paper 1',
  paper2: 'Paper 2',
}

const MODULE_ALIASES: Record<string, string[]> = {
  maths1: ['m1', 'math1', 'maths1', 'mathematics1', '数学1'],
  maths2: ['m2', 'math2', 'maths2', 'mathematics2', '数学2'],
  physics: ['physics', '物理'],
  chemistry: ['chemistry', '化学'],
  biology: ['biology', '生物'],
  paper1: ['p1', 'paper1', 'tmuap1', 'tmuapaper1'],
  paper2: ['p2', 'paper2', 'tmuap2', 'tmuapaper2'],
}

const props = defineProps<{
  questions: ReportQuestion[]
  recordId?: string
  correctCount: number
  initialQuestionId?: string
  singleQuestionMode?: boolean
  showUserAnswer?: boolean
  showFavorite?: boolean
  groupBy?: 'module' | 'syllabus'
  independentScroll?: boolean
  scrollToQuestionOnSelect?: boolean
  navigationScroll?: boolean
  stickyHeader?: HTMLElement | null
}>()
const emit = defineEmits<{
  questionChange: [index: number]
}>()

// 作答报告默认显示用户答案，后台逐题查看可关闭该项而继续复用完整解析布局。
const showUserAnswer = computed(() => props.showUserAnswer !== false)

const currentIndex = ref(0)
const analysisRef = ref<HTMLElement | null>(null)
const navigationRef = ref<HTMLElement | null>(null)
const reportCardRef = ref<HTMLElement | null>(null)
let scrollContainer: HTMLElement | null = null
let navigationResizeObserver: ResizeObserver | undefined
let navigationLayoutFrame = 0

// 前台使用窗口滚动，后台使用管理内容区滚动；按实际滚动容器限制导航高度。
function findScrollContainer(): HTMLElement | null {
  let parent = analysisRef.value?.parentElement
  while (parent && parent !== document.body) {
    if (/(auto|scroll)/.test(getComputedStyle(parent).overflowY)) return parent
    parent = parent.parentElement
  }
  return null
}

// 导航吸顶后扩展至可用区域底部，后台管理操作栏的实际高度同时用于切题定位。
function updateNavigationHeight(): void {
  navigationLayoutFrame = 0
  const analysis = analysisRef.value
  const navigation = navigationRef.value
  if (!props.navigationScroll || !analysis || !navigation) return

  if (props.stickyHeader) {
    analysis.style.setProperty(
      '--question-analysis-sticky-top',
      `${props.stickyHeader.getBoundingClientRect().height + 12}px`,
    )
  }
  const containerTop = scrollContainer
    ? scrollContainer.getBoundingClientRect().top + scrollContainer.clientTop
    : 0
  const containerBottom = scrollContainer
    ? Math.min(document.documentElement.clientHeight, containerTop + scrollContainer.clientHeight)
    : document.documentElement.clientHeight
  const stickyTop = parseFloat(getComputedStyle(navigation).top) || 0
  const top = Math.max(containerTop + stickyTop, navigation.getBoundingClientRect().top)
  analysis.style.setProperty(
    '--question-nav-height',
    `${Math.max(0, containerBottom - top - 16)}px`,
  )
}

// 捕获窗口和嵌套管理内容区的滚动，每帧只测量一次布局。
function scheduleNavigationHeight(): void {
  if (props.navigationScroll && !navigationLayoutFrame) {
    navigationLayoutFrame = window.requestAnimationFrame(updateNavigationHeight)
  }
}

// 题目或管理栏挂载、尺寸改变后重新绑定测量，兼容后台切题和操作栏换行。
watch(
  () => [navigationRef.value, props.navigationScroll, props.stickyHeader] as const,
  () => {
    navigationResizeObserver?.disconnect()
    if (!props.navigationScroll || !analysisRef.value) return
    scrollContainer = findScrollContainer()
    navigationResizeObserver = new ResizeObserver(scheduleNavigationHeight)
    navigationResizeObserver.observe(analysisRef.value)
    if (scrollContainer) navigationResizeObserver.observe(scrollContainer)
    if (props.stickyHeader) navigationResizeObserver.observe(props.stickyHeader)
    scheduleNavigationHeight()
  },
  { flush: 'post' },
)

onMounted(() => {
  window.addEventListener('scroll', scheduleNavigationHeight, { passive: true, capture: true })
  window.addEventListener('resize', scheduleNavigationHeight)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleNavigationHeight, true)
  window.removeEventListener('resize', scheduleNavigationHeight)
  navigationResizeObserver?.disconnect()
  window.cancelAnimationFrame(navigationLayoutFrame)
})
// 题目导航和作答状态沿用原数据，语言投影只用于当前题目展示。
const rawQuestion = computed(() => props.questions[currentIndex.value])
// 每次进入解析默认英文，手动选择按本页题目隔离，旧会话和界面语言不影响默认展示。
const questionLanguage = useQuestionLanguage(() => rawQuestion.value?.id, () => props.recordId)
// 题干、选项、图形说明和解析使用同一个语言选择。
const currentQuestion = computed<ReportQuestion | undefined>(() => rawQuestion.value ? localizeQuestion(rawQuestion.value, questionLanguage.value) : undefined)
const skippedCount = computed(() => props.questions.filter((q) => !q.selectedAnswer).length)
const wrongCount = computed(
  () => props.questions.filter((q) => q.selectedAnswer && !q.isCorrect).length,
)
const answerText = computed(() => currentQuestion.value?.answer?.join(', ') || '-')

// 没有答卷快照的历史结果统一中英文与旧缩写，避免同一模块因显示名称差异被拆组。
function normalizedQuestionModuleCode(question: ReportQuestion): string {
  const explicitCode = String(question.module_code || '')
    .trim()
    .toLowerCase()
  if (MODULE_LABELS[explicitCode]) return explicitCode

  const classification = `${explicitCode} ${question.subject_code || ''} ${question.subject || ''}`
    .trim()
    .toLowerCase()
    .replace(/[\s_\-()（）]+/g, '')
  const examType = String(question.examType || '')
    .trim()
    .toUpperCase()
  const allowedCodes =
    examType === 'TMUA'
      ? new Set(['paper1', 'paper2'])
      : examType === 'ESAT'
        ? new Set(['maths1', 'maths2', 'physics', 'chemistry', 'biology'])
        : null
  const matched = Object.entries(MODULE_ALIASES).find(
    ([code, aliases]) =>
      (!allowedCodes || allowedCodes.has(code)) &&
      aliases.some((alias) => classification.includes(alias)),
  )
  return matched?.[0] || explicitCode
}

// 题库解析按考纲学科分组，诊断和管理预览继续按考试模块分组。
const questionNavGroups = computed<QuestionNavGroup[]>(() => {
  const groups: QuestionNavGroup[] = []
  props.questions.forEach((question, index) => {
    const moduleCode = normalizedQuestionModuleCode(question)
    const subjectCode = String(question.subject_code || '')
      .trim()
      .toLowerCase()
    const subject = String(question.subject || '').trim()
    const usesSyllabusGrouping = props.groupBy === 'syllabus'
    const groupIdentity = usesSyllabusGrouping
      ? subjectCode || subject.toLowerCase() || 'syllabus'
      : moduleCode || subject.toLowerCase() || 'continuous'
    const existingGroup = groups.find((group) => group.identity === groupIdentity)
    const moduleQuestionNumber = Number(question.module_question_number)
    const item: QuestionNavItem = {
      index,
      number:
        props.groupBy === 'module'
          ? Number.isInteger(moduleQuestionNumber) && moduleQuestionNumber > 0
            ? moduleQuestionNumber
            : (existingGroup?.items.length || 0) + 1
          : Number(question.number) || index + 1,
      status: question.selectedAnswer ? (question.isCorrect ? 'correct' : 'wrong') : 'skipped',
    }

    if (existingGroup) {
      existingGroup.items.push(item)
      return
    }

    const label = usesSyllabusGrouping
      ? subject || '考纲题目'
      : MODULE_LABELS[moduleCode] || subject || '试卷题目'
    groups.push({
      key: groupIdentity,
      identity: groupIdentity,
      label,
      fullLabel: subject || label,
      items: [item],
    })
  })
  return groups
})

// 逐题标题与左侧导航共用模块内题号；错题本单题入口始终展示为 Question 1。
const displayQuestionLabel = computed(() => {
  if (props.singleQuestionMode) return 'Question 1'
  const currentNavItem = questionNavGroups.value
    .flatMap((group) => group.items)
    .find((item) => item.index === currentIndex.value)
  return `Question ${currentNavItem?.number || currentIndex.value + 1}`
})
// 题库解析即使只有一个考纲分组也展示名称，避免左侧只剩题号而看不到所属范围。
const showQuestionGroupLabels = computed(
  () => props.groupBy === 'syllabus' || questionNavGroups.value.length > 1,
)
const la = computed(() => currentQuestion.value?.learning_analysis)
const examFocusText = computed(() => la.value?.exam_focus || '')
const correctSolution = computed(() => la.value?.correct_solution || la.value?.solution || '')
const solutionSteps = computed(() => la.value?.solution_trace?.steps || [])
const finalValue = computed(() => la.value?.solution_trace?.final_value || '')

// 完整解析已覆盖推导步骤、结论和选项分析时不再重复展示结构化链路，缺失时才使用结构化内容兜底。
const showStructuredSolution = computed(() => !correctSolution.value)

// 解析文件使用选项与原因对象数组，展示前过滤不完整的异常项。
function normalizeDistractorReasons(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return []

    const entry = item as Record<string, unknown>
    const option = typeof entry.option === 'string' ? entry.option.trim() : ''
    const reason = typeof entry.reason === 'string' ? entry.reason.trim() : ''
    if (!option || !reason) return []
    return [`${option}: ${reason}`]
  })
}

const distractorReasons = computed(() =>
  normalizeDistractorReasons(la.value?.solution_trace?.distractors),
)
const reviewGuidance = computed(() => la.value?.review_guidance || '')
const commonErrorCauses = computed(() => la.value?.common_error_causes || [])
const hasSolution = computed(() =>
  Boolean(
    correctSolution.value ||
    solutionSteps.value.length ||
    finalValue.value ||
    distractorReasons.value.length,
  ),
)
const hasReviewGuide = computed(() =>
  Boolean(reviewGuidance.value || commonErrorCauses.value.length),
)

// 从错题本跳转进来时，优先定位到 query 指定的题目。
watch(
  () => [props.questions, props.initialQuestionId] as const,
  ([questions, questionId]) => {
    if (!questions.length) {
      currentIndex.value = 0
      return
    }
    if (questionId) {
      const targetIndex = questions.findIndex(
        (q) => q.id === questionId || q.questionId === questionId,
      )
      if (targetIndex >= 0) {
        currentIndex.value = targetIndex
        return
      }
    }
    if (currentIndex.value >= questions.length) currentIndex.value = questions.length - 1
  },
  { immediate: true },
)

// 切题后同步管理操作目标，并让独立滚动的题目卡从开头展示新题。
watch(
  currentIndex,
  async (index) => {
    emit('questionChange', index)
    await nextTick()
    reportCardRef.value?.scrollTo({ top: 0 })
  },
  { immediate: true },
)

// 整页滚动的解析入口在切题后定位题目开头；重复点击当前题也可返回顶部。
async function goToQuestion(index: number): Promise<void> {
  currentIndex.value = index
  if (props.scrollToQuestionOnSelect) {
    await nextTick()
    updateNavigationHeight()
    reportCardRef.value?.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'instant' })
  }
}

// 解析页只读展示题目，传给 QuestionCard 的 select 事件保持空实现。
function noop(): void {}
</script>

<style scoped lang="scss">
.question-language-actions { display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }

.question-analysis {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
  max-width: 100%;
  min-width: 0;
}

.question-analysis--single {
  grid-template-columns: minmax(0, 1fr);
}

.question-analysis--navigation-scroll .question-nav {
  top: var(--question-analysis-sticky-top, 12px);
  max-height: var(--question-nav-height, calc(100dvh - 28px));
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-gutter: stable;
}

.question-analysis--navigation-scroll .report-card {
  scroll-margin-top: var(--question-analysis-sticky-top, 12px);
}

.question-analysis--independent-scroll {
  height: 100%;
  min-height: 0;
  align-items: stretch;
}

.question-analysis--independent-scroll .question-nav,
.question-analysis--independent-scroll .report-card {
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-gutter: stable;
}

.question-analysis--independent-scroll .question-nav {
  position: static;
}

.question-nav,
.report-card {
  min-width: 0;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 24px;
}

.report-card {
  max-width: 100%;
  overflow: hidden;
}

.question-nav {
  position: sticky;
  top: 84px;
}

.section-mark {
  display: block;
  width: 48px;
  height: 2px;
  margin-bottom: 16px;
  background: #3b7192;
}

.question-nav__title {
  margin: 0 0 16px;
  font-size: 18px;
}

.question-nav__groups {
  display: grid;
  gap: 18px;
}

.question-nav__group {
  min-width: 0;
}

.question-nav__divider {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  margin-bottom: 10px;
  color: #475569;
  font-size: 13px;
  font-weight: 700;
}

.question-nav__divider::before,
.question-nav__divider::after {
  min-width: 20px;
  height: 1px;
  flex: 1;
  background: #cbd5e1;
  content: '';
}

.question-nav__divider span {
  min-width: 0;
  max-width: calc(100% - 60px);
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  white-space: nowrap;
}

.question-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.question-grid__item {
  height: 38px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.question-grid__item--active {
  border-color: #2563eb;
  color: #2563eb;
  font-weight: 800;
}

.question-grid__item--correct {
  background: #ecfdf5;
}

.question-grid__item--wrong {
  background: #fef2f2;
}

.question-grid__item--skipped {
  background: #f8fafc;
  color: #94a3b8;
}

.question-legend {
  display: grid;
  gap: 8px;
  margin-top: 18px;
  color: #64748b;
  font-size: 14px;
}

.question-legend__dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 8px;
  background: #cbd5e1;
}

.question-legend__dot--correct {
  background: #22c55e;
}

.question-legend__dot--wrong {
  background: #ef4444;
}

.answer-summary {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin: 20px 0;
  padding: 14px;
  border-radius: 8px;
  background: #f8fafc;
  color: #475569;
}

.analysis-stack {
  display: grid;
  gap: 20px;
}

.analysis-box {
  overflow: hidden;
  border: 1px solid #cfe3ff;
  border-radius: 8px;
  background: #fff;
  overflow-wrap: anywhere;
}

.analysis-box h3 {
  margin: 0;
  padding: 15px 20px;
  border-bottom: 1px solid #cfe3ff;
  background: #f4f9ff;
  color: #123b7b;
  font-size: 16px;
  font-weight: 700;
}

.analysis-box__body {
  padding: 20px;
  color: #1e3a5f;
  line-height: 1.75;
}

.analysis-box__body > :first-child {
  margin-top: 0;
}

.analysis-box__body > :last-child {
  margin-bottom: 0;
}

.analysis-box__body p {
  margin: 0 0 18px;
}

.report-card :deep(.question-card) {
  min-width: 0;
}

.report-card :deep(.question-card__stem),
.report-card :deep(.opt-card__text) {
  overflow-wrap: anywhere;
}

.report-card :deep(.question-card__media-item),
.report-card :deep(.question-card__svg) {
  min-width: 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.report-card :deep(.katex-display) {
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
}

.report-card :deep(svg) {
  max-width: 100%;
}

.analysis-steps,
.reason-list {
  margin: 0 0 18px;
  padding-left: 22px;
}

.analysis-steps li + li,
.reason-list li + li {
  margin-top: 4px;
}

.analysis-final strong {
  color: #123b7b;
}

.empty-text {
  color: #64748b;
  text-align: center;
}

@media (max-width: 900px) {
  .question-analysis {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .question-analysis .question-nav {
    position: static;
    max-height: 260px;
    overflow-y: auto;
  }

  .question-nav,
  .report-card {
    padding: 16px;
  }

  .question-analysis--independent-scroll {
    height: auto;
  }

  .question-analysis--independent-scroll .question-nav,
  .question-analysis--independent-scroll .report-card {
    height: auto;
    overflow-y: visible;
  }
}
</style>
