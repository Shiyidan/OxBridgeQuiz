<!-- 分段诊断答题页：支持 ESAT 科目模块和 TMUA Paper 1/2 的独立计时与顺序锁定。 -->
<template>
  <div class="diagnostic-exam-page">
    <ExamWatermark v-if="session?.phase === 'answering'" :username="auth.user?.username" />
    <ExamVue
      v-if="session?.phase === 'answering' && activeModule"
      :key="timerKey"
      :exam-type="session.examType === 'TMUA' ? 'TMUA' : 'ESAT'"
      :mode="isMockExam ? 'mock-exam' : 'assessment'"
      :countdown-duration-seconds="activeModule.durationSeconds"
      :expires-at="activeModule.expiresAt"
      :server-now="session.serverNow"
      :initial-elapsed-seconds="0"
      :current-index="currentIndex"
      :total-count="questions.length"
      :answered-count="answeredCount"
      :section-title="t(activeModule.label)"
      :header-title="t(paperProgressTitle)"
      :pause-on-visibility="true"
      @back="handleBack"
      @answering-paused="handleAnsweringPaused"
      @answering-resumed="handleAnsweringResumed"
      @time-expired="handleModuleTimeExpired"
    />

    <main class="diagnostic-exam-shell">
      <div v-if="loading" class="diagnostic-status">
        {{ t('正在恢复{p0}...', { p0: t(isMockExam ? '模考中心' : '诊断测试') }) }}
      </div>
      <template v-else-if="session">
        <div v-if="session.phase === 'answering'" class="exam-layout">
          <aside class="question-nav" :aria-label="t(`当前${sectionNoun}题目导航`)">
            <strong>{{ t(displayModuleLabel(activeModule?.code, activeModule?.label)) }}</strong>
            <div class="question-nav__grid">
              <button
                v-for="(question, index) in questions"
                :key="question.id"
                type="button"
                :class="navItemClass(question, index)"
                :disabled="interactionLocked"
                @click="goToQuestion(index)"
              >
                {{ t(getQuestionDisplayNumber(question, index)) }}
              </button>
            </div>
            <div class="question-nav__summary">
              {{
                t('已答 {p0} · 未答 {p1}', {
                  p0: t(answeredCount),
                  p1: t(questions.length - answeredCount),
                })
              }}
            </div>
            <button
              type="button"
              class="question-nav__complete button_cancel"
              :disabled="interactionLocked || !questions.length"
              @click="confirmCompleteModule"
            >
              {{ t(completeSectionLabel) }}
            </button>
          </aside>

          <section
            class="question-panel"
            :class="{ 'question-panel--locked': moduleDeadlineReached }"
          >
            <QuestionCard
              show-favorite
              show-language-switcher
              v-model:language="questionLanguage"
              v-if="currentQuestion"
              :key="currentQuestion.id"
              :question="currentQuestion"
              :index="currentIndex"
              :question-label="t(currentQuestionLabel)"
              :selected-answer="answers[currentQuestion.id]"
              :meta-tags="currentKnowledgeTags"
              :disabled="interactionLocked"
              :show-mark="true"
              :marked="currentQuestionMarked"
              variant="exam"
              @select="handleSelectAnswer"
              @toggle-mark="toggleCurrentQuestionMark"
            />
            <footer class="question-actions">
              <button
                type="button"
                class="button_cancel"
                :disabled="interactionLocked || currentIndex === 0"
                @click="goToQuestion(currentIndex - 1)"
              >
                {{ t('上一题') }}
              </button>
              <button
                type="button"
                class="button_cancel"
                :disabled="interactionLocked || currentIndex >= questions.length - 1"
                @click="goToQuestion(currentIndex + 1)"
              >
                {{ t('下一题') }}
              </button>
            </footer>
          </section>

          <aside class="module-nav" :aria-label="t(`${sectionNoun}进度`)">
            <ol class="module-progress">
              <li
                v-for="(module, index) in session.modules || []"
                :key="module.code"
                :class="{
                  'module-progress__item--active': index === session.currentModuleIndex,
                  'module-progress__item--completed': module.status === 'completed',
                }"
              >
                <span>{{ t(displayModuleLabel(module.code, module.label)) }}</span>
                <small>
                  {{
                    t('{p0} 题 · {p1} 分钟', {
                      p0: t(module.totalQuestions),
                      p1: t(formatModuleMinutes(module.durationSeconds)),
                    })
                  }}</small
                >
              </li>
            </ol>
          </aside>
        </div>

        <div v-else-if="session.phase === 'ready_to_submit'" class="diagnostic-status">
          <p>
            {{
              t('全部{p0}已完成，{p1}', {
                p0: t(sectionNoun),
                p1: t(
                  transitioning
                    ? `正在提交${isMockExam ? '模考' : '诊断'}结果...`
                    : `${isMockExam ? '模考' : '诊断'}结果尚未提交。`,
                ),
              })
            }}
          </p>
          <button v-if="!transitioning" type="button" class="button_primary" @click="finalizeExam">
            {{ t('重试提交诊断结果') }}
          </button>
        </div>
      </template>
      <div v-else class="diagnostic-status">
        <p>
          {{
            translateDiagnosticError(
              loadError || `无法加载${isMockExam ? '模考中心' : '诊断测试'}。`,
            )
          }}
        </p>
        <button type="button" class="button_primary" @click="loadSession">
          {{ t('重新加载') }}
        </button>
      </div>
    </main>

    <AppDialog
      v-model="confirmDialog.visible"
      :title="t(confirmDialog.title)"
      :icon="WarningFilled"
      icon-color="var(--color-warning)"
      :confirm-text="t(confirmDialog.confirmText)"
      :cancel-text="t(confirmDialog.cancelText)"
      @confirm="resolveConfirmDialog(true)"
      @cancel="resolveConfirmDialog(false)"
    >
      <p>{{ t(confirmDialog.message) }}</p>
    </AppDialog>

    <ExamBreakDialog
      :visible="session?.phase === 'break'"
      :ends-at="breakState?.endsAt || null"
      :server-now="session?.serverNow || null"
      :next-module-label="t(breakState?.nextModuleLabel || `下一${sectionNoun}`)"
      :skipping="transitioning"
      @skip="handleSkipBreak"
      @elapsed="handleBreakElapsed"
    />

    <DiagnosticAnalysisDialog
      :model-value="analysisDialogVisible"
      :exam-id="submittedExamRecordId"
      :source="isMockExam ? 'mock-exam' : 'assessment'"
      @view-report="handleViewDiagnosticReport"
      @return-assessment="handleReturnToAssessment"
    />
  </div>
