<!-- 练习记录页：集中展示试题库产生的临时练习与进行中答卷。 -->
<template>
  <div class="practice-records">
    <section aria-labelledby="practice-records-title">
      <header class="records-header">
        <div>
          <h2 id="practice-records-title">{{ t('练习记录') }}</h2>
          <p>{{ t('这里记录从题库直接开始的练习。练习册的成绩请在「我的练习册」中查看。') }}</p>
        </div>
        <AppButton type="text" :icon="Back" @click="handleBackToQuestionBank">
          <span>{{ t(auth.activeExamType === 'ESAT' ? '返回学习总览' : '返回题库练习') }}</span>
        </AppButton>
      </header>

      <section v-if="activeTemporaryPractice" class="active-record" :aria-label="t('进行中练习')">
        <div>
          <span class="active-record__status">{{ t('进行中') }}</span>
          <strong>{{ t('{p0} 临时练习', { p0: activeTemporaryPractice.examType }) }}</strong>
          <small>
            {{ t('已答 {p0}/{p1} 题 · 开始于 {p2}', { p0: activeTemporaryPractice.answeredCount, p1: activeTemporaryPractice.totalQuestions, p2: formatDateTime(activeTemporaryPractice.startedAt) }) }}
          </small>
        </div>
        <AppButton @click="continuePractice">{{ t('继续练习') }}</AppButton>
      </section>

      <section v-if="!auth.isLoggedIn" class="records-state records-state--empty">
        <Clock aria-hidden="true" />
        <strong>{{ t('登录后查看练习记录') }}</strong>
        <p>{{ t('每次交卷后，可以在这里回顾成绩、用时和逐题解析。') }}</p>
        <AppButton @click="router.push(createAuthRouteLocation('login', route.fullPath))">{{ t('登录查看') }}</AppButton>
      </section>
      <section v-else-if="loading" class="records-state">{{ t('正在加载练习记录...') }}</section>
      <section v-else-if="loadError" class="records-state records-state--error">
        <p>{{ translateInterfaceError(loadError) }}</p>
        <AppButton type="secondary" size="small" @click="loadRecords">{{ t('重新加载') }}</AppButton>
      </section>
      <section v-else-if="records.length" class="records-list" :aria-label="t('已完成练习记录')">
        <div class="records-list__toolbar">
          <div>
            <strong>{{ t('已完成练习') }}</strong>
            <span>{{ t('回顾每次作答表现与题目解析') }}</span>
          </div>
          <span class="records-list__total">{{ t('共 {p0} 条记录', { p0: total }) }}</span>
        </div>
        <div class="records-list__header" aria-hidden="true">
          <span>{{ t('练习内容') }}</span>
          <span>{{ t('练习设置') }}</span>
          <span>{{ t('成绩') }}</span>
          <span>{{ t('正确率') }}</span>
          <span>{{ t('用时') }}</span>
          <span>{{ t('交卷时间') }}</span>
          <span></span>
        </div>
        <article v-for="record in records" :key="record.id" class="record-row">
          <div class="record-row__scope">
            <strong :title="formatScopeTitle(record)">{{ formatScopeTitle(record) }}</strong>
            <small :title="formatScopePath(record)">{{ formatScopePath(record) }}</small>
          </div>
          <div class="record-row__settings">
            <span class="record-tag">{{ t('专项练习') }}</span>
            <span v-if="record.snapshot.difficulty" class="record-tag">
              {{ formatDifficulty(record.snapshot.difficulty) }}
            </span>
            <span class="record-tag">{{ t('{p0}题', { p0: record.totalQuestions }) }}</span>
            <small v-if="formatPlannedCount(record)">{{ formatPlannedCount(record) }}</small>
          </div>
          <strong class="record-row__score" :data-label="t('成绩')">
            {{ record.correctCount }} / {{ record.totalQuestions }}
          </strong>
          <div
            class="record-row__accuracy"
            :data-label="t('正确率')"
            :data-level="masteryLevel(record.accuracy)"
          >
            <strong>{{ record.accuracy }}%</strong>
            <small>{{ masteryLabel(record.accuracy) }}</small>
          </div>
          <span class="record-row__duration" :data-label="t('用时')">
            {{ formatDuration(record.durationSeconds) }}
          </span>
          <span class="record-row__submitted" :data-label="t('交卷时间')">
            {{ formatDateTime(record.submittedAt) }}
          </span>
          <AppButton
            type="link"
            size="small"
            :icon="Right"
            icon-position="right"
            class="record-row__detail"
            :disabled="analysisChecking"
            @click="openRecord(record.id)"
            >{{ t('查看解析') }}</AppButton
          >
        </article>
        <AppPagination
          :page="page"
          :page-size="pageSize"
          :page-sizes="[5, 10, 20]"
          :total="total"
          layout="total, sizes, prev, pager, next"
          @page-change="handlePageChange"
          @page-size-change="handlePageSizeChange"
        />
      </section>
      <section v-else class="records-state records-state--empty">
        <Clock aria-hidden="true" />
        <strong>{{ t('暂无临时练习记录') }}</strong>
        <p>{{ t('从题库选择考点和难度，交卷后就能在这里回顾成绩和解析。') }}</p>
        <AppButton @click="openPractice">{{ t('前往题库练习') }}</AppButton>
      </section>
    </section>
    <AnalysisMembershipDialog
      v-model="analysisMembershipOpen"
      :exam-type="analysisExamType"
      @renewed="resumeAnalysis"
    />
  </div>
