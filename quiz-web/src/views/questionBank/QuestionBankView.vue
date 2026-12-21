<!-- 题库练习页面：管理题量、难度、续答与做题权益，考纲范围来自学习平台公共上下文。 -->
<template>
  <section class="question-bank" :aria-label="t('题库练习')">
    <LearningScopeHeader
      :breadcrumbs="selectedBreadcrumb"
      :title="currentScopeCnLabel"
      :title-en="currentScopeEnLabel"
      @select="handleKnowledgeSelect"
      variant="practice"
    />
    <div class="qb-practice" tabindex="-1" :aria-label="t('练习设置')">
      <div v-if="activePractice" class="qb-active-practice" role="status">
        <div>
          <strong>{{ t('你有一份 {p0} 练习尚未交卷', { p0: activePractice.examType }) }}</strong>
          <span
            >{{ t('已答 {p0}/{p1} 题', { p0: activePractice.answeredCount, p1: activePractice.totalQuestions }) }}</span
          >
        </div>
        <AppButton class="qb-secondary" type="secondary" @click="handleContinuePractice"
          >{{ t('继续练习') }}</AppButton
        >
      </div>

      <div class="qb-practice-heading">
        <h3>{{ t('选择练习难度') }}</h3>
        <p class="qb-practice-summary" aria-live="polite">
          <template v-if="summaryLoading">{{ t('正在读取题量…') }}</template>
          <template v-else-if="summaryFailed">{{ t('题量暂时无法加载，请重试。') }}</template>
          <template v-else-if="!hasPracticeQuestions"
            >{{ t('当前范围暂无可练习题目，请选择其他考点。') }}</template
          >
          <template v-else
            >{{ t('每次最多 {p0} 题 · 交卷后查看成绩与解析', { p0: DIRECT_PRACTICE_QUESTION_COUNT }) }}</template
          >
        </p>
        <AppButton v-if="summaryFailed" type="secondary" size="small" @click="retryQuestionSummary"
          >{{ t('重新加载') }}</AppButton
        >
      </div>
      <div class="qb-difficulty-grid" :aria-label="t('选择练习难度')">
        <article
          v-for="diff in difficulties"
          :key="diff.id"
          class="qb-difficulty-card"
          :class="{ 'qb-difficulty-card--target': targetDifficulty === diff.id }"
          :data-theme="diff.id"
        >
          <div class="qb-difficulty-card__visual">
            <span class="qb-difficulty-card__english">{{ diff.englishLabel }}</span>
            <h4 class="qb-difficulty-card__title">{{ t(diff.label + '难度') }}</h4>
            <AppButton
              class="qb-difficulty-card__cta"
              :aria-label="t('{p0}难度：立即练习', { p0: t(diff.label) })"
              :size="compactViewport ? 'mini' : 'medium'"
              :disabled="
                summaryLoading ||
                diff.count === 0 ||
                Boolean(activePractice) ||
                Boolean(startingDifficultyId)
              "
              :loading="startingDifficultyId === diff.id"
              @click="handleStartPractice(diff)"
            >
              <span v-if="startingDifficultyId === diff.id">{{ t('正在生成') }}</span>
              <span v-else-if="summaryLoading">{{ t('加载中') }}</span>
              <span v-else-if="summaryFailed">{{ t('题量未加载') }}</span>
              <span v-else-if="diff.count === 0">{{ t('暂无题目') }}</span>
              <span v-else>{{ t('立即练习') }}</span>
            </AppButton>
          </div>
          <div class="qb-difficulty-card__body">
            <span class="qb-difficulty-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="m7.5 16.5 9-9M9 7.5h7.5V15" stroke="currentColor" stroke-width="1.8" />
                <path
                  d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                />
              </svg>
            </span>
            <div>
              <div class="qb-difficulty-card__heading">
                <strong>{{ t(diff.label + '练习') }}</strong>
                <span class="qb-difficulty-count">
                  {{
                    t('{p0} 题可练习', { p0: summaryLoading || summaryFailed ? '—' : diff.count })
                  }}
                </span>
              </div>
              <p class="qb-difficulty-card__desc">{{ t(diff.description) }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>

    <AppDialog
      v-model="selectionDialogVisible"
      :title="t('确认开始练习')"
      :confirm-text="t('开始练习')"
      :cancel-text="t('取消')"
      @confirm="handleConfirmSelectedPractice"
      @cancel="handleCancelSelectedPractice"
    >
      <p>{{ selectionDialogMessage }}</p>
    </AppDialog>

    <DailyCardAccessDialog
      v-model="upgradeDialogVisible"
      :exam-type="paymentExamType"
      :upgrade-message="t('当前练习范围需开通对应考试的做题会员，也可以选择标有免费的知识点练习。')"
      @activated="handleDailyCardActivated"
      @upgrade="handleOpenPayment"
      @cancel="handleCancelMembershipAccess"
    />

    <PaymentModal
      :model-value="paymentVisible"
      :default-exam-type="paymentExamType"
      :default-plan-id="paymentPlan"
      @update:model-value="handlePaymentVisibilityChange"
      @paid="handlePaymentSuccess"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import AppButton from '@/components/AppButton.vue'
import AppDialog from '@/components/AppDialog.vue'
import DailyCardAccessDialog from '@/components/DailyCardAccessDialog.vue'
import PaymentModal from '@/components/PaymentModal.vue'
import LearningScopeHeader from '@/components/knowledge/LearningScopeHeader.vue'
import { useMobileViewport } from '@/composables/useMobileViewport'
import { t } from '@/locales'
import { syllabusDisplayLabel } from '@/utils/syllabusDisplay'
import { useLearningScope } from '@/composables/useLearningScope'
import { useLearningWorkspaceStore } from '@/stores/learningWorkspace'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'
import type { QuestionDifficulty } from '@/api/questionBank'
import { getQuestionSummaryData } from '@/api/questionBank'
import { getActiveQuestionBankPractice, type ActiveQuestionBankPractice } from '@/api/exam'
import { checkMemberAccess, getMember } from '@/api/member'
import { createLoginRequiredRouteLocation } from '@/utils/authRedirect'
import type { AnnualPlan } from '@/constants/annualMembership'

const auth = useAuthStore()
const workspace = useLearningWorkspaceStore()
const route = useRoute()
const router = useRouter()
const {
  isActive,
  loading: scopeLoading,
  ready,
  selectedCode: selectedNodeCode,
  selectedNode,
  title: currentScopeCnLabel,
  titleEn: currentScopeEnLabel,
  breadcrumbs: selectedBreadcrumb,
  selectKnowledge: handleKnowledgeSelect,
} = useLearningScope('practice')
type DifficultyId = QuestionDifficulty
interface DifficultyOption {
  id: DifficultyId
  label: string
  englishLabel: string
  description: string
  count: number
}
interface PendingDirectPractice {
  code: string
  availableCount: number
  difficulty: DifficultyId
  questionCount: number
  examType: ActiveExamType
}
const DIRECT_PRACTICE_QUESTION_COUNT = 5
const targetDifficulty = ref<DifficultyId | null>(null)
const summaryLoading = ref(true)
const summaryFailed = ref(false)
const activePractice = ref<ActiveQuestionBankPractice | null>(null)
const startingDifficultyId = ref<DifficultyId | null>(null)
const selectionDialogVisible = ref(false)
const upgradeDialogVisible = ref(false)
const paymentVisible = ref(false)
const paymentExamType = ref<ActiveExamType>(auth.activeExamType)
const paymentPlan = ref<AnnualPlan>('annual_practice')
const pendingDirectPractice = ref<PendingDirectPractice | null>(null)
let summaryLoadSequence = 0
let practiceLoadSequence = 0
let practiceContextVersion = 0
// 练习参数始终绑定导航栏当前考试。
const activeExamType = computed(() => auth.activeExamType)
// 开始确认弹窗沿用考纲提供的双语范围名。
const selectionDialogMessage = computed(() => {
  const pending = pendingDirectPractice.value
  if (!pending) return ''
  const count = pending.availableCount > pending.questionCount
    ? t('题库共{p0}题，本次随机练习{p1}题', { p0: pending.availableCount, p1: pending.questionCount })
    : t('本次练习全部{p0}题', { p0: pending.questionCount })
  return t('您已选择{p0}，{p1}，开始练习？', {
    p0: syllabusDisplayLabel(selectedNode.value?.label || currentScopeCnLabel.value),
    p1: count,
  })
})
const compactViewport = useMobileViewport()
const difficulties = ref<DifficultyOption[]>([
  {
    id: 'easy',
    label: '简单',
    englishLabel: 'Easy',
    count: 0,
    description: '从基本概念和公式的直接应用开始。',
  },
  {
    id: 'medium',
    label: '中等',
    englishLabel: 'Medium',
    count: 0,
    description: '练习多步推导，串联不同知识点。',
  },
  {
    id: 'hard',
    label: '困难',
    englishLabel: 'Hard',
    count: 0,
    description: '在复杂情境中辨别条件，检验推理。',
  },
])

// 空题量和读取失败分别呈现，不能将网络失败当作无题。
const hasPracticeQuestions = computed(() => difficulties.value.some((item) => item.count > 0))
// 进行中练习由服务端唯一活动键决定，切换考试类型后重新读取对应会话。
async function loadActivePractice(): Promise<void> {
  if (!isActive.value) return
  const requestSequence = ++practiceLoadSequence
  const requestedExamType = activeExamType.value
  activePractice.value = null
  if (!auth.isLoggedIn) return
  try {
    const practice = await getActiveQuestionBankPractice(requestedExamType)
    if (requestSequence !== practiceLoadSequence || requestedExamType !== activeExamType.value) {
      return
    }
    activePractice.value = practice
  } catch {
    if (requestSequence === practiceLoadSequence) activePractice.value = null
  }
}

// 轻量接口只拉题量和难度分布，避免列表页首次加载全量题目。
async function loadQuestionSummary(): Promise<void> {
  if (!isActive.value) return
  const requestSequence = ++summaryLoadSequence
  const requestedExamType = activeExamType.value
  const requestedNodeCode = selectedNodeCode.value
  resetQuestionSummary()
  summaryFailed.value = false
  summaryLoading.value = Boolean(requestedNodeCode)
  if (!requestedNodeCode) return
  try {
    const data = await getQuestionSummaryData(requestedNodeCode, requestedExamType)
    if (
      requestSequence !== summaryLoadSequence ||
      requestedExamType !== activeExamType.value ||
      requestedNodeCode !== selectedNodeCode.value
    ) {
      return
    }
    if (data.difficultyCount) {
      difficulties.value = difficulties.value.map((d) => ({
        ...d,
        count: data.difficultyCount[d.id] || 0,
      }))
    }
  } catch {
    if (requestSequence === summaryLoadSequence) {
      resetQuestionSummary()
      summaryFailed.value = true
    }
  } finally {
    if (requestSequence === summaryLoadSequence) summaryLoading.value = false
  }
}

// 汇总筛选变化或请求失败时统一清空总数与各难度数量，使练习按钮同步失效。
function resetQuestionSummary(): void {
  difficulties.value = difficulties.value.map((item) => ({ ...item, count: 0 }))
}

// 考纲失败需先恢复共享范围，题量失败则仅重试轻量统计接口。
async function retryQuestionSummary(): Promise<void> {
  if (workspace.syllabusError) await workspace.loadSyllabus(true).catch(() => undefined)
  else await loadQuestionSummary()
}
// 分别比较上下文值，仅真实切换时清理练习意图；同账号会员刷新不能中断确认或日卡续接。
watch(
  [
    () => isActive.value,
    () => ready.value,
    () => scopeLoading.value,
    () => activeExamType.value,
    () => selectedNodeCode.value,
    () => auth.isLoggedIn,
    () => auth.user?.id,
    () => workspace.syllabusError,
  ],
  () => {
    practiceContextVersion += 1
    summaryLoadSequence += 1
    practiceLoadSequence += 1
    selectionDialogVisible.value = upgradeDialogVisible.value = paymentVisible.value = false
    pendingDirectPractice.value = null
    startingDifficultyId.value = null
    activePractice.value = null
    resetQuestionSummary()
    summaryFailed.value = workspace.syllabusError
    summaryLoading.value = isActive.value && scopeLoading.value && !workspace.syllabusError
    paymentExamType.value = activeExamType.value
    if (!isActive.value || !ready.value) return
    void loadQuestionSummary()
    void loadActivePractice()
  },
  { immediate: true, flush: 'sync' },
)
// 只有明确带难度的链接才高亮卡片，普通进入始终不预选中等难度。
watch(
  () => [isActive.value, activeExamType.value, route.query.code, route.query.difficulty],
  () => {
    if (!isActive.value) return
    const value = String(route.query.difficulty || '')
    targetDifficulty.value = difficulties.value.some((item) => item.id === value)
      ? (value as DifficultyId)
      : null
  },
  { immediate: true },
)
// 游客开始练习时进入登录，返回后仍保留考点和所选难度。
function requireLoginForPracticeAction(): boolean {
  if (auth.isLoggedIn) return false
  const returnTo = router.resolve({
    path: '/question-bank',
    query: { code: selectedNodeCode.value, mode: 'practice', difficulty: targetDifficulty.value },
  }).fullPath
  void router.push(createLoginRequiredRouteLocation(returnTo))
  return true
}
onBeforeUnmount(() => {
  summaryLoadSequence += 1
  practiceLoadSequence += 1
  practiceContextVersion += 1
})
// 移动端仅开放题库与考纲浏览，正式练习统一提示切换到电脑端。
function requireDesktopForQuestionBankPractice(): boolean {
  const isMobileViewport =
    window.matchMedia('(max-width: 780px)').matches || window.screen.width <= 780
  if (!isMobileViewport) return false
  ElMessage.info(t('试题练习需使用电脑端答题，请在电脑端打开后开始练习。'))
  return true
}

// 续答只携带 ExamRecord ID，题目集合和保存进度全部由服务端会话恢复。
function handleContinuePractice(): void {
  if (!activePractice.value) return
  if (requireDesktopForQuestionBankPractice()) return
  void router.push({
    path: '/practice',
    query: { examId: activePractice.value.examRecordId },
  })
}

// 答题页使用点击开始时冻结的范围，确认弹窗期间切换树节点不会改变本次练习归属。
function navigateToPractice(practice: PendingDirectPractice): void {
  if (requireDesktopForQuestionBankPractice()) return
  void router.push({
    path: '/practice',
    query: {
      code: practice.code,
      difficulty: practice.difficulty,
      examType: practice.examType,
    },
  })
}

// 开始按钮先确认知识点和默认五题计划，匹配不足时展示实际可生成题量。
function handleStartPractice(diff: DifficultyOption): void {
  if (summaryLoading.value || startingDifficultyId.value || !diff.count) return
  targetDifficulty.value = diff.id
  if (requireDesktopForQuestionBankPractice()) return
  if (requireLoginForPracticeAction()) return
  if (activePractice.value) {
    ElMessage.info(t('请先继续并完成当前练习'))
    return
  }

  const plannedQuestionCount = Math.min(diff.count, DIRECT_PRACTICE_QUESTION_COUNT)
  pendingDirectPractice.value = {
    code: selectedNodeCode.value,
    availableCount: diff.count,
    difficulty: diff.id,
    questionCount: plannedQuestionCount,
    examType: activeExamType.value,
  }
  selectionDialogVisible.value = true
}

// 用户确认范围后检查当前考试会员，未解锁时提供日卡和开通入口。
async function handleConfirmSelectedPractice(): Promise<void> {
  // AppDialog 由页面主动关闭；先退出范围确认，再承接会员提示。
  selectionDialogVisible.value = false
  if (requireDesktopForQuestionBankPractice()) {
    pendingDirectPractice.value = null
    return
  }
  if (requireLoginForPracticeAction()) return
  const pending = pendingDirectPractice.value
  if (!pending) return
  startingDifficultyId.value = pending.difficulty
  const request = practiceContextVersion
  try {
    const access = await checkMemberAccess({
      action: 'question-bank',
      examType: pending.examType,
      questionCount: pending.questionCount,
      code: pending.code,
    })
    if (
      request !== practiceContextVersion ||
      !isActive.value ||
      pendingDirectPractice.value !== pending
    )
      return
    if (access.allowed) {
      pendingDirectPractice.value = null
      navigateToPractice(pending)
      return
    }

    paymentExamType.value = pending.examType
    upgradeDialogVisible.value = true
  } catch {
    // 公共请求层已统一展示网络或服务端错误，此处只阻止按钮事件产生未处理异常。
  } finally {
    if (request === practiceContextVersion) startingDifficultyId.value = null
  }
}

// 取消首次确认时清理冻结的知识点和难度计划。
function handleCancelSelectedPractice(): void {
  pendingDirectPractice.value = null
}

// 免费日卡启用后继续使用此前冻结的练习参数，并重新由服务端校验会员权益。
async function handleDailyCardActivated(): Promise<void> {
  await handleConfirmSelectedPractice()
}

// 关闭权益拦截时清理此前冻结的练习参数，避免下次误续接旧操作。
function handleCancelMembershipAccess(): void {
  pendingDirectPractice.value = null
}

// 没有可用日卡或用户主动升级时再进入支付，并结束当前免费练习尝试。
function handleOpenPayment(): void {
  paymentPlan.value = 'annual_practice'
  upgradeDialogVisible.value = false
  paymentVisible.value = true
}

// 未完成购买便关闭收银台时结束此前冻结的练习意图。
function handlePaymentVisibilityChange(visible: boolean): void {
  paymentVisible.value = visible
  if (!visible) pendingDirectPractice.value = null
}

// 支付完成后刷新当前考试会员资格，当前页面无需重新登录即可继续练习。
async function handlePaymentSuccess(): Promise<void> {
  paymentVisible.value = false
  const userId = auth.user?.id
  const exam = activeExamType.value
  try {
    const context = await getMember()
    if (auth.user?.id !== userId || activeExamType.value !== exam) return
    auth.setMemberContext(context)
    await workspace.loadPersonal()
    if (!isActive.value || auth.user?.id !== userId || activeExamType.value !== exam) return
    if (pendingDirectPractice.value) {
      await handleConfirmSelectedPractice()
    } else {
      await Promise.all([loadQuestionSummary(), loadActivePractice()])
    }
  } catch {
    // 支付组件已确认成功，公共请求层负责提示权益刷新失败。
  }
}
</script>

<style scoped>
.question-bank {
  min-width: 0;
  color: var(--color-ink);
}
.qb-practice {
  min-width: 0;
  outline: none;
  scroll-margin-top: calc(var(--nav-height) + 20px);
}
.qb-practice-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 12px 0 18px;
  padding-top: 22px;
  border-top: 1px solid var(--color-line);
}
.qb-practice-heading h3 {
  margin: 0;
  font-size: 16px;
}
.qb-practice-summary {
  margin: 0;
  font-size: 13px;
  color: var(--color-ink-muted);
}
.qb-secondary.app-button.el-button {
  --app-button-bg: var(--color-surface);
  --app-button-color: var(--color-learning-blue);
  --app-button-border: var(--color-learning-blue-line);
  --app-button-hover-bg: var(--color-learning-blue-soft);
  --app-button-hover-border: var(--color-learning-blue);
  --app-button-active-bg: var(--color-learning-blue-soft);
  --app-button-active-border: var(--color-learning-blue);
}
.qb-active-practice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 5px;
  background: var(--color-learning-blue-soft);
}
.qb-active-practice > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 14px;
}
.qb-active-practice span {
  color: var(--color-ink-soft);
  font-size: 13px;
}
</style>

<style scoped src="./practice-difficulty.css"></style>