</template>

<script setup lang="ts">
import { t, translateDiagnosticError } from '@/locales'

import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { WarningFilled } from '@element-plus/icons-vue'
import ExamVue from '@/components/ExamVue.vue'
import ExamWatermark from '@/components/ExamWatermark.vue'
import AppDialog from '@/components/AppDialog.vue'
import ExamBreakDialog from '@/components/ExamBreakDialog.vue'
import QuestionCard from '@/components/QuestionCard.vue'
import { useQuestionLanguage } from '@/composables/useQuestionLanguage'
import DiagnosticAnalysisDialog from '@/components/DiagnosticAnalysisDialog.vue'
import {
  completeExamModule,
  getModuleExamSession,
  pauseExamModule,
  saveExamProgress,
  skipExamBreak,
  startExam,
  submitExam,
  type AnswerState,
  type ExamResponseInput,
  type StartExamResult,
} from '@/api/exam'
import { getMember } from '@/api/member'
import { useAuthStore } from '@/stores/auth'
import type { AttemptQuestion } from '@/types'
import { getApiErrorMessage, hasApiErrorCode } from '@/utils/request'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

// 同一答题组件根据路由区分诊断与模考中心，仅调整来源语义和返回入口。
const isMockExam = computed(() => route.name === 'mock-exam-session')

// 模考答题返回来源标签；旧链接没有来源时继续回到默认模拟试卷。
const mockExamReturnTarget = computed(() => {
  const sourceTab = route.query.sourceTab
  if (sourceTab === 'modules' || sourceTab === 'records') {
    return { path: '/mock-exams', query: { tab: sourceTab } }
  }
  return { path: '/mock-exams' }
})

// 单项交卷后直接落到已完成记录，避免返回目录后被默认记录状态隐藏。
const mockExamCompletionReturnTarget = computed(() => {
  const sourceTab = route.query.sourceTab
  const sourceMode = route.query.sourceMode
  if (
    sourceTab === 'modules' ||
    (session.value?.mockExamMode === 'single' && sourceTab !== 'records')
  ) {
    return {
      path: '/mock-exams',
      query: { tab: 'records', status: 'completed', mode: 'single' },
    }
  }
  if (sourceTab === 'records') {
    return {
      path: '/mock-exams',
      query: {
        tab: 'records',
        status: 'completed',
        mode:
          sourceMode === 'single' || sourceMode === 'full'
            ? sourceMode
            : session.value?.mockExamMode,
      },
    }
  }
  return mockExamReturnTarget.value
})

const loading = ref(true)
const loadError = ref('')
const session = ref<StartExamResult | null>(null)
const questions = shallowRef<AttemptQuestion[]>([])
const currentIndex = ref(0)
const answers = ref<Record<string, string>>({})
const markedQuestionIds = ref<Set<string>>(new Set())
const questionDurations = ref<Record<string, number>>({})
const visitedQuestionIds = ref<Set<string>>(new Set())
const transitioning = ref(false)
const moduleDeadlineReached = ref(false)
const submitted = ref(false)
const analysisDialogVisible = ref(false)
const submittedExamRecordId = ref('')
const timerKey = ref('')
const confirmDialog = ref({
  visible: false,
  title: '',
  message: '',
  confirmText: '确认',
  cancelText: '取消',
})
const submissionKey =
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `submit-${Date.now()}-${Math.random().toString(16).slice(2)}`
let questionEnteredAt = Date.now()
let timingPaused = false
let saveTimer: ReturnType<typeof setInterval> | null = null
let selectionSaveTimer: ReturnType<typeof setTimeout> | null = null
let progressSavePromise: Promise<void> | null = null
let pauseSessionPromise: Promise<void> | null = null
let resumeSessionPromise: Promise<void> | null = null
let leaveConfirmationPromise: Promise<boolean> | null = null
let confirmDialogResolver: ((confirmed: boolean) => void) | null = null
let pendingExpiredModuleCode = ''