</template>

<script setup lang="ts">
import { i18n, t, translateInterfaceError } from '@/locales'
import { syllabusDisplayLabel } from '@/utils/syllabusDisplay'
import AppButton from '@/components/AppButton.vue'
import { Back, Clock, Right } from '@element-plus/icons-vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppPagination from '@/components/AppPagination.vue'
import AnalysisMembershipDialog from '@/components/AnalysisMembershipDialog.vue'
import { getExamReviewAccess } from '@/api/exam'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'
import {
  getPracticeNotebooks,
  getTemporaryPracticeHistory,
  type ActiveNotebookPractice,
  type TemporaryPracticeHistoryRecord,
} from '@/api/practiceNotebook'
import { getApiErrorMessage } from '@/utils/request'
import { createAuthRouteLocation } from '@/utils/authRedirect'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const analysisMembershipOpen = ref(false)
const analysisChecking = ref(false)
const analysisExamType = ref<string>(auth.activeExamType)
const pendingAnalysisId = ref<string | null>(null)
let recordsPageActive = true
onBeforeUnmount(() => {
  recordsPageActive = false
})
const records = ref<TemporaryPracticeHistoryRecord[]>([])
const activePractice = ref<ActiveNotebookPractice | null>(null)
const loading = ref(true)
const loadError = ref('')
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
let initialized = false
let requestSequence = 0

// 记录列表始终跟随顶部导航选择的考试类型。
const activeExamType = computed<ActiveExamType>(() => auth.activeExamType)

// 记录页只承接没有练习册归属的进行中答卷，避免把固定练习册任务重复展示。
const activeTemporaryPractice = computed(() => {
  const practice = activePractice.value
  if (!practice || practice.practiceNotebookId || practice.examType !== activeExamType.value)
    return null
  return practice
})

// 列表与活动答卷使用同一考试类型快照，快速切换考试时只接受最后一次响应。
async function loadRecords(): Promise<void> {
  const sequence = ++requestSequence
  const requestedExamType = activeExamType.value
  loading.value = true
  loadError.value = ''
  try {
    const [history, notebookData] = await Promise.all([
      getTemporaryPracticeHistory(requestedExamType, page.value, pageSize.value),
      getPracticeNotebooks(requestedExamType),
    ])
    if (sequence !== requestSequence || requestedExamType !== activeExamType.value) return
    records.value = history.list
    page.value = history.pagination.page
    pageSize.value = history.pagination.pageSize
    total.value = history.pagination.total
    activePractice.value = notebookData.activePractice
  } catch (error: unknown) {
    if (sequence !== requestSequence) return
    records.value = []
    activePractice.value = null
    total.value = 0
    loadError.value = getApiErrorMessage(error, '练习记录加载失败，请稍后重试')
  } finally {
    if (sequence === requestSequence) loading.value = false
  }
}