// 当前可答模块由服务端会话决定，前端不自行解锁后续科目。
const activeModule = computed(() => session.value?.currentModule || null)
// 休息阶段的展示以会话返回的时间信息为准，支持刷新后恢复。
const breakState = computed(() => session.value?.break || null)
// 结合页面来源和会话模式识别单科模考，避免套用多科诊断操作。
const isSingleMockExam = computed(
  () => isMockExam.value && session.value?.mockExamMode === 'single',
)
// 根据当前模块内的导航位置选择题目，保持题干与答题卡同步。
const currentQuestion = computed(() => questions.value[currentIndex.value])
// 每场答卷默认英文，当前页按题目保存手动切换，不影响计时或答案。
const questionLanguage = useQuestionLanguage(() => currentQuestion.value?.id, () => session.value?.examRecordId)
// 按当前题目 ID 读取标记状态，切题时不沿用上一题的标记。
const currentQuestionMarked = computed(() =>
  Boolean(currentQuestion.value && markedQuestionIds.value.has(currentQuestion.value.id)),
)

// 顶部时间轴使用整张诊断试卷名称，当前科目或 Paper 仍由正文分段导航展示。
const paperProgressTitle = computed(() => {
  if (isMockExam.value) return session.value?.paperTitle || '模考中心'
  const examType = session.value?.examType || 'TMUA'
  const year = session.value?.paperYear
  return year ? `${examType}真题-${year}年` : session.value?.paperTitle || `${examType}真题`
})

// 当前题目按考试记录和分段隔离保存，标签切换或同标签刷新后仍回到离开前查看的题目。
function currentQuestionStorageKey(examRecordId: string, moduleCode: string): string {
  return `diagnostic-current-question:${examRecordId}:${moduleCode}`
}

// Mark 状态按整场考试隔离，切换科目后仍保留已标记的题目。
function markedQuestionsStorageKey(examRecordId: string): string {
  return `diagnostic-marked-questions:${examRecordId}`
}

// 会话存储异常或旧值损坏时回退为空集合，不影响正常作答流程。
function readStoredMarkedQuestionIds(examRecordId: string): Set<string> {
  try {
    const stored = JSON.parse(
      sessionStorage.getItem(markedQuestionsStorageKey(examRecordId)) || '[]',
    )
    return new Set(
      Array.isArray(stored)
        ? stored.filter((questionId): questionId is string => typeof questionId === 'string')
        : [],
    )
  } catch {
    return new Set()
  }
}

// 每次切换 Mark 后立即保存，刷新页面时仍可恢复当前考试的标记。
function persistMarkedQuestionIds(): void {
  const examRecordId = session.value?.examRecordId || ''
  if (!examRecordId) return
  sessionStorage.setItem(
    markedQuestionsStorageKey(examRecordId),
    JSON.stringify([...markedQuestionIds.value]),
  )
}

// Mark 只辅助本场答题定位，不进入答案快照或服务端判分数据。
function toggleCurrentQuestionMark(): void {
  const questionId = currentQuestion.value?.id
  if (!questionId || interactionLocked.value) return
  const nextMarkedQuestionIds = new Set(markedQuestionIds.value)
  if (nextMarkedQuestionIds.has(questionId)) nextMarkedQuestionIds.delete(questionId)
  else nextMarkedQuestionIds.add(questionId)
  markedQuestionIds.value = nextMarkedQuestionIds
  persistMarkedQuestionIds()
}

// 浏览器会话存储只保存题目 ID，不保存题目或答案内容。
function readStoredCurrentQuestionId(examRecordId: string, moduleCode: string): string {
  return sessionStorage.getItem(currentQuestionStorageKey(examRecordId, moduleCode)) || ''
}

// 切题和暂停前同步当前位置，服务端会话重新装载时以题目 ID 恢复而不依赖数组下标。
function persistCurrentQuestion(questionId = currentQuestion.value?.id || ''): void {
  const examRecordId = session.value?.examRecordId || ''
  const moduleCode = activeModule.value?.code || ''
  if (!examRecordId || !moduleCode || !questionId) return
  sessionStorage.setItem(currentQuestionStorageKey(examRecordId, moduleCode), questionId)
}
// 当前分段的完成数量只统计实际选择了答案的题目，访问后跳过的题目不计入进度。
const answeredCount = computed(
  () => questions.value.filter((question) => Boolean(answers.value[question.id])).length,
)
// 阶段切换、模块到时、试卷失效或暂停时统一锁定作答，防止越过会话边界。
const interactionLocked = computed(
  () =>
    transitioning.value ||
    moduleDeadlineReached.value ||
    Boolean(session.value?.isExpired) ||
    session.value?.phase === 'paused' ||
    session.value?.phase === 'break_paused',
)
// 根据冻结模块清单判断当前是否最后一科，决定下一步是换科还是交卷。
const isFinalModule = computed(
  () => (session.value?.currentModuleIndex || 0) === (session.value?.modules?.length || 1) - 1,
)
// 服务端考试类型决定页面使用 TMUA 分卷语义还是 ESAT 科目语义。
const isTmua = computed(() => session.value?.examType === 'TMUA')
// 学生操作提示统一使用考试真实结构名称，避免把 TMUA Paper 称为学科。
const sectionNoun = computed(() => (isTmua.value ? '试卷' : '科目'))
// 最后一段结束即进入交卷，其余分段只锁定当前答案并继续流程。
const completeSectionLabel = computed(() =>
  isFinalModule.value ? '结束本次考试并交卷' : '进入下一节考试',
)

// 分段导航统一使用简洁名称，Paper 分卷去掉学术副标题，其他科目沿用服务端名称。
function displayModuleLabel(code?: string, fallbackLabel?: string): string {
  const normalizedCode = String(code || '')
    .trim()
    .toLowerCase()
  const normalizedLabel = String(fallbackLabel || '').toLowerCase()
  if (normalizedCode === 'paper1' || /paper\s*1/.test(normalizedLabel)) return 'Paper 1'
  if (normalizedCode === 'paper2' || /paper\s*2/.test(normalizedLabel)) return 'Paper 2'
  return fallbackLabel || '当前分段'
}

// 每个分段使用自身配置的时长，避免 ESAT 不同科目的信息相互覆盖。
function formatModuleMinutes(durationSeconds: number): number {
  return Math.round(Math.max(0, durationSeconds) / 60)
}

// 诊断流程的确认操作统一进入项目弹窗组件，并以 Promise 保持原有业务调用顺序。
function requestConfirmation(options: {
  title: string
  message: string
  confirmText: string
  cancelText?: string
}): Promise<boolean> {
  if (confirmDialogResolver) return Promise.resolve(false)
  confirmDialog.value = {
    visible: true,
    title: options.title,
    message: options.message,
    confirmText: options.confirmText,
    cancelText: options.cancelText || '取消',
  }
  return new Promise<boolean>((resolve) => {
    confirmDialogResolver = resolve
  })
}

// 用户确认、取消或关闭弹窗时只结算一次等待中的诊断流程。
function resolveConfirmDialog(confirmed: boolean): void {
  confirmDialog.value.visible = false
  const resolver = confirmDialogResolver
  confirmDialogResolver = null
  resolver?.(confirmed)
}

// 题号展示使用当前分段内题号，数据库全卷序号只作为旧数据兜底。
const currentQuestionLabel = computed(() => {
  const question = currentQuestion.value
  if (!question) return ''
  return `Question ${getQuestionDisplayNumber(question, currentIndex.value)}`
})

// 知识点按叶子节点、考纲节点、主题依次回退，禁止使用 Paper 或科目名称冒充知识点。
const currentKnowledgeTags = computed(() => {
  const question = currentQuestion.value
  if (!question) return []
  const knowledgeLabels = (question.knowledge_points || [])
    .map((point) => point.label?.trim())
    .filter((label): label is string => Boolean(label))
  if (knowledgeLabels.length) return [...new Set(knowledgeLabels)]

  const syllabusLabels = (question.syllabus_points || [])
    .map((point) => point.label?.trim())
    .filter((label): label is string => Boolean(label))
  if (syllabusLabels.length) return [...new Set(syllabusLabels)]

  const topic = question.topic?.trim()
  return topic ? [topic] : []
})

// 模块内题号缺失时使用当前模块中的数组顺序兜底。
function getQuestionDisplayNumber(question: AttemptQuestion, index: number): number {
  return question.module_question_number || index + 1
}

// 服务端会话是当前模块、休息阶段和截止时间的唯一数据源。
async function loadSession(): Promise<void> {
  loading.value = true
  loadError.value = ''
  const examRecordId = typeof route.query.examRecordId === 'string' ? route.query.examRecordId : ''
  try {
    const paperId = String(route.params.paperId || '')
    if (isMockExam.value && !examRecordId) {
      ElMessage.error(t('模考答卷身份缺失，请返回模考中心重新进入。'))
      await router.replace('/mock-exams')
      return
    }
    const data = examRecordId
      ? await getModuleExamSession(examRecordId, { silent: true })
      : await startExam(
          {
            paperId,
            moduleCodes:
              typeof route.query.moduleCodes === 'string'
                ? route.query.moduleCodes.split(',').filter(Boolean)
                : undefined,
          },
          { silent: true },
        )
    // 创建成功后固定原答卷地址，后续加载失败重试和刷新都恢复同一次考试。
    if (!examRecordId) {
      await router.replace({ query: { ...route.query, examRecordId: data.examRecordId } })
    }
    await applySession(data)
    if (data.phase === 'ready_to_submit') await finalizeExam()
  } catch (error: unknown) {
    if (!isMockExam.value && hasApiErrorCode(error, 'DIAGNOSTIC_IN_PROGRESS')) {
      await router.replace({ path: '/assessment', query: { resumeDiagnostic: '1' } })
      return
    }
    // 加载请求统一静默，由页面保留重试说明并只弹一次错误。
    loadError.value = getApiErrorMessage(
      error,
      `${isMockExam.value ? '模考中心' : '诊断测试'}加载失败，请稍后重试。`,
    )
    ElMessage.error(translateDiagnosticError(loadError.value))
  } finally {
    loading.value = false
  }
}