// 页码变化后读取对应一页临时练习。
function handlePageChange(nextPage: number): void {
  page.value = nextPage
  void loadRecords()
}

// 每页数量变化后回到第一页，避免旧页码超过新的总页数。
function handlePageSizeChange(nextPageSize: number): void {
  pageSize.value = nextPageSize
  page.value = 1
  void loadRecords()
}

// 进行中临时练习从服务端记录恢复，并保留练习记录作为交卷后的返回来源。
function continuePractice(): void {
  if (!activeTemporaryPractice.value) return
  void router.push({
    path: '/practice',
    query: { examId: activeTemporaryPractice.value.examRecordId, from: 'practice-records' },
  })
}

// 跳转前实时校验答卷权益，会员到期时保留记录列表及当前分页作为弹窗背景。
async function openRecord(examRecordId: string): Promise<void> {
  if (analysisChecking.value) return
  analysisChecking.value = true
  pendingAnalysisId.value = examRecordId
  const openedPath = route.fullPath
  const openedExamType = activeExamType.value
  try {
    const access = await getExamReviewAccess(examRecordId)
    if (
      !recordsPageActive ||
      route.fullPath !== openedPath ||
      activeExamType.value !== openedExamType
    )
      return
    analysisExamType.value = access.examType
    if (!access.allowed) {
      analysisMembershipOpen.value = true
      return
    }
    pendingAnalysisId.value = null
    await router.push({
      name: 'exam-result-detail',
      params: { id: examRecordId },
      query: { from: 'practice-records', recordSource: 'question-bank' },
    })
  } catch {
    // 请求层展示真实错误，网络故障不能误提示会员到期，也不触发跳转。
  } finally {
    analysisChecking.value = false
  }
}

// 续费后重新校验原答卷，避免购买其他考试会员后误进入解析。
async function resumeAnalysis(): Promise<void> {
  if (pendingAnalysisId.value) await openRecord(pendingAnalysisId.value)
}

// 练习内容使用提交时快照中的最深考纲节点，不再降级展示缺失范围的旧记录。
function formatScopeTitle(record: TemporaryPracticeHistoryRecord): string {
  return syllabusDisplayLabel(record.snapshot.knowledgePoint.label)
}

// 路径只展示标题之前的层级，避免主标题和辅助路径重复。
function formatScopePath(record: TemporaryPracticeHistoryRecord): string {
  const parentLabels = record.snapshot.knowledgePoint.path.slice(0, -1).map((node) => syllabusDisplayLabel(node.label))
  return parentLabels.length ? `${record.examType} · ${parentLabels.join(' / ')}` : record.examType
}

// 难度枚举转换为学生端短标签，未知值保留原文便于兼容后续扩展。
function formatDifficulty(value: TemporaryPracticeHistoryRecord['snapshot']['difficulty']): string {
  const labels: Record<TemporaryPracticeHistoryRecord['snapshot']['difficulty'], string> = {
    easy: '简单',
    medium: '中等',
    hard: '困难',
  }
  return t(labels[value])
}

// 额度缩量时同时展示原计划题量和实际题量，题量相同时不重复提示。
function formatPlannedCount(record: TemporaryPracticeHistoryRecord): string {
  const planned = record.snapshot.plannedQuestionCount
  if (planned === record.totalQuestions) return ''
  return t('原计划{p0}题', { p0: planned })
}

// 正确率映射为三档掌握状态，颜色只作为文案之外的辅助提示。
function masteryLevel(accuracy: number): 'good' | 'focus' | 'review' {
  if (accuracy >= 80) return 'good'
  return accuracy >= 60 ? 'focus' : 'review'
}