// 切换分段时只保留服务端下发的当前作答状态，已完成分段不会再暴露。
async function applySession(nextSession: StartExamResult): Promise<void> {
  const previousQuestionId = currentQuestion.value?.id || ''
  if (previousQuestionId) persistCurrentQuestion(previousQuestionId)
  session.value = nextSession
  markedQuestionIds.value = readStoredMarkedQuestionIds(nextSession.examRecordId)
  if (nextSession.phase === 'submitted') {
    submitted.value = true
    submittedExamRecordId.value = nextSession.examRecordId
    if (isSingleMockExam.value) {
      await router.replace(mockExamCompletionReturnTarget.value)
      return
    }
    analysisDialogVisible.value = true
    return
  }
  if (nextSession.phase === 'ready_to_submit') {
    questions.value = []
    moduleDeadlineReached.value = true
    return
  }
  if (nextSession.phase !== 'answering' || !nextSession.currentModule) {
    questions.value = []
    timingPaused = true
    moduleDeadlineReached.value = false
    return
  }

  moduleDeadlineReached.value = Boolean(nextSession.isExpired)
  questions.value = nextSession.questions || []
  answers.value = { ...nextSession.answers }
  questionDurations.value = { ...nextSession.questionDurations }
  visitedQuestionIds.value = new Set(
    questions.value
      .filter((question) => {
        return Boolean(
          answers.value[question.id] ||
          (nextSession.questionDurations?.[question.id] || 0) > 0 ||
          nextSession.answerStates?.[question.id] === 'skipped',
        )
      })
      .map((question) => question.id),
  )
  const storedQuestionId = readStoredCurrentQuestionId(
    nextSession.examRecordId,
    nextSession.currentModule.code,
  )
  const restoredQuestionIndex = questions.value.findIndex(
    (question) => question.id === (previousQuestionId || storedQuestionId),
  )
  const firstUnanswered = questions.value.findIndex((question) => !answers.value[question.id])
  currentIndex.value =
    restoredQuestionIndex >= 0
      ? restoredQuestionIndex
      : firstUnanswered >= 0
        ? firstUnanswered
        : Math.max(questions.value.length - 1, 0)
  if (currentQuestion.value) visitedQuestionIds.value.add(currentQuestion.value.id)
  persistCurrentQuestion()
  timingPaused = false
  questionEnteredAt = Date.now()
  timerKey.value = `${nextSession.examRecordId}:${nextSession.currentModule.code}:${nextSession.currentModule.expiresAt}`
  if (nextSession.isExpired) await handleModuleTimeExpired()
}

// 已作答优先，其余按访问记录区分主动跳过与尚未查看。
function getAnswerState(question: AttemptQuestion): AnswerState {
  if (answers.value[question.id]) return 'answered'
  return visitedQuestionIds.value.has(question.id) ? 'skipped' : 'unseen'
}

// 切题、保存和阶段切换前累计当前题的可见作答时长。
function recordCurrentDuration(): void {
  if (timingPaused || !currentQuestion.value) return
  const elapsed = Math.max(0, Math.round((Date.now() - questionEnteredAt) / 1000))
  questionDurations.value = {
    ...questionDurations.value,
    [currentQuestion.value.id]: (questionDurations.value[currentQuestion.value.id] || 0) + elapsed,
  }
  questionEnteredAt = Date.now()
}

// 当前分段始终提交完整快照，避免最后一次选择未进入定时保存。
function buildResponses(): ExamResponseInput[] {
  return questions.value.map((question) => ({
    questionId: question.id,
    selectedAnswer: answers.value[question.id] || null,
    durationSeconds: Math.max(0, Math.round(questionDurations.value[question.id] || 0)),
    answerState: getAnswerState(question),
  }))
}

// 自动保存失败保持静默，主动离开页面时由调用方展示错误并阻止离开。
async function saveProgress(showError = false): Promise<void> {
  if (!session.value || session.value.phase !== 'answering' || transitioning.value) return
  recordCurrentDuration()
  if (progressSavePromise) {
    try {
      await progressSavePromise
    } catch {
      // 当前完整快照会重试上一次保存失败的数据。
    }
  }
  if (!session.value || session.value.phase !== 'answering' || transitioning.value) return
  const request = saveExamProgress(session.value.examRecordId, buildResponses()).then(
    () => undefined,
  )
  progressSavePromise = request
  try {
    await request
  } catch (error: unknown) {
    if (hasApiErrorCode(error, 'EXAM_EXPIRED')) {
      await handleModuleTimeExpired()
      return
    }
    if (showError) throw error
  } finally {
    if (progressSavePromise === request) progressSavePromise = null
  }
}

// 当前分段内切题时结算上一题用时，并记录新题已访问。
function goToQuestion(index: number): void {
  if (
    interactionLocked.value ||
    index < 0 ||
    index >= questions.value.length ||
    index === currentIndex.value
  )
    return
  recordCurrentDuration()
  currentIndex.value = index
  if (currentQuestion.value) visitedQuestionIds.value.add(currentQuestion.value.id)
  persistCurrentQuestion()
  questionEnteredAt = Date.now()
}

// 答案只写入当前模块本地快照，保存与锁定均以题目 ID 提交。
function handleSelectAnswer(label: string): void {
  if (!currentQuestion.value || interactionLocked.value) return
  answers.value = { ...answers.value, [currentQuestion.value.id]: label }
  if (selectionSaveTimer) clearTimeout(selectionSaveTimer)
  // 选择后短防抖保存，减少刷新、崩溃或恰好到点时尚未落库的答案窗口。
  selectionSaveTimer = setTimeout(() => void saveProgress(), 400)
}

// 题号状态只反映当前分段，不暴露已锁定分段或未来分段。
function navItemClass(question: AttemptQuestion, index: number): Record<string, boolean> {
  return {
    'question-nav__item': true,
    'question-nav__item--current': currentIndex.value === index,
    'question-nav__item--answered': Boolean(answers.value[question.id]),
    'question-nav__item--marked': markedQuestionIds.value.has(question.id),
    'question-nav__item--skipped':
      visitedQuestionIds.value.has(question.id) &&
      !answers.value[question.id] &&
      currentIndex.value !== index,
  }
}

// 页面隐藏时冻结服务端分段剩余时间，保证标签切换、锁屏和主动退出使用同一计时规则。
function handleAnsweringPaused(): void {
  void pauseCurrentModule().catch(() => undefined)
}

// 页面重新可见后由服务端基于冻结秒数生成新截止时间。
function handleAnsweringResumed(): void {
  void resumePausedModule().catch(() => undefined)
}

// 分段一旦结束便不可返回，未答题存在时需向学生明确二次确认。
async function confirmCompleteModule(): Promise<void> {
  if (interactionLocked.value) return
  const unanswered = questions.value.length - answeredCount.value
  const nextSection = session.value?.modules?.[(session.value?.currentModuleIndex || 0) + 1]
  const confirmed = await requestConfirmation({
    message:
      unanswered > 0
        ? `本${sectionNoun.value}还有 ${unanswered} 题未作答。结束后不能返回修改，是否继续？`
        : `本${sectionNoun.value}结束后不能返回修改，是否继续？`,
    title: isFinalModule.value ? '完成诊断测试' : `结束当前${sectionNoun.value}`,
    confirmText: isFinalModule.value
      ? '完成并交卷'
      : isTmua.value
        ? `结束并开始 ${displayModuleLabel(nextSection?.code, nextSection?.label || 'Paper 2')}`
        : '结束并进入休息',
    cancelText: '继续答题',
  })
  if (confirmed) await completeCurrentModule()
}

// 服务端锁定当前分段后返回休息、下一分段或待交卷阶段，前端不自行推断下一状态。
async function completeCurrentModule(): Promise<void> {
  if (!session.value || transitioning.value || session.value.phase !== 'answering') return
  transitioning.value = true
  recordCurrentDuration()
  timingPaused = true
  let nextSession: StartExamResult | null = null
  try {
    if (progressSavePromise) {
      try {
        await progressSavePromise
      } catch {
        // 模块锁定请求携带完整快照，可覆盖失败的增量保存。
      }
    }
    nextSession = await completeExamModule(session.value.examRecordId, buildResponses())
    await applySession(nextSession)
  } catch {
    if (!moduleDeadlineReached.value) {
      timingPaused = false
      questionEnteredAt = Date.now()
    }
  } finally {
    transitioning.value = false
    continuePendingModuleExpiry()
  }
  if (nextSession?.phase === 'ready_to_submit') await finalizeExam()
}

// 切换请求期间到达的到期事件必须在阶段稳定后重新核对，不能静默丢弃。
function continuePendingModuleExpiry(): void {
  const expiredModuleCode = pendingExpiredModuleCode
  pendingExpiredModuleCode = ''
  if (
    expiredModuleCode &&
    session.value?.phase === 'answering' &&
    activeModule.value?.code === expiredModuleCode &&
    (session.value.isExpired || moduleDeadlineReached.value)
  ) {
    void handleModuleTimeExpired()
    return
  }
  if (
    document.hidden &&
    (session.value?.phase === 'answering' || session.value?.phase === 'break')
  ) {
    window.setTimeout(() => void pauseCurrentModule().catch(() => undefined), 0)
  }
}

// 分段倒计时归零时直接锁定当前答案，不触发整场考试提前交卷。
async function handleModuleTimeExpired(): Promise<void> {
  if (session.value?.phase !== 'answering' || !activeModule.value) return
  const expiredModuleCode = activeModule.value.code
  moduleDeadlineReached.value = true
  timingPaused = true
  if (transitioning.value) {
    pendingExpiredModuleCode = expiredModuleCode
    return
  }
  ElMessage.warning(t(`当前${sectionNoun.value}时间已结束，答案已锁定`))
  await completeCurrentModule()
}

// 跳过和自然结束共用幂等接口，下一科目的开始时间由服务端决定。
async function advanceFromBreak(): Promise<void> {
  if (!session.value || transitioning.value || session.value.phase !== 'break') return
  transitioning.value = true
  try {
    const next = await skipExamBreak(session.value.examRecordId)
    await applySession(next)
  } catch {
    // Axios 公共响应处理会展示后端 errMsg。
  } finally {
    transitioning.value = false
    continuePendingModuleExpiry()
  }
}