// 掌握状态文案帮助学生快速判断下一步复习优先级。
function masteryLabel(accuracy: number): string {
  const labels = { good: '掌握良好', focus: '继续巩固', review: '建议复习' }
  return t(labels[masteryLevel(accuracy)])
}

// 时间使用本地化展示；无效或缺失值不伪造成当前时间。
function formatDateTime(value: string | null): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat(i18n.global.locale.value === 'en' ? 'en-GB' : 'zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

// 用时统一显示到分钟和秒，便于与逐题详情核对。
function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.round(seconds || 0))
  const minutes = Math.floor(safeSeconds / 60)
  const rest = safeSeconds % 60
  return t(minutes ? `${minutes}分${rest}秒` : `${rest}秒`)
}

// 返回同一工作区的试题库首页。
function handleBackToQuestionBank(): void {
  void router.push('/question-bank')
}

// 从空记录开始第一次练习时直接显示难度选择，不绕回 ESAT 图谱。
function openPractice(): void {
  void router.push({ path: '/question-bank', query: { mode: 'practice' } })
}

// 顶部考试类型切换后从第一页读取对应记录，避免混入上一考试的数据。
watch(activeExamType, () => {
  analysisMembershipOpen.value = false
  pendingAnalysisId.value = null
  if (!initialized || !auth.isLoggedIn) return
  page.value = 1
  records.value = []
  activePractice.value = null
  void loadRecords()
})

// 游客可查看记录页说明，个人答卷只在登录后读取。
onMounted(async () => {
  if (!auth.isLoggedIn) return
  try {
    await auth.ensureMemberContext()
  } catch {
    // 公共请求层展示上下文失败；页面仍按当前全局考试类型读取记录。
  }
  initialized = true
  await loadRecords()
})
</script>

<style scoped>
.practice-records {
  color: var(--color-ink);
}

.records-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.records-header h2 {
  margin: 0;
  font-size: 24px;
  font-weight: var(--weight-bold);
  line-height: 1.4;
}

.records-header p {
  max-width: 680px;
  margin: 6px 0 0;
  color: var(--color-ink-muted);
  font-size: var(--text-sm);
  line-height: 1.5;
}

.active-record {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 96px;
  margin-bottom: 18px;
  padding: 20px 24px;
  border: 1px solid var(--color-line);
  border-left: 4px solid var(--color-success);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.active-record > div {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 6px 10px;
}

.active-record__status {
  padding: 4px 9px;
  border-radius: var(--radius-pill);
  background: var(--color-success-bg);
  color: var(--color-success);
  font-size: var(--text-xs);
  font-weight: var(--weight-semi);
}

.active-record small {
  grid-column: 1 / -1;
  color: var(--color-ink-muted);
}

.records-state {
  min-height: 260px;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 12px;
  border-top: 1px solid var(--color-line);
  font-size: 14px;
  background: var(--color-surface);
  color: var(--color-ink-muted);
  text-align: center;
}

.records-state p {
  margin: 0;
}

.records-state--error {
  color: var(--color-danger);
}

.records-state--empty strong {
  color: var(--color-ink);
  font-size: 17px;
}
.records-state--empty svg {
  width: 36px;
  height: 36px;
  color: var(--color-learning-blue);
}

.records-list {
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.records-list__toolbar {
  display: flex;
  min-height: 72px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-line);
}

.records-list__toolbar > div {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.records-list__toolbar strong {
  color: var(--color-ink);
  font-size: var(--text-lg);
}

.records-list__toolbar > div span {
  color: var(--color-ink-muted);
  font-size: var(--text-sm);
}

.records-list__total {
  flex: 0 0 auto;
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink-soft);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
}

.records-list__header,
.record-row {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1.35fr) 80px 90px 86px minmax(145px, 1.1fr) 108px;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  text-align: center;
}

.records-list__header {
  min-height: 46px;
  border-bottom: 1px solid var(--color-line);
  background: var(--color-surface-alt);
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  letter-spacing: 0.03em;
}