// 学生主动跳过休息时立即请求开启下一科目。
function handleSkipBreak(): void {
  void advanceFromBreak()
}

// 休息倒计时自然结束时请求恢复最新会话并开始下一科目。
function handleBreakElapsed(): void {
  void advanceFromBreak()
}

// 确认离开答题页时保存完整快照，并由服务端冻结当前分段的剩余秒数。
async function pauseCurrentModule(): Promise<void> {
  if (!session.value || (session.value.phase !== 'answering' && session.value.phase !== 'break'))
    return
  if (pauseSessionPromise) {
    await pauseSessionPromise
    return
  }
  if (transitioning.value) return

  const isAnswering = session.value.phase === 'answering'
  const examRecordId = session.value.examRecordId
  const moduleCode = activeModule.value?.code || breakState.value?.nextModuleCode || ''
  const operation = (async () => {
    if (isAnswering) recordCurrentDuration()
    timingPaused = true
    transitioning.value = true
    if (selectionSaveTimer) {
      clearTimeout(selectionSaveTimer)
      selectionSaveTimer = null
    }
    if (progressSavePromise) {
      try {
        await progressSavePromise
      } catch {
        // 暂停接口携带完整快照，可覆盖失败的增量保存。
      }
    }

    let nextSession: StartExamResult | null = null
    let pauseSucceeded = false
    try {
      nextSession = await pauseExamModule(
        examRecordId,
        moduleCode,
        isAnswering ? buildResponses() : [],
      )
      await applySession(nextSession)
      pauseSucceeded = true
    } catch (error: unknown) {
      if (!moduleDeadlineReached.value) {
        timingPaused = false
        questionEnteredAt = Date.now()
        timerKey.value = `${timerKey.value}:pause-failed:${Date.now()}`
      }
      throw error
    } finally {
      transitioning.value = false
      if (pauseSucceeded) continuePendingModuleExpiry()
    }

    if (nextSession?.phase === 'ready_to_submit') await finalizeExam()
  })()
  pauseSessionPromise = operation
  try {
    await operation
  } finally {
    if (pauseSessionPromise === operation) pauseSessionPromise = null
  }
}

// 暂停请求完成后再恢复，避免快速切出切回造成旧截止时间与新截止时间并存。
async function resumePausedModule(): Promise<void> {
  if (pauseSessionPromise) {
    try {
      await pauseSessionPromise
    } catch {
      return
    }
  }
  if (document.hidden || !session.value || session.value.phase === 'submitted') return
  if (session.value.phase === 'answering') {
    timingPaused = false
    questionEnteredAt = Date.now()
    timerKey.value = `${timerKey.value}:resume:${Date.now()}`
    return
  }
  if (session.value.phase !== 'paused' && session.value.phase !== 'break_paused') return
  if (resumeSessionPromise) {
    await resumeSessionPromise
    return
  }

  const examRecordId = session.value.examRecordId
  const operation = (async () => {
    transitioning.value = true
    let nextSession: StartExamResult | null = null
    try {
      nextSession = await getModuleExamSession(examRecordId)
      await applySession(nextSession)
    } finally {
      transitioning.value = false
      continuePendingModuleExpiry()
    }
    if (nextSession?.phase === 'ready_to_submit') await finalizeExam()
  })()
  resumeSessionPromise = operation
  try {
    await operation
  } finally {
    if (resumeSessionPromise === operation) resumeSessionPromise = null
  }
}

// ExamVue 在暂停后可能已卸载，由页面级可见性监听负责触发服务端恢复。
function handleDocumentVisibilityChange(): void {
  if (document.hidden) {
    void pauseCurrentModule().catch(() => undefined)
    return
  }
  void resumePausedModule().catch(() => undefined)
}

// 所有分段均锁定后提交空响应；服务端统一生成成绩，仅完整考试继续进入诊断分析。
async function finalizeExam(): Promise<void> {
  if (!session.value || submitted.value || transitioning.value) return
  transitioning.value = true
  try {
    const result = await submitExam(session.value.examRecordId, {
      responses: [],
      submissionKey,
    })
    submitted.value = true
    submittedExamRecordId.value = result.examRecordId
    try {
      auth.setMemberContext(await getMember())
    } catch {
      // 额度刷新失败不影响已经保存的考试结果。
    }
    if (isSingleMockExam.value) {
      await router.push(mockExamCompletionReturnTarget.value)
      return
    }
    analysisDialogVisible.value = true
  } catch {
    // Axios 公共响应处理会展示后端 errMsg。
  } finally {
    transitioning.value = false
  }
}

// 页面入口和浏览器历史返回共用同一确认流程，只有保存并暂停成功后才允许离开。
async function confirmAndPauseBeforeLeaving(): Promise<boolean> {
  if (submitted.value) return true
  if (transitioning.value) return false
  if (session.value?.phase !== 'answering' && session.value?.phase !== 'break') return true
  if (leaveConfirmationPromise) return leaveConfirmationPromise

  const operation = (async () => {
    try {
      const confirmed = await requestConfirmation({
        title: '确认返回',
        message: `返回${isMockExam.value ? '模考中心' : '诊断中心'}会保存当前${sectionNoun.value}进度，之后可继续测试。`,
        confirmText: '保存并返回',
        cancelText: '继续答题',
      })
      if (!confirmed) return false
      await pauseCurrentModule()
      return true
    } catch {
      // 取消返回或保存失败时留在当前页面。
      return false
    }
  })()
  leaveConfirmationPromise = operation
  try {
    return await operation
  } finally {
    if (leaveConfirmationPromise === operation) leaveConfirmationPromise = null
  }
}

// 页面内返回入口确认成功后固定回到诊断测试首页。
async function handleBack(): Promise<void> {
  if (await confirmAndPauseBeforeLeaving()) {
    await router.push(isMockExam.value ? mockExamReturnTarget.value : '/assessment')
  }
}

// 分析完成后按弹窗返回的考试类型路由进入诊断报告。
async function handleViewDiagnosticReport(target: string): Promise<void> {
  analysisDialogVisible.value = false
  await router.push(target)
}

// 暂不查看报告时返回诊断测试列表并刷新试卷状态。
async function handleReturnToAssessment(): Promise<void> {
  analysisDialogVisible.value = false
  await router.push(isMockExam.value ? mockExamCompletionReturnTarget.value : '/assessment')
}

// 进入答题页先恢复服务端会话，再启用周期保存与页面可见性切换保护。
onMounted(() => {
  void loadSession()
  saveTimer = setInterval(() => void saveProgress(), 30_000)
  document.addEventListener('visibilitychange', handleDocumentVisibilityChange)
})

// 离开答题页时移除保存计时与事件监听，并结束未决确认，避免旧会话继续更新。
onBeforeUnmount(() => {
  if (saveTimer) clearInterval(saveTimer)
  if (selectionSaveTimer) clearTimeout(selectionSaveTimer)
  resolveConfirmDialog(false)
  document.removeEventListener('visibilitychange', handleDocumentVisibilityChange)
})

// 站内跳转前先确认离开并保存暂停状态，允许取消导航以继续当前作答。
onBeforeRouteLeave(async () => confirmAndPauseBeforeLeaving())
</script>

<style scoped lang="scss">
.diagnostic-exam-page {
  min-height: 100vh;
  background: var(--color-bg);
}

.diagnostic-exam-shell {
  --exam-layout-gap: 24px;
  --module-nav-width: 160px;

  width: calc(var(--fluid-shell-width) + var(--module-nav-width) + var(--exam-layout-gap));
  margin: 0 auto;
  padding: 0 72px;
}

.module-progress {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.module-progress li {
  display: flex;
  min-width: 0;
  align-items: flex-start;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
}

.module-progress li small {
  color: var(--color-ink-muted);
  font-size: inherit;
}

.module-progress__item--active {
  border-color: var(--color-ink) !important;
  color: var(--color-ink) !important;
}

.exam-layout {
  display: grid;
  grid-template-areas: 'questions content modules';
  grid-template-columns: 240px minmax(0, 1fr) var(--module-nav-width);
  gap: var(--exam-layout-gap);
  margin-top: 14px;
}

.question-nav,
.question-panel {
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-surface);
}

.question-nav {
  position: sticky;
  top: 78px;
  z-index: 10;
  grid-area: questions;
  align-self: start;
  display: grid;
  gap: 8px;
  padding: 20px;
}

.question-nav__grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 7px;
  margin: 12px 0;
}

.question-nav__item {
  position: relative;
  aspect-ratio: 1;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-surface);
  color: var(--color-ink-soft);
  cursor: pointer;
}

// .question-nav__item--marked::after {
//   position: absolute;
//   bottom: 4px;
//   left: 50%;
//   width: 14px;
//   height: 2px;
//   border-radius: 999px;
//   background: #ef4444;
//   content: '';
//   transform: translateX(-50%);
// }

.question-nav__item--current {
  border-color: var(--color-ink);
  box-shadow: inset 0 0 0 1px var(--color-ink);
}

.question-nav__item--answered {
  background: var(--color-ink);
  color: var(--color-ink-inverse);
}

.question-nav__item--skipped {
  background: var(--color-warning-bg);
}

.question-nav__summary {
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
}

.question-nav__complete {
  min-height: 40px;
  margin-top: 8px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  cursor: pointer;
}

.question-panel {
  grid-area: content;
  padding: 20px 28px;
}

.module-nav {
  grid-area: modules;
  align-self: start;
  transform: translateX(48px);
}

.question-panel--locked :deep(.opt-card) {
  pointer-events: none;
  opacity: 0.72;
}

.question-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.question-actions button {
  min-width: 96px;
  min-height: 40px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  cursor: pointer;
}

.diagnostic-status {
  display: grid;
  min-height: 420px;
  place-items: center;
  color: var(--color-ink-muted);
}

@media (max-width: 900px) {
  .module-progress {
    display: flex;
    flex-wrap: wrap;
  }

  .module-progress li {
    min-width: 112px;
  }

  .exam-layout {
    grid-template-areas:
      'modules'
      'questions'
      'content';
    grid-template-columns: 1fr;
  }

  .module-nav {
    transform: none;
  }

  .question-nav {
    position: static;
  }
}
</style>