.record-row {
  min-height: 112px;
  border-bottom: 1px solid var(--color-line-soft);
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  transition: background var(--duration-base) ease;
}

.record-row:last-of-type {
  border-bottom: 0;
}

.record-row:hover {
  background: var(--color-surface-alt);
}

.record-row__scope,
.record-row__settings,
.record-row__accuracy {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.record-row__scope strong,
.record-row__score {
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
}

.record-row__scope strong {
  font-size: var(--text-base);
  line-height: var(--leading-snug);
}

.record-row__scope {
  align-items: center;
  text-align: center;
}

.record-row__scope strong,
.record-row__scope small {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.record-row__scope small,
.record-row__settings small {
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
}

.record-row__settings {
  flex-flow: row wrap;
  justify-content: center;
  align-items: center;
  gap: 6px;
}

.record-row__settings small {
  flex-basis: 100%;
}

.record-tag {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 2px 8px;
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-pill);
  background: var(--color-info-bg);
  color: var(--color-ink-soft);
  font-size: var(--text-xs);
  white-space: nowrap;
}

.record-row__score {
  font-size: var(--text-base);
  font-weight: var(--weight-semi);
}

.record-row__accuracy strong {
  font-size: var(--text-base);
  font-variant-numeric: tabular-nums;
}

.record-row__accuracy small {
  font-size: var(--text-xs);
  white-space: nowrap;
}

.record-row__accuracy[data-level='good'] {
  color: var(--color-success);
}

.record-row__accuracy[data-level='focus'] {
  color: var(--color-warning);
}

.record-row__accuracy[data-level='review'] {
  color: var(--color-danger);
}

.record-row__submitted {
  color: var(--color-ink-soft);
  line-height: var(--leading-relaxed);
  font-variant-numeric: tabular-nums;
}

.record-row__duration {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.records-list :deep(.app-pagination) {
  min-height: 68px;
  align-items: center;
  padding: 14px 24px;
  border-top: 1px solid var(--color-line);
  background: var(--color-surface-alt);
}

@media (max-width: 900px) {
  .records-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 24px;
  }

  .active-record {
    align-items: stretch;
    flex-direction: column;
    gap: 16px;
  }

  .records-list {
    overflow: visible;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  .records-list__toolbar {
    min-height: 0;
    align-items: flex-start;
    padding: 18px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: var(--shadow-sm);
  }

  .records-list__toolbar > div {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
  }

  .records-list__header {
    display: none;
  }

  .record-row {
    min-width: 0;
    min-height: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 12px;
    padding: 18px;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: var(--shadow-sm);
  }

  .record-row:last-of-type {
    border-bottom: 1px solid var(--color-line);
  }

  .record-row__scope,
  .record-row__settings,
  .record-row__detail {
    grid-column: 1 / -1;
  }

  .record-row__scope {
    gap: 7px;
    padding-bottom: 4px;
  }
  .record-row__scope strong,
  .record-row__scope small {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .record-row__settings {
    padding-bottom: 4px;
  }

  .record-row__score,
  .record-row__accuracy,
  .record-row__duration,
  .record-row__submitted {
    display: flex;
    min-width: 0;
    min-height: 66px;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 4px;
    padding: 10px 12px;
    border-radius: var(--radius-md);
    background: var(--color-surface-alt);
  }

  .record-row__score::before,
  .record-row__accuracy::before,
  .record-row__duration::before,
  .record-row__submitted::before {
    color: var(--color-ink-muted);
    content: attr(data-label);
    font-size: 10px;
    font-weight: var(--weight-medium);
  }

  .record-row__submitted {
    overflow-wrap: anywhere;
  }

  .records-list :deep(.app-pagination) {
    min-height: 0;
    justify-content: flex-start;
    margin-top: 12px;
    padding: 14px;
    overflow-x: auto;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: var(--shadow-sm);
  }
}

@media (max-width: 560px) {
  .records-list__total {
    padding: 4px 8px;
  }

  .record-row {
    padding: 16px;
  }
}
</style>
