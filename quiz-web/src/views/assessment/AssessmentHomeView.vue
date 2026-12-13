<!-- 诊断测试首页：按试卷交付方式进入连续作答或分段诊断流程。 -->
<template>
  <MobileAssessment
    v-if="isMobile"
    :exam="activeExamType"
    :target-year="targetYear"
    :locked="isYearLocked"
    :status="yearStatusLabel"
    :has-daily-card="hasPendingDailyCard"
    @update:exam="auth.setActiveExamType"
    @history="openYearHistory"
    @select="handleYearSelection"
    @upgrade="handleUpgradeForYear"
    @purchase="handlePurchaseForYear"
    :years="assessmentYears"
    :loading="yearLoading"
    :error="yearError"
    @retry="loadAssessmentYears"
  />
  <div
    v-if="!isMobile || auth.isLoggedIn"
    :class="!isMobile && {
      'assessment-page assessment-page--year-overview': true,
      'assessment-page--esat': activeExamType === 'ESAT',
      'assessment-page--tmua': activeExamType === 'TMUA',
    }"
  >
    <NavBar v-if="!isMobile" />
    <main v-if="!isMobile && !auth.isLoggedIn">
      <GuestDiagnosticIntro
        :years="assessmentYears"
        :loading="yearLoading"
        :error="yearError"
        :target-year="targetYear"
        @retry="loadAssessmentYears"
        @select="handleYearSelection($event.year)"
      />
    </main>
    <main v-else-if="!isMobile" class="assessment-shell">
      <img :src="headerWaveUrl" class="assessment-background-wave" alt="" aria-hidden="true" />
      <header class="page-header">
        <div class="page-header__lead">
          <h1>{{ t('诊断测试') }}</h1>
          <p class="assessment-mobile-copy">{{ t(assessmentSubtitle) }}</p>
          <p class="assessment-desktop-copy">{{ t(yearOverviewDescription) }}</p>
        </div>
      </header>

      <section class="assessment-year-overview" aria-labelledby="assessment-year-title">
        <div class="assessment-year-overview__heading">
          <div>
            <span class="assessment-mobile-copy">{{ t(activeExamType) }} Collections</span>
            <h2 id="assessment-year-title">
              <span class="assessment-mobile-copy">{{
                t('按年份选择 {p0} 诊断试卷', { p0: t(activeExamType) })
              }}</span
              ><span class="assessment-desktop-copy">{{ t('选择年份') }}</span>
            </h2>
          </div>
          <p>{{ t(yearOverviewDescription) }}</p>
        </div>

        <div v-if="yearLoading" class="empty-state">
          {{ t('正在加载 {p0} 试卷年份...', { p0: t(activeExamType) }) }}
        </div>
        <div v-else-if="yearError" class="assessment-year-state assessment-year-state--error">
          <span>{{ translateDiagnosticError(yearError) }}</span>
          <button type="button" class="button_cancel" @click="loadAssessmentYears">
            {{ t('重新加载') }}
          </button>
        </div>
        <div v-else-if="!assessmentYears.length" class="empty-state">
          {{
            t('暂无已上线的 {p0} 诊断试卷年份，请先在后台发布诊断卷。', { p0: t(activeExamType) })
          }}
        </div>
        <div v-else ref="yearGridRef" class="assessment-year-grid">
          <div v-for="item in assessmentYears" :key="item.year" class="assessment-year-card-stack">
            <article
              class="assessment-year-card"
              :class="{
                'assessment-year-card--locked': isYearLocked(item),
                'assessment-year-card--target': targetYear === item.year,
              }"
              :data-year="item.year"
            >
              <div
                v-if="isYearLocked(item)"
                class="paper-card__lock-overlay assessment-year-card__lock-overlay"
                :aria-label="t(`${activeExamType} ${item.year} 年会员专享诊断卷`)"
                @click.stop
              >
                <div class="paper-card__lock-marker">
                  <el-icon><Lock /></el-icon>
                  <span>{{ t('会员专享') }}</span>
                </div>
                <div class="paper-card__lock-actions">
                  <button
                    v-if="item.completedAttemptCount > 0"
                    class="paper-card__locked-history-button"
                    type="button"
                    @click.stop="openYearHistory(item)"
                  >
                    {{ t('历史记录（{p0}）', { p0: t(item.completedAttemptCount) }) }}
                  </button>
                  <div class="paper-card__unlock-options">
                    <button
                      v-if="hasPendingDailyCard"
                      class="paper-card__unlock-button"
                      type="button"
                      @click.stop="handleUpgradeForYear(item.year)"
                    >
                      {{ t('使用免费日卡') }}
                    </button>
                    <button
                      class="paper-card__unlock-button"
                      :class="{
                        'paper-card__unlock-button--secondary': hasPendingDailyCard,
                      }"
                      type="button"
                      @click.stop="handlePurchaseForYear(item.year)"
                    >
                      {{ t('开通会员') }}
                    </button>
                  </div>
                </div>
              </div>
              <button
                class="assessment-year-card__primary"
                type="button"
                :aria-label="t(`选择 ${activeExamType} ${item.year} 年诊断测试`)"
                :disabled="openingYear !== null"
                @click="handleYearSelection(item.year)"
              >
                <span class="assessment-year-card__visual" aria-hidden="true">
                  <span class="assessment-year-card__topline">
                    <i>AceMock</i>
                  </span>
                  <span class="assessment-year-card__cover-copy">
                    <strong>{{ t(activeExamType) }} {{ t(item.year) }}</strong>
                    <small>Equivalent assessment</small>
                  </span>
                </span>
                <span class="assessment-year-card__body">
                  <span class="assessment-year-card__info">
                    <strong>{{
                      t('{p0} {p1} 年诊断卷', { p0: t(activeExamType), p1: t(item.year) })
                    }}</strong>
                    <span class="assessment-year-card__summary">
                      <b>{{ t(yearCardConfigurationLabel) }}</b>
                      <em v-if="auth.isLoggedIn" :data-state="yearStatusTone(item)">
                        {{ t(yearStatusLabel(item)) }}
                      </em>
                    </span>
                  </span>
                  <span class="assessment-year-card__action" aria-hidden="true">
                    <el-icon><Right /></el-icon>
                  </span>
                </span>
              </button>
              <button
                v-if="item.completedAttemptCount > 0 && !isYearLocked(item)"
                class="assessment-year-card__history"
                type="button"
                @click="openYearHistory(item)"
              >
                <span>{{ t('历史记录（{p0}）', { p0: t(item.completedAttemptCount) }) }}</span>
              </button>
            </article>
          </div>
        </div>
      </section>
    </main>

    <AppDialog
      v-model="resumeDialogVisible"
      :title="t('继续诊断测试')"
      :confirm-text="t('确认继续')"
      :cancel-text="t('取消')"
      @confirm="confirmResumeDiagnostic"
      @cancel="clearPendingResumePaper"
    >
      <p>{{ t('您还有未做完的诊断测试，是否继续完成？') }}</p>
    </AppDialog>

    <AppDialog
      v-model="tmuaPaperDialogVisible"
      :title="t('本次诊断')"
      width="560px"
      class="diagnostic-confirm-dialog"
      modal-class="diagnostic-confirm-overlay"
      :show-header-divider="false"
      @cancel="clearTmuaPaperSelection"
    >
      <div class="diagnostic-confirm-summary">
        <h3>{{ t(selectedTmuaPaper?.title || `TMUA ${tmuaSelectionYear} 年诊断卷`) }}</h3>
        <p class="diagnostic-confirm-description">{{ t('本次诊断包含两个必做 Paper。') }}</p>
        <p class="diagnostic-confirm-subjects">Paper 1 · Paper 2</p>
        <div v-if="selectedTmuaPaper" class="diagnostic-confirm-metrics">
          <span
            ><Document aria-hidden="true" />{{
              t('{p0} 题', { p0: t(selectedTmuaPaper.totalQuestions) })
            }}</span
          >
          <span
            ><Clock aria-hidden="true" />{{
              t('{p0} 分钟', { p0: t(selectedTmuaPaper.duration) })
            }}</span
          >
        </div>
      </div>
      <template #footer="{ cancel }">
        <div class="diagnostic-confirm-footer">
          <div class="diagnostic-confirm-buttons">
            <AppButton type="secondary" @click="cancel">{{ t('取消') }}</AppButton>
            <AppButton :icon="Right" icon-position="right" @click="startSelectedTmuaPaper">{{
              t('确认开始')
            }}</AppButton>
          </div>
          <p>{{ t('确认后进入限时作答。') }}</p>
        </div>
      </template>
    </AppDialog>

    <AppDialog
      v-model="subjectDialogVisible"
      width="560px"
      class="diagnostic-confirm-dialog"
      modal-class="diagnostic-confirm-overlay"
      :show-header-divider="false"
      :loading="Boolean(startingPaperId)"
      :title="t('本次诊断')"
      destroy-on-close
    >
      <div class="diagnostic-confirm-summary">
        <h3>{{ t(selectedPaperPreview?.title || `ESAT ${subjectSelectionYear} 年诊断卷`) }}</h3>
        <p class="diagnostic-confirm-description">{{ t('已按备考目标匹配。') }}</p>
        <p class="diagnostic-confirm-subjects">
          {{ t(selectedEsatSubjectOptions.map((subject) => subject.label).join(' · ')) }}
        </p>
        <AppButton
          type="text"
          class="diagnostic-confirm-settings"
          :icon="Right"
          icon-position="right"
          @click="goToSubjectSettings"
          >{{ t('修改备考目标') }}</AppButton
        >
      </div>

      <div
        v-if="subjectPapersLoading"
        class="esat-subject-dialog__state esat-subject-dialog__state--compact"
      >
        {{ t('正在匹配该年份的目标科目试卷...') }}
      </div>
      <div
        v-else-if="subjectPapersError"
        class="esat-subject-dialog__state esat-subject-dialog__state--compact esat-subject-dialog__state--error"
      >
        <p>{{ translateDiagnosticError(subjectPapersError) }}</p>
        <AppButton type="secondary" size="small" @click="loadSubjectSelectionPapers">{{
          t('重新加载')
        }}</AppButton>
      </div>

      <div v-if="!subjectPapersLoading && selectedPaperPreview" class="diagnostic-confirm-metrics">
        <span
          ><Document aria-hidden="true" />{{
            t('{p0} 题', { p0: t(selectedPaperPreview.totalQuestions) })
          }}</span
        >
        <span
          ><Clock aria-hidden="true" />{{
            t('{p0} 分钟', { p0: t(selectedPaperPreview.duration) })
          }}</span
        >
        <span v-if="isPaperLocked(selectedPaperPreview)" class="diagnostic-confirm-membership"
          ><Lock aria-hidden="true" />{{ t('会员专享') }}</span
        >
      </div>
      <p
        v-else-if="!subjectPapersLoading && !subjectPapersError"
        class="esat-subject-dialog__unmatched"
      >
        {{ t('该年份尚未准备完整的备考目标科目组合，暂时无法开始。') }}
      </p>

      <template #footer="{ cancel }">
        <div class="diagnostic-confirm-footer">
          <div class="diagnostic-confirm-buttons">
            <AppButton type="secondary" :disabled="Boolean(startingPaperId)" @click="cancel">{{
              t('取消')
            }}</AppButton>
            <AppButton
              v-if="
                selectedPaperPreview && isPaperLocked(selectedPaperPreview) && hasPendingDailyCard
              "
              type="secondary"
              :disabled="Boolean(startingPaperId)"
              @click="handlePurchaseForSelectedEsatPaper"
              >{{ t('开通会员') }}</AppButton
            >
            <AppButton
              :loading="Boolean(startingPaperId)"
              :disabled="
                subjectPapersLoading || Boolean(subjectPapersError) || !selectedPaperPreview
              "
              :icon="Right"
              icon-position="right"
              @click="startSelectedEsatPaper"
            >
              {{
                t(
                  startingPaperId
                    ? '正在检查...'
                    : selectedPaperPreview && isPaperLocked(selectedPaperPreview)
                      ? lockedMembershipActionLabel
                      : '确认开始',
                )
              }}
            </AppButton>
          </div>
          <p>{{ t('确认后进入限时作答。') }}</p>
        </div>
      </template>
    </AppDialog>

    <AppDialog
      v-model="subjectSetupDialogVisible"
      :title="t('设置 ESAT 备考科目')"
      :confirm-text="t('前往设置')"
      :cancel-text="t('暂不设置')"
      @confirm="goToSubjectSettings"
    >
      <p>
        {{ t('诊断测试会根据个人中心保存的三科备考目标自动匹配试卷。请先完成 ESAT 科目设置。') }}
      </p>
    </AppDialog>

    <AppDialog
      v-model="historyDialogVisible"
      width="860px"
      style="max-height: calc(100dvh - 82px)"
      :show-footer="false"
      :title="t(historyDialogTitle)"
      destroy-on-close
    >
      <div v-if="historyLoading && !historyRecords.length" class="diagnostic-history__state">
        {{ t('正在加载历次记录...') }}
      </div>
      <div
        v-else-if="historyError && !historyRecords.length"
        class="diagnostic-history__state diagnostic-history__state--error"
      >
        <p>{{ translateDiagnosticError(historyError) }}</p>
        <AppButton type="secondary" size="small" @click="loadYearHistory">{{
          t('重新加载')
        }}</AppButton>
      </div>
      <div v-else-if="!historyRecords.length" class="diagnostic-history__state">
        {{ t('暂无已完成的诊断记录') }}
      </div>
      <div v-else class="diagnostic-history">
        <div class="diagnostic-history__summary">
          <span>{{ t('共 {p0} 次诊断', { p0: historyTotal }) }}</span>
          <span>{{ t('按交卷时间倒序') }}</span>
        </div>
        <article
          v-for="record in historyRecords"
          :key="record.examRecordId"
          class="diagnostic-history__item"
        >
          <div class="diagnostic-history__heading">
            <div class="diagnostic-history__identity">
              <span class="diagnostic-history__attempt">{{
                t('第 {p0} 次', { p0: t(record.attemptNumber) })
              }}</span>
              <h3>{{ t(historyRecordTitle(record)) }}</h3>
            </div>
            <span
              class="diagnostic-history__status"
              :class="`diagnostic-history__status--${historyReportTone(record)}`"
            >
              {{ t(historyReportLabel(record)) }}
            </span>
          </div>
          <div class="diagnostic-history__body">
            <dl class="diagnostic-history__score">
              <dt>{{ t('答对题数') }}</dt>
              <dd>
                <strong>{{ t(record.correctCount) }}</strong
                ><span>/ {{ t(record.totalQuestions) }}</span>
              </dd>
            </dl>
            <dl class="diagnostic-history__metrics">
              <div>
                <dt>{{ t('交卷时间') }}</dt>
                <dd>{{ t(formatDateTime(record.submittedAt)) }}</dd>
              </div>
              <div>
                <dt>{{ t('作答用时') }}</dt>
                <dd>{{ t(formatDuration(record.durationSeconds)) }}</dd>
              </div>
              <div>
                <dt>{{ t('报告时间') }}</dt>
                <dd>{{ t(formatReportTime(record)) }}</dd>
              </div>
            </dl>
            <div class="diagnostic-history__actions">
              <AppButton
                size="small"
                class="diagnostic-history__action"
                :type="record.hasReport ? 'primary' : 'secondary'"
                @click="handleHistoryAction(record)"
              >
                {{ t(historyActionLabel(record)) }}
              </AppButton>
              <AppButton
                size="small"
                type="secondary"
                class="diagnostic-history__action"
                :disabled="
                  record.isExpired ||
                  record.correctCount >= record.totalQuestions ||
                  wrongReviewChecking
                "
                @click="openHistoryWrongQuestions(record)"
              >
                {{ t(record.correctCount >= record.totalQuestions ? '暂无错题' : '查看错题') }}
              </AppButton>
            </div>
          </div>
          <p v-if="record.isExpired" class="diagnostic-history__notice">
            {{ t('当前试卷已失效，请查看最新版试卷') }}
          </p>
        </article>
        <div
          ref="historyLoadTrigger"
          class="diagnostic-history__load-more"
          role="status"
          aria-live="polite"
        >
          <template v-if="historyLoading">{{ t('正在加载更多记录...') }}</template>
          <template v-else-if="historyError">
            <span>{{ translateDiagnosticError(historyError) }}</span>
            <AppButton type="text" size="small" @click="loadYearHistory">{{
              t('重新加载')
            }}</AppButton>
          </template>
          <template v-else-if="historyHasMore">{{ t('向下滚动查看更多') }}</template>
          <template v-else>{{ t('已显示全部 {p0} 次诊断', { p0: t(historyTotal) }) }}</template>
        </div>
      </div>
    </AppDialog>

    <AnalysisMembershipDialog
      v-model="wrongReviewMembershipOpen"
      :exam-type="wrongReviewExamType"
      @renewed="resumeWrongReview"
    />

    <DailyCardAccessDialog
      v-model="membershipAccessVisible"
      :exam-type="paymentExamType"
      direct-upgrade-when-no-card
      :upgrade-message="t('当前诊断卷需要会员权益，开通会员后即可开始完整诊断。')"
      @activated="handleDailyCardActivated"
      @upgrade="handleMembershipUpgrade"
      @cancel="clearPendingMembershipAction"
    />

    <PaymentModal
      :model-value="paymentVisible"
      :default-exam-type="paymentExamType"
      @update:model-value="handlePaymentVisibilityChange"
      @paid="handlePaymentSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { t, translateDiagnosticError } from '@/locales'

// 诊断测试中心：按年份进入 ESAT 目标科目确认或 TMUA 双 Paper 诊断流程。
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Lock, Right, Document, Clock } from '@element-plus/icons-vue'
import NavBar from '@/components/NavBar.vue'
import GuestDiagnosticIntro from './GuestDiagnosticIntro.vue'
import { useMobileViewport } from '@/composables/useMobileViewport'
import headerWaveUrl from '@/assets/home/hero-learning-wave.webp'
import AppDialog from '@/components/AppDialog.vue'
import AppButton from '@/components/AppButton.vue'
import AnalysisMembershipDialog from '@/components/AnalysisMembershipDialog.vue'
import { getExamReviewAccess } from '@/api/exam'
import DailyCardAccessDialog from '@/components/DailyCardAccessDialog.vue'
import PaymentModal from '@/components/PaymentModal.vue'
import { getMember } from '@/api/member'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'
import { getExamUnavailableMessage, isExamTypeAvailable } from '@/constants/examTypes'
import { PAPER_ACCESS_TIER } from '@/constants/paperTypes'
import {
  getAssessmentYearsData,
  getAssessmentPapersData,
  getAssessmentYearHistory,
  type AssessmentPaperHistoryItem,
  type AssessmentPaperItem,
  type AssessmentYearSummary,
  type PaperModuleOutline,
} from '@/api/papers'
import { getApiErrorMessage } from '@/utils/request'
import { createLoginRequiredRouteLocation } from '@/utils/authRedirect'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const isMobile = useMobileViewport()
const MobileAssessment = defineAsyncComponent(() => import('@/mobile/views/assessment/MobileAssessment.vue'))
const startingPaperId = ref('')
const assessmentYears = ref<AssessmentYearSummary[]>([])
const yearGridRef = ref<HTMLElement | null>(null)
// 从学习平台进入时仅定位年份入口，不绕过会员校验或自动开始答题。
const targetYear = computed(() => {
  const year = typeof route.query.year === 'string' ? route.query.year : ''
  return /^\d{4}$/.test(year) ? Number(year) : null
})
const yearLoading = ref(false)
const yearError = ref('')
const openingYear = ref<number | null>(null)
const resumeDialogVisible = ref(false)
const pendingResumePaper = ref<AssessmentPaperItem | null>(null)
const tmuaPaperDialogVisible = ref(false)
const tmuaSelectionYear = ref<number | null>(null)
const selectedTmuaPaper = ref<AssessmentPaperItem | null>(null)
const subjectDialogVisible = ref(false)
const subjectSetupDialogVisible = ref(false)
const subjectSelectionYear = ref<number | null>(null)
const subjectSelectionPapers = ref<AssessmentPaperItem[]>([])
const subjectPapersLoading = ref(false)
const subjectPapersError = ref('')
const historyDialogVisible = ref(false)
const wrongReviewMembershipOpen = ref(false)
const wrongReviewChecking = ref(false)
const wrongReviewExamType = ref<string>(auth.activeExamType)
const pendingWrongReview = ref<AssessmentPaperHistoryItem | null>(null)
let pageActive = true
const historyLoading = ref(false)
const historyError = ref('')
const historyYear = ref<number | null>(null)
const historyRecords = ref<AssessmentPaperHistoryItem[]>([])
const historyPage = ref(0)
const historyPageSize = 20
const historyTotal = ref(0)
const historyHasMore = ref(true)
const historyLoadTrigger = ref<HTMLElement | null>(null)
let historyLoadSequence = 0
let historyObserver: IntersectionObserver | null = null
const membershipAccessVisible = ref(false)
const paymentVisible = ref(false)
const paymentExamType = ref<ActiveExamType>(auth.activeExamType)
const pendingMembershipAction = ref<PendingMembershipAction | null>(null)
let assessmentInitialized = false
let assessmentLoadSequence = 0
let subjectPapersLoadSequence = 0

type EsatSubjectCode = 'maths1' | 'maths2' | 'physics' | 'chemistry' | 'biology'

type PendingMembershipAction =
  | { kind: 'select-year'; year: number }
  | { kind: 'start-tmua'; paperId: string }
  | { kind: 'start-esat'; paperId: string }
  | { kind: 'retest'; paper: AssessmentPaperItem }

interface EsatSubjectOption {
  code: EsatSubjectCode
  label: string
  englishLabel: string
  required: boolean
}

const esatSubjectOptions: EsatSubjectOption[] = [
  { code: 'maths1', label: '数学 1', englishLabel: 'Mathematics 1', required: true },
  { code: 'maths2', label: '数学 2', englishLabel: 'Mathematics 2', required: false },
  { code: 'physics', label: '物理', englishLabel: 'Physics', required: false },
  { code: 'chemistry', label: '化学', englishLabel: 'Chemistry', required: false },
  { code: 'biology', label: '生物', englishLabel: 'Biology', required: false },
]
const selectedEsatSubjects = ref<EsatSubjectCode[]>([])

const esatPreferenceSubjectCodes: Record<string, EsatSubjectCode> = {
  数学1: 'maths1',
  数学2: 'maths2',
  物理: 'physics',
  化学: 'chemistry',
  生物: 'biology',
}

// 移动端仅开放诊断卷浏览，正式答题需要回到电脑端完成。
function requireDesktopForDiagnosticAction(): boolean {
  const isMobileViewport =
    window.matchMedia('(max-width: 760px)').matches || window.screen.width <= 760
  if (!isMobileViewport) return false
  ElMessage.info(t('诊断测试需使用电脑端答题，请在电脑端打开后开始考试。'))
  return true
}

// 游客选卷后登录，返回时定位原考试和年份，避免切换到账号默认的另一项考试。
function requireLoginForDiagnosticAction(year?: number): boolean {
  if (auth.isLoggedIn) return false
  const redirect = router.resolve({
    path: '/assessment',
    query: { examType: activeExamType.value, year },
  }).fullPath
  void router.push(createLoginRequiredRouteLocation(redirect))
  return true
}

// 缓存显示为会员时在关键开始动作前向服务端复核，承接24小时日卡自然到期的长会话。
async function refreshCachedMembership(examType?: string): Promise<boolean> {
  const targetExamType = examType || activeExamType.value
  if (auth.isAdmin || !auth.memberContext?.quotas?.[targetExamType]?.practiceAccess) return true
  try {
    auth.setMemberContext(await getMember())
    return true
  } catch {
    return false
  }
}

// 年份列表跟随当前浏览的考试，游客切换不写入账号偏好。
const activeExamType = computed<ActiveExamType>(() => auth.activeExamType)

// 待启用日卡决定锁定态是否需要同时展示免费与付费两种解锁入口。
const hasPendingDailyCard = computed(() => Boolean(auth.memberContext?.pendingDailyCards.length))

// 目标科目确认弹窗的主按钮优先突出免费日卡，同时由相邻按钮保留付费会员选择。
const lockedMembershipActionLabel = computed(() =>
  hasPendingDailyCard.value ? '使用免费日卡' : '开通会员',
)

// 个人中心保存的 ESAT 三科是诊断与模考共用的唯一科目来源。
const preferredEsatSubjects = computed<EsatSubjectCode[]>(() => {
  const codes = (auth.memberContext?.studyPreferences.esatSubjects || [])
    .map((subject) => esatPreferenceSubjectCodes[subject])
    .filter((code): code is EsatSubjectCode => Boolean(code))
  return codes.length === 3 && new Set(codes).size === 3 && codes.includes('maths1') ? codes : []
})

// 确认弹窗只展示备考目标中的三科，并沿用年度题库定义的固定展示顺序。
const selectedEsatSubjectOptions = computed(() =>
  esatSubjectOptions.filter((subject) => selectedEsatSubjects.value.includes(subject.code)),
)

// 年份页说明分别对应 ESAT 目标科目匹配和 TMUA 双 Paper 确认两种流程。
const yearOverviewDescription = computed(() =>
  activeExamType.value === 'ESAT'
    ? '选择年份后，系统按备考目标自动匹配三个科目的诊断卷。'
    : '选择年份后确认 Paper 1 与 Paper 2，即可开始完整 TMUA 诊断。',
)

// 年份卡片区分 ESAT 的选科组合与 TMUA 的双卷必考规则。
const yearCardConfigurationLabel = computed(() =>
  activeExamType.value === 'ESAT' ? '必选数学 1 + 任选两科' : 'Paper 1 + Paper 2 均必考',
)

// 年度题库覆盖目标三科后，摘要只统计本次考试需要的模块。
const selectedPaperPreview = computed(() => {
  if (selectedEsatSubjects.value.length !== 3) return null
  const paper = subjectSelectionPapers.value.find(
    (item) =>
      item.assemblyType === 'annual_subjects' &&
      isPaperPublished(item) &&
      selectedEsatSubjects.value.every((code) =>
        item.modules.some((module) => module.code === code && module.questionCount > 0),
      ),
  )
  if (!paper) return null
  const modules = paper.modules.filter((module) =>
    selectedEsatSubjects.value.includes(module.code as EsatSubjectCode),
  )
  return {
    ...paper,
    modules,
    totalQuestions: modules.reduce((sum, module) => sum + module.questionCount, 0),
    duration: modules.reduce((sum, module) => sum + module.durationSeconds, 0) / 60,
  }
})

// 同一历史弹窗同时承载单卷和年份聚合两种上下文。
const historyDialogTitle = computed(() => {
  if (historyYear.value) {
    return `${activeExamType.value} ${historyYear.value} 年 · 历史诊断记录`
  }
  return '历次诊断记录'
})

// 页面说明随全局考试类型切换，避免同时描述两套不同的模块结构。
const assessmentSubtitle = computed(() =>
  activeExamType.value === 'ESAT'
    ? '选择 ESAT 历年真题诊断卷，按科目模块完成在线测试。'
    : '选择 TMUA 历年真题诊断卷，按 Paper 1/2 完成在线测试。',
)

// 年份状态色只承载进行中、完成和默认三类稳定语义。
function yearStatusTone(item: AssessmentYearSummary): 'progress' | 'completed' | 'idle' {
  if (item.inProgressPaperCount > 0) return 'progress'
  if (item.completedPaperCount > 0) return 'completed'
  return 'idle'
}

// 年份卡片只展示当前诊断状态，历史次数仅保留在独立历史入口。
function yearStatusLabel(item: AssessmentYearSummary): string {
  if (item.inProgressPaperCount > 0) return '进行中'
  if (item.completedPaperCount > 0) return '已完成'
  return '未完成'
}

// 全部可用卷均为会员卷时锁定年份入口；进行中的测试继续沿用创建时取得的权限。
function isYearLocked(item: AssessmentYearSummary): boolean {
  if (item.inProgressPaperCount > 0 || auth.isAdmin) return false
  if (item.memberPaperCount === 0 || item.freePaperCount > 0) return false
  return !auth.memberContext?.quotas?.[activeExamType.value]?.practiceAccess
}

// 模块代码优先，并兼容旧数据中的英文科目名。
function normalizeEsatSubject(module: PaperModuleOutline): EsatSubjectCode | null {
  const identity = [module.code, module.subjectCode, module.subject]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
  if (identity.includes('maths1') || identity.includes('mathematics1')) return 'maths1'
  if (identity.includes('maths2') || identity.includes('mathematics2')) return 'maths2'
  if (identity.includes('physics')) return 'physics'
  if (identity.includes('chemistry')) return 'chemistry'
  if (identity.includes('biology')) return 'biology'
  return null
}

// TMUA 模块身份兼容代码、科目代码和旧版展示名称，用于关联 Paper 题量。
function normalizeTmuaModule(module: PaperModuleOutline): 'paper1' | 'paper2' | null {
  const identity = [module.code, module.subjectCode, module.subject]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
  if (identity.includes('paper1')) return 'paper1'
  if (identity.includes('paper2')) return 'paper2'
  return null
}

// TMUA 新考试只使用同时包含 Paper 1 与 Paper 2 的年度题库。
function isTmuaCompositePaper(paper: AssessmentPaperItem): boolean {
  const moduleKeys = new Set((paper.modules || []).map(normalizeTmuaModule))
  return (
    paper.assemblyType === 'annual_subjects' && moduleKeys.has('paper1') && moduleKeys.has('paper2')
  )
}

// 年份首层只请求当前考试的数据库聚合摘要，避免下载全部试卷再由浏览器分组。
async function loadAssessmentYears(): Promise<void> {
  const requestSequence = ++assessmentLoadSequence
  const requestedExamType = activeExamType.value
  yearLoading.value = true
  yearError.value = ''
  assessmentYears.value = []
  try {
    const data = await getAssessmentYearsData(requestedExamType)
    if (requestSequence !== assessmentLoadSequence || activeExamType.value !== requestedExamType)
      return
    assessmentYears.value = data.list || []
  } catch (error: unknown) {
    if (requestSequence !== assessmentLoadSequence) return
    yearError.value = getApiErrorMessage(
      error,
      `${requestedExamType} 试卷年份加载失败，请稍后重试。`,
    )
  } finally {
    if (requestSequence === assessmentLoadSequence) yearLoading.value = false
  }
}

// 页面进入或全局考试类型变化时刷新年份摘要，不再加载旧版平铺试卷和趋势数据。
async function refreshAssessmentData(): Promise<void> {
  await loadAssessmentYears()
}

// 年份弹窗读取年度模块及当前用户旧进行中记录，分别承接目标匹配和继续作答。
async function loadSubjectSelectionPapers(): Promise<boolean> {
  const requestedYear = subjectSelectionYear.value
  const requestedExamType = activeExamType.value
  if (!requestedYear) return false
  const requestSequence = ++subjectPapersLoadSequence
  subjectPapersLoading.value = true
  subjectPapersError.value = ''
  subjectSelectionPapers.value = []
  try {
    const data = await getAssessmentPapersData(requestedExamType, requestedYear)
    if (
      requestSequence !== subjectPapersLoadSequence ||
      requestedYear !== subjectSelectionYear.value ||
      requestedExamType !== activeExamType.value
    ) {
      return false
    }
    subjectSelectionPapers.value = data.list || []
    return true
  } catch (error: unknown) {
    if (requestSequence !== subjectPapersLoadSequence) return false
    subjectPapersError.value = getApiErrorMessage(error, '该年份诊断卷加载失败，请稍后重试。')
    return false
  } finally {
    if (requestSequence === subjectPapersLoadSequence) subjectPapersLoading.value = false
  }
}

// 若任一年份存在未完成测试，优先定位该 attempt 并询问是否继续，不打开目标确认弹窗。
async function handleYearSelection(year: number): Promise<void> {
  if (requireDesktopForDiagnosticAction()) return
  if (requireLoginForDiagnosticAction(year)) return
  if (openingYear.value !== null) return
  const inProgressYear = assessmentYears.value.find((item) => item.inProgressPaperCount > 0)
  if (inProgressYear) {
    openingYear.value = year
    subjectSelectionYear.value = inProgressYear.year
    selectedEsatSubjects.value = []
    subjectSelectionPapers.value = []
    subjectPapersError.value = ''
    try {
      const loaded = await loadSubjectSelectionPapers()
      if (!loaded) {
        ElMessage.error(
          translateDiagnosticError(
            subjectPapersError.value || '未完成诊断测试加载失败，请稍后重试。',
          ),
        )
        return
      }
      const inProgressPaper = subjectSelectionPapers.value.find(
        (paper) => paper.testStatus === 'in_progress',
      )
      if (inProgressPaper) {
        pendingResumePaper.value = inProgressPaper
        resumeDialogVisible.value = true
        return
      }
      await loadAssessmentYears()
    } finally {
      openingYear.value = null
    }
  }

  const selectedYear = assessmentYears.value.find((item) => item.year === year)
  if (selectedYear && !(await refreshCachedMembership(activeExamType.value))) return
  if (selectedYear && isYearLocked(selectedYear)) {
    openMembershipAccess(activeExamType.value, { kind: 'select-year', year })
    return
  }

  subjectSelectionYear.value = year
  selectedEsatSubjects.value = []
  subjectSelectionPapers.value = []
  subjectPapersError.value = ''
  if (activeExamType.value === 'ESAT') {
    if (preferredEsatSubjects.value.length !== 3) {
      subjectSetupDialogVisible.value = true
      return
    }
    selectedEsatSubjects.value = [...preferredEsatSubjects.value]
    subjectDialogVisible.value = true
    void loadSubjectSelectionPapers()
    return
  }

  openingYear.value = year
  try {
    const loaded = await loadSubjectSelectionPapers()
    if (!loaded) {
      ElMessage.error(
        translateDiagnosticError(subjectPapersError.value || 'TMUA 诊断试卷加载失败，请稍后重试。'),
      )
      return
    }
    const paper = subjectSelectionPapers.value.find(
      (item) =>
        (isPaperPublished(item) || item.testStatus === 'in_progress') && isTmuaCompositePaper(item),
    )
    if (!paper) {
      ElMessage.warning(t(`TMUA ${year} 年暂无已发布的 Paper 1 + Paper 2 诊断卷`))
      return
    }
    if (!(await refreshCachedMembership(paper.examType))) return
    if (isPaperLocked(paper)) {
      openMembershipAccess(paper.examType, { kind: 'select-year', year })
      return
    }
    selectedTmuaPaper.value = paper
    tmuaSelectionYear.value = year
    tmuaPaperDialogVisible.value = true
  } finally {
    openingYear.value = null
  }
}

// 确认后携带原 examRecordId 进入分段作答页，保留原答题进度和剩余时间。
function confirmResumeDiagnostic(): void {
  // 保持原确认后关闭的行为，后续校验和跳转由页面继续处理。
  resumeDialogVisible.value = false
  if (requireDesktopForDiagnosticAction()) return
  const paper = pendingResumePaper.value
  if (!paper) return
  pendingResumePaper.value = null
  routeToDiagnosticPaper(paper, true)
}

// 关闭确认框后清理旧试卷引用，避免下次快速点击误恢复上一次测试。
function clearPendingResumePaper(): void {
  pendingResumePaper.value = null
}

// 进入页面时先确定用户默认考试类型，再查询该类型的诊断试卷。
onMounted(async () => {
  if (!auth.isLoggedIn) {
    // 首页预览位于首屏下方，进入介绍时从页首开始，指定年份待列表加载后再定位。
    window.scrollTo({ top: 0, behavior: 'instant' })
    const requestedExam = route.query.examType
    if (requestedExam === 'ESAT' || requestedExam === 'TMUA') auth.setActiveExamType(requestedExam)
    await nextTick()
    assessmentInitialized = true
    await loadAssessmentYears()
    return
  }
  try {
    await auth.ensureMemberContext()
  } catch {
    // 偏好加载失败时继续使用全局默认 TMUA，公共请求层负责错误提示。
  }
  const requestedExam = route.query.examType
  if (targetYear.value && (requestedExam === 'ESAT' || requestedExam === 'TMUA')) {
    auth.setActiveExamType(requestedExam)
  }
  assessmentInitialized = true
  await refreshAssessmentData()

  // 从本次错题回顾返回时恢复对应年份的历史列表。
  if (route.query.history === '1' && !yearError.value) {
    const historyItem = assessmentYears.value.find((item) => item.year === targetYear.value)
    if (historyItem) openYearHistory(historyItem)
    const nextQuery = { ...route.query }
    delete nextQuery.history
    await router.replace({ path: route.path, query: nextQuery })
  }

  if (targetYear.value && !yearError.value) {
    if (assessmentYears.value.some((item) => item.year === targetYear.value)) {
      await nextTick()
      const card = yearGridRef.value?.querySelector<HTMLElement>(
        `[data-year="${targetYear.value}"]`,
      )
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    } else {
      ElMessage.info(t(`${activeExamType.value} ${targetYear.value} 年诊断卷暂不可用`))
    }
  }

  // 答题页发现其他未完成诊断时回到唯一入口，数据就绪后直接复用继续作答弹窗。
  if (route.query.resumeDiagnostic === '1') {
    const nextQuery = { ...route.query }
    delete nextQuery.resumeDiagnostic
    await router.replace({ path: route.path, query: nextQuery })
    const inProgressYear = assessmentYears.value.find((item) => item.inProgressPaperCount > 0)
    if (inProgressYear) await handleYearSelection(inProgressYear.year)
  }
})

// 导航栏切换考试类型时关闭旧上下文，并重新查询对应诊断卷和成绩趋势。
watch(activeExamType, () => {
  if (!assessmentInitialized) return
  if (!auth.isLoggedIn) {
    void loadAssessmentYears()
    return
  }
  startingPaperId.value = ''
  openingYear.value = null
  resumeDialogVisible.value = false
  pendingResumePaper.value = null
  tmuaPaperDialogVisible.value = false
  tmuaSelectionYear.value = null
  selectedTmuaPaper.value = null
  subjectDialogVisible.value = false
  subjectSetupDialogVisible.value = false
  subjectPapersLoadSequence += 1
  subjectSelectionYear.value = null
  subjectSelectionPapers.value = []
  selectedEsatSubjects.value = []
  historyDialogVisible.value = false
  historyLoading.value = false
  historyError.value = ''
  historyYear.value = null
  historyRecords.value = []
  historyTotal.value = 0
  membershipAccessVisible.value = false
  clearPendingMembershipAction()
  if (!paymentVisible.value) paymentExamType.value = activeExamType.value
  assessmentYears.value = []
  yearError.value = ''
  void refreshAssessmentData()
})

// 锁定态仅在存在待启用日卡时展示免费权益选择，否则直接进入支付流程。
function openMembershipAccess(examType: string | undefined, action: PendingMembershipAction): void {
  if (requireLoginForDiagnosticAction()) return
  if (!hasPendingDailyCard.value) {
    openMembershipPayment(examType, action)
    return
  }
  paymentExamType.value =
    examType === 'ESAT' || examType === 'TMUA' ? examType : activeExamType.value
  pendingMembershipAction.value = action
  membershipAccessVisible.value = true
}

// 年份锁层点击与卡片主操作使用同一恢复意图。
function handleUpgradeForYear(year: number): void {
  if (requireDesktopForDiagnosticAction()) return
  openMembershipAccess(activeExamType.value, { kind: 'select-year', year })
}

// 锁定年份的开通会员按钮始终直达支付，免费日卡由相邻入口单独承接。
function handlePurchaseForYear(year: number): void {
  if (requireDesktopForDiagnosticAction()) return
  openMembershipPayment(activeExamType.value, { kind: 'select-year', year })
}

// ESAT 目标确认弹窗中的付费选择冻结当前组合卷，支付后继续原开始流程。
function handlePurchaseForSelectedEsatPaper(): void {
  const paper = selectedPaperPreview.value
  if (!paper) return
  openMembershipPayment(paper.examType, { kind: 'start-esat', paperId: paper.id })
}

// 日卡启用后只恢复本次拦截的操作，并在重入前先清空意图避免循环消耗。
async function handleDailyCardActivated(): Promise<void> {
  const action = pendingMembershipAction.value
  pendingMembershipAction.value = null
  if (!action) return
  if (!auth.memberContext?.quotas?.[paymentExamType.value]?.practiceAccess) {
    ElMessage.error(t('会员权益尚未生效，请稍后重试。'))
    return
  }
  if (action.kind === 'select-year') {
    await handleYearSelection(action.year)
    return
  }
  if (action.kind === 'start-tmua') {
    if (selectedTmuaPaper.value?.id !== action.paperId) {
      ElMessage.info(t('试卷状态已更新，请重新选择年份。'))
      return
    }
    await startSelectedTmuaPaper()
    return
  }
  if (action.kind === 'start-esat') {
    if (selectedPaperPreview.value?.id !== action.paperId) {
      ElMessage.info(t('科目组合已更新，请重新确认。'))
      return
    }
    await startSelectedEsatPaper()
    return
  }
  await handleRetestPaper(action.paper)
}

// 没有可用日卡或用户主动升级时再进入原有支付流程。
function handleMembershipUpgrade(): void {
  paymentVisible.value = true
}

// 用户从锁定卡片直接选择付费时，保存原操作并跳过日卡提示进入收银台。
function openMembershipPayment(
  examType: string | undefined,
  action: PendingMembershipAction,
): void {
  if (requireLoginForDiagnosticAction(action.kind === 'select-year' ? action.year : undefined)) return
  paymentExamType.value =
    examType === 'ESAT' || examType === 'TMUA' ? examType : activeExamType.value
  pendingMembershipAction.value = action
  membershipAccessVisible.value = false
  paymentVisible.value = true
}

// 未完成购买便关闭收银台时结束本次恢复意图。
function handlePaymentVisibilityChange(visible: boolean): void {
  paymentVisible.value = visible
  if (!visible) clearPendingMembershipAction()
}

// 关闭拦截或切换考试时清除旧操作，避免后续误恢复。
function clearPendingMembershipAction(): void {
  pendingMembershipAction.value = null
}

// 支付完成后立即刷新会员上下文，使当前列表无需刷新页面即可解除遮罩。
async function handlePaymentSuccess(): Promise<void> {
  try {
    const context = await getMember()
    auth.setMemberContext(context)
    paymentVisible.value = false
    await handleDailyCardActivated()
  } catch {
    // Axios 公共响应处理会展示后端 errMsg。
  }
}

// 年份卡片历史入口汇总该年所有科目组合，不要求学生先选中某套卷。
function openYearHistory(item: AssessmentYearSummary): void {
  if (item.completedAttemptCount === 0) return
  historyLoadSequence += 1
  historyLoading.value = false
  historyError.value = ''
  historyHasMore.value = true
  historyYear.value = item.year
  historyPage.value = 0
  historyRecords.value = []
  historyTotal.value = item.completedAttemptCount
  historyDialogVisible.value = true
  void loadYearHistory()
}

// 滚动到底部时追加下一批历史；保留已显示记录，失败重试仍请求同一批次。
async function loadYearHistory(): Promise<void> {
  const year = historyYear.value
  if (!year || !historyDialogVisible.value || historyLoading.value || !historyHasMore.value) return
  const requestSequence = ++historyLoadSequence
  const historyContextKey = `${activeExamType.value}:${year}`
  historyLoading.value = true
  historyError.value = ''
  try {
    const data = await getAssessmentYearHistory(
      activeExamType.value,
      year,
      historyPage.value + 1,
      historyPageSize,
    )
    const currentContextKey = `${activeExamType.value}:${historyYear.value}`
    if (
      requestSequence !== historyLoadSequence ||
      currentContextKey !== historyContextKey ||
      !historyDialogVisible.value
    )
      return
    const existingIds = new Set(historyRecords.value.map((record) => record.examRecordId))
    historyRecords.value.push(
      ...data.list.filter((record) => !existingIds.has(record.examRecordId)),
    )
    historyPage.value = data.pagination.page
    historyTotal.value = data.pagination.total
    historyHasMore.value = data.pagination.hasNext && data.list.length > 0
  } catch (error: unknown) {
    const currentContextKey = `${activeExamType.value}:${historyYear.value}`
    if (
      requestSequence !== historyLoadSequence ||
      currentContextKey !== historyContextKey ||
      !historyDialogVisible.value
    )
      return
    historyError.value = getApiErrorMessage(error, '历次诊断记录加载失败，请稍后重试。')
  } finally {
    const currentContextKey = `${activeExamType.value}:${historyYear.value}`
    if (requestSequence === historyLoadSequence && currentContextKey === historyContextKey)
      historyLoading.value = false
  }
}

// 使用弹窗自身的滚动区域触发加载，内容不足一屏时继续补齐，关闭后释放观察器。
watch(
  [historyLoadTrigger, historyLoading, historyError, historyHasMore, historyDialogVisible],
  () => {
    historyObserver?.disconnect()
    historyObserver = null
    const trigger = historyLoadTrigger.value
    if (
      !trigger ||
      !historyDialogVisible.value ||
      historyLoading.value ||
      historyError.value ||
      !historyHasMore.value
    )
      return
    const root = trigger.closest('.el-dialog__body')
    if (!root) return
    historyObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void loadYearHistory()
      },
      { root, rootMargin: '0px 0px 80px 0px' },
    )
    historyObserver.observe(trigger)
  },
  { flush: 'post' },
)

// 关闭弹窗立即使在途请求失效，避免快速重开同一年时旧响应混入新列表。
watch(
  historyDialogVisible,
  (visible) => {
    if (visible) return
    wrongReviewMembershipOpen.value = false
    pendingWrongReview.value = null
    historyLoadSequence += 1
    historyLoading.value = false
    historyObserver?.disconnect()
    historyObserver = null
  },
  { flush: 'sync' },
)

// 离开诊断首页时使在途历史请求失效，并停止滚动加载观察。
onBeforeUnmount(() => {
  pageActive = false
  historyLoadSequence += 1
  historyObserver?.disconnect()
})

// 按本次答卷快照中的科目顺序统一命名；缺少科目时仅展示考试与年份，不猜测年度选科。
function historyRecordTitle(record: AssessmentPaperHistoryItem): string {
  const prefix = [activeExamType.value, historyYear.value].filter(Boolean).join(' ')
  const labels = (record.modules || []).map((module) => {
    if (activeExamType.value === 'ESAT') {
      const code = normalizeEsatSubject(module)
      const option = esatSubjectOptions.find((item) => item.code === code)
      return option?.label.replace(/\s+/g, '') || module.subject?.trim()
    }
    const code = normalizeTmuaModule(module)
    return code === 'paper1' ? 'Paper 1' : code === 'paper2' ? 'Paper 2' : module.subject?.trim()
  })
  return labels.length && labels.every(Boolean)
    ? `${prefix} · ${[...new Set(labels)].map((label) => t(label)).join(' / ')}`
    : `${prefix} 诊断测试`
}

// 历史入口始终以该次 examRecordId 导航，禁止回退到同一试卷的其他报告。
function handleHistoryAction(record: AssessmentPaperHistoryItem): void {
  if (record.isExpired) {
    ElMessage.info(t('当前试卷已失效，请查看最新版试卷'))
    historyDialogVisible.value = false
    return
  }
  historyDialogVisible.value = false
  if (record.hasReport) {
    const reportKind = record.reportKind.toLowerCase()
    if (reportKind === 'esat' || reportKind === 'tmua') {
      void router.push(`/exam-result/${record.examRecordId}/${reportKind}`)
      return
    }
    void router.push(`/exam-result/${record.examRecordId}`)
    return
  }
  void router.push({
    path: '/exam-result',
    query: {
      id: record.examRecordId,
      total: String(record.totalQuestions),
      correct: String(record.correctCount),
      source: 'assessment',
    },
  })
}

// 查看错题前实时校验权益，到期时保持诊断历史列表作为提醒背景。
async function openHistoryWrongQuestions(record: AssessmentPaperHistoryItem): Promise<void> {
  if (record.isExpired || record.correctCount >= record.totalQuestions || wrongReviewChecking.value)
    return
  wrongReviewChecking.value = true
  pendingWrongReview.value = record
  const openedPath = route.fullPath
  const openedExamType = activeExamType.value
  const openedYear = historyYear.value
  const openedSequence = historyLoadSequence
  try {
    const access = await getExamReviewAccess(record.examRecordId)
    if (
      !pageActive ||
      route.fullPath !== openedPath ||
      activeExamType.value !== openedExamType ||
      !historyDialogVisible.value ||
      historyYear.value !== openedYear ||
      historyLoadSequence !== openedSequence
    )
      return
    wrongReviewExamType.value = access.examType
    if (!access.allowed) {
      wrongReviewMembershipOpen.value = true
      return
    }
    const returnTo = router.resolve({
      path: '/assessment',
      query: { examType: openedExamType, year: String(openedYear), history: '1' },
    }).fullPath
    historyDialogVisible.value = false
    await router.push({
      name: 'exam-question-review',
      params: { id: record.examRecordId },
      query: { from: 'assessment-history', recordSource: 'diagnostic', wrongOnly: '1', returnTo },
    })
  } catch {
    // 请求层提示真实错误，网络故障不能误提示会员到期或触发跳转。
  } finally {
    wrongReviewChecking.value = false
  }
}

// 续费后重新验证原答卷，避免其他考试的会员错误解锁当前解析。
async function resumeWrongReview(): Promise<void> {
  if (pendingWrongReview.value) await openHistoryWrongQuestions(pendingWrongReview.value)
}

// 日期按学生浏览器本地时区展示，并统一为便于核对的年月日时分格式。
function formatDateTime(value: string | null): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  // 历史时间的月、日、时、分统一补齐两位，便于列表纵向比较。
  const pad = (part: number) => String(part).padStart(2, '0')
  return [
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  ].join(' ')
}

// 报告时间只取本次正式报告的 completedAt，任务未完成时不以交卷时间替代。
function formatReportTime(record: AssessmentPaperHistoryItem): string {
  if (record.reportCompletedAt) return formatDateTime(record.reportCompletedAt)
  if (record.reportStatus === 'failed') return '生成失败'
  return '尚未生成'
}

// 作答用时按已持久化有效时长展示，ESAT 休息时间不计入其中。
function formatDuration(durationSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(durationSeconds || 0))
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const seconds = safeSeconds % 60
  if (hours > 0) return `${hours} 小时 ${minutes} 分`
  if (minutes > 0) return `${minutes} 分 ${seconds} 秒`
  return `${seconds} 秒`
}

// 历史状态文案描述该次报告自身，不受同一试卷其他报告影响。
function historyReportLabel(record: AssessmentPaperHistoryItem): string {
  if (record.isExpired) return '试卷已失效'
  if (record.hasReport) return '报告已完成'
  if (record.reportStatus === 'failed') return '分析失败'
  if (record.reportStatus === 'analyzing') return `报告生成中 ${record.reportProgress}%`
  if (record.reportStatus === 'pending') return '等待生成报告'
  return '待生成报告'
}

// 历史状态沿用首页的低饱和语义色，避免和考试、科目标签竞争视觉层级。
function historyReportTone(
  record: AssessmentPaperHistoryItem,
): 'completed' | 'progress' | 'failed' {
  if (record.isExpired) return 'failed'
  if (record.hasReport) return 'completed'
  if (record.reportStatus === 'failed') return 'failed'
  return 'progress'
}

// 报告尚未完成时，历史记录入口复用本次分析进度或失败重试流程。
function historyActionLabel(record: AssessmentPaperHistoryItem): string {
  if (record.isExpired) return '查看最新版试卷'
  if (record.hasReport) return '查看报告'
  if (record.reportStatus === 'failed') return '重新分析'
  return '查看生成进度'
}

// TMUA 确认后直接新建或重测当年双 Paper 诊断，不再经过试卷卡片页。
async function startSelectedTmuaPaper(): Promise<void> {
  // 先结束确认弹窗，避免会员预检需要展示日卡提示时叠加两个弹窗。
  tmuaPaperDialogVisible.value = false
  if (requireDesktopForDiagnosticAction()) return
  if (requireLoginForDiagnosticAction()) return
  const paper = selectedTmuaPaper.value
  if (!paper) {
    ElMessage.warning(t('当前 TMUA 诊断试卷已不可用，请重新选择年份'))
    return
  }
  if (paper.testStatus === 'in_progress') {
    clearTmuaPaperSelection()
    routeToDiagnosticPaper(paper, true)
    return
  }
  if (!(await refreshCachedMembership(paper.examType))) return
  if (isPaperLocked(paper)) {
    openMembershipAccess(paper.examType, { kind: 'start-tmua', paperId: paper.id })
    return
  }
  if (paper.testStatus === 'completed') {
    await handleRetestPaper(paper)
  } else {
    await startPaper(paper)
  }
  clearTmuaPaperSelection()
}

// 取消或完成 TMUA 确认后清空年份和试卷引用。
function clearTmuaPaperSelection(): void {
  tmuaPaperDialogVisible.value = false
  tmuaSelectionYear.value = null
  selectedTmuaPaper.value = null
}

// 科目组合确认后直接继续或新建对应试卷 attempt，不再经过试卷列表。
async function startSelectedEsatPaper(): Promise<void> {
  if (requireDesktopForDiagnosticAction()) return
  if (requireLoginForDiagnosticAction()) return
  const paper = selectedPaperPreview.value
  if (!paper) {
    ElMessage.warning(t('请先选择可用的三科组合'))
    return
  }
  const activePaper = subjectSelectionPapers.value.find((item) => item.testStatus === 'in_progress')
  if (activePaper && activePaper.id !== paper.id) {
    ElMessage.warning(t(`请先完成正在进行的“${activePaper.title}”`))
    return
  }
  if (paper.testStatus === 'in_progress') {
    subjectDialogVisible.value = false
    routeToDiagnosticPaper(paper, true)
    return
  }
  if (!(await refreshCachedMembership(paper.examType))) return
  if (isPaperLocked(paper)) {
    openMembershipAccess(paper.examType, { kind: 'start-esat', paperId: paper.id })
    return
  }
  if (paper.testStatus === 'completed') {
    await handleRetestPaper(paper)
  } else {
    await startPaper(paper)
  }
  subjectDialogVisible.value = false
}

// 诊断与模考共用个人中心的长期目标设置，不在业务页维护临时科目选择。
function goToSubjectSettings(): void {
  subjectDialogVisible.value = false
  subjectSetupDialogVisible.value = false
  void router.push({ path: '/profile', query: { editGoals: '1' } })
}

// 重新测试走正式权益校验并创建新的 attempt，不再提供客户端调试绕过参数。
async function handleRetestPaper(paper: AssessmentPaperItem): Promise<void> {
  if (requireLoginForDiagnosticAction()) return
  if (!isPaperAvailable(paper)) {
    ElMessage.info(t(getExamUnavailableMessage(paper.examType)))
    return
  }
  if (!(await refreshCachedMembership(paper.examType))) return
  if (isPaperLocked(paper)) {
    openMembershipAccess(paper.examType, { kind: 'retest', paper })
    return
  }
  if (!isPaperPublished(paper)) {
    ElMessage.info(t('该诊断卷已下线，只能查看已有记录'))
    return
  }
  await startPaper(paper)
}

// 前端只处理明确的锁定交互，创建 attempt 时仍由后端再次校验试卷级权益。
async function startPaper(paper: AssessmentPaperItem): Promise<void> {
  if (!isPaperAvailable(paper)) {
    ElMessage.info(t(getExamUnavailableMessage(paper.examType)))
    return
  }
  if (!isPaperPublished(paper)) {
    ElMessage.info(t('该诊断卷已下线，不能创建新的测试'))
    return
  }
  if (startingPaperId.value) return
  startingPaperId.value = paper.id
  try {
    routeToDiagnosticPaper(paper, false)
  } finally {
    startingPaperId.value = ''
  }
}

// 带分段交付配置的 ESAT 与 TMUA 试卷进入专用状态机；旧扁平卷保持原答题页。
function routeToDiagnosticPaper(paper: AssessmentPaperItem, resume: boolean): void {
  if (paper.deliveryMode === 'module_sequence') {
    router.push({
      path: `/assessment/exam/${paper.id}`,
      query: resume && paper.examRecordId ? { examRecordId: paper.examRecordId } : undefined,
    })
    return
  }
  router.push({
    path: '/practice',
    query: {
      paperId: paper.id,
      mode: 'assessment',
      ...(resume && paper.examRecordId ? { examId: paper.examRecordId } : {}),
    },
  })
}

// 诊断列表可展示 STEP 上线预告，但任何开始、继续和重测操作都必须保持关闭。
function isPaperAvailable(item: AssessmentPaperItem): boolean {
  return isExamTypeAvailable(item.examType || 'TMUA')
}

// 发布状态只限制新建和重测，已开始测试与历史记录仍可访问。
function isPaperPublished(item: AssessmentPaperItem): boolean {
  return item.publicationStatus === 'published'
}

// 进行中的 attempt 沿用创建时取得的权限；免费卷、管理员和有效会员不显示锁定态。
function isPaperLocked(item: AssessmentPaperItem): boolean {
  if (!isPaperAvailable(item) || item.testStatus === 'in_progress') return false
  if (item.accessTier === PAPER_ACCESS_TIER.FREE || auth.isAdmin) return false
  return !auth.memberContext?.quotas?.[item.examType || 'TMUA']?.practiceAccess
}
</script>

<style scoped lang="scss">
.assessment-page {
  min-height: 100vh;
  min-width: var(--fluid-page-min-width);
  background: var(--color-bg);
  color: var(--color-ink);
}

.assessment-page--esat,
.assessment-page--tmua {
  background-color: rgb(238, 233, 226);
  background-position: top center;
  background-repeat: no-repeat;
  background-size: auto;
}

.assessment-page--esat {
  background-image: url('../../assets/banner/campus-cambridge-sketch.webp');
}

.assessment-page--tmua {
  background-image: url('../../assets/banner/campus-oxford-sketch.webp');
}

.assessment-shell {
  width: var(--fluid-shell-width);
  margin: 0 auto;
  padding: 40px 0 96px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 24px;
}

.page-header h1 {
  margin: 0;
  color: var(--color-ink);
  font-size: var(--text-4xl);
  font-weight: var(--weight-bold);
  letter-spacing: 0;
  white-space: nowrap;
}

.page-header__lead p {
  max-width: 560px;
  margin: 10px 0 0;
  color: var(--color-ink-soft);
  line-height: var(--leading-relaxed);
}

.page-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  font-weight: var(--weight-semi);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
}

.page-eyebrow::before {
  width: 24px;
  height: 1px;
  background: var(--color-ink);
  content: '';
}

.assessment-year-overview {
  padding: 24px;
  border: 1px solid var(--color-line);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.3);
}

.assessment-year-overview__heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-line);
}

.assessment-year-overview__heading span {
  display: block;
  margin-bottom: 7px;
  color: #238c88;
  font-size: var(--text-xs);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
}

.assessment-year-overview__heading h2 {
  margin: 0;
  color: var(--color-ink);
  font-size: 24px;
  line-height: 1.35;
}

.assessment-year-overview__heading p {
  max-width: 480px;
  margin: 0;
  color: #fff;
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  text-align: right;
}

.assessment-page--esat .assessment-year-overview__heading p {
  color: #291616;
}

.assessment-year-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 24px;
}

.assessment-year-card-stack {
  position: relative;
  min-width: 0;
  padding-top: 18px;
}

.assessment-year-card-stack::before,
.assessment-year-card-stack::after {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.58);
  border-radius: 24px;
  box-shadow: 0 12px 30px rgba(25, 51, 64, 0.1);
  content: '';
  pointer-events: none;
}

.assessment-year-card-stack::before {
  z-index: 0;
  inset: 0 32px 18px;
  background: linear-gradient(145deg, rgba(211, 224, 241, 0.92), rgba(71, 155, 192, 0.82));
}

.assessment-year-card-stack::after {
  z-index: 1;
  inset: 9px 16px 9px;
  background: linear-gradient(145deg, rgba(218, 237, 232, 0.94), rgba(66, 142, 158, 0.84));
}

.assessment-year-card {
  --assessment-year-cover-height: 150px;

  position: relative;
  z-index: 2;
  width: 100%;
  min-width: 0;
  display: block;
  overflow: hidden;
  padding: 0;
  border: 1px solid rgba(24, 54, 67, 0.12);
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: 0 18px 42px rgba(25, 51, 64, 0.13);
  color: var(--color-ink);
  font-family: inherit;
  text-align: left;
  transition:
    transform 260ms cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 260ms ease,
    border-color 180ms ease;
}
.assessment-year-card--target {
  border-color: var(--color-learning-blue);
  box-shadow:
    0 0 0 2px var(--color-learning-blue),
    0 18px 42px rgba(25, 51, 64, 0.13);
}

.assessment-year-card:hover,
.assessment-year-card:has(.assessment-year-card__primary:focus-visible),
.assessment-year-card:has(.assessment-year-card__history:focus-visible) {
  border-color: rgba(35, 140, 136, 0.42);
  box-shadow: 0 28px 58px rgba(25, 51, 64, 0.2);
  transform: translateY(-8px);
}

.assessment-year-card__primary {
  width: 100%;
  display: block;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.assessment-year-card__primary:focus-visible,
.assessment-year-card__history:focus-visible {
  outline: 3px solid rgba(35, 140, 136, 0.38);
  outline-offset: -3px;
}

.assessment-year-card__primary:disabled {
  cursor: wait;
}

.assessment-year-card__visual {
  position: relative;
  isolation: isolate;
  display: block;
  height: var(--assessment-year-cover-height);
  overflow: hidden;
  background:
    linear-gradient(145deg, rgba(231, 242, 239, 0.9), rgba(156, 191, 195, 0.75) 46%, #243b4b),
    #cadbd9;
}

.assessment-year-card__visual::before {
  position: absolute;
  z-index: -1;
  inset: 38px -55px 42px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 30% 45%, rgba(243, 196, 118, 0.88), transparent 31%),
    radial-gradient(circle at 62% 28%, rgba(96, 91, 181, 0.9), transparent 34%),
    radial-gradient(circle at 72% 67%, rgba(39, 142, 138, 0.92), transparent 38%);
  filter: blur(22px);
  content: '';
  transform: scale(1.16);
}

.assessment-year-card__visual::after {
  position: absolute;
  z-index: -1;
  inset: 42% 0 0;
  background: linear-gradient(180deg, transparent, rgba(12, 25, 34, 0.88));
  content: '';
}

.assessment-year-card__topline {
  position: absolute;
  top: 16px;
  right: 16px;
  left: 16px;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
}

.assessment-year-card__topline > i {
  width: auto;
  min-width: 68px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
  color: #fff;
  padding: 0 10px;
  font-size: 10px;
  font-style: normal;
  font-weight: var(--weight-bold);
  letter-spacing: normal;
  white-space: nowrap;
  backdrop-filter: blur(8px);
}

.assessment-year-card__cover-copy {
  position: absolute;
  right: 20px;
  bottom: 14px;
  left: 20px;
  color: #fff;
}

.assessment-year-card__cover-copy small {
  display: block;
  margin-top: 4px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 9px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.assessment-year-card__cover-copy strong {
  display: block;
  font-family: math;
  font-size: 23px;
  font-weight: 500;
  line-height: 0.96;
  letter-spacing: -0.03em;
  transform: translateY(-6px);
  white-space: nowrap;
}

.assessment-year-card__body {
  min-height: 154px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 48px;
  align-items: center;
  gap: 16px;
  padding: 18px 18px 56px;
}

.assessment-year-card__info {
  min-width: 0;
  display: block;
}

.assessment-year-card__summary {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  margin-top: 8px;
}

.assessment-year-card__summary b {
  color: #238c88;
  font-size: 11px;
}

.assessment-year-card__summary em {
  padding: 4px 7px;
  border-radius: 999px;
  background: #f0f2f3;
  color: var(--color-ink-muted);
  font-size: 9px;
  font-style: normal;
  font-weight: var(--weight-semi);
}

.assessment-year-card__summary em[data-state='progress'] {
  background: #fff2dd;
  color: #ad671b;
}

.assessment-year-card__summary em[data-state='completed'] {
  background: #e7f6f2;
  color: #187b71;
}

.assessment-year-card__info > strong {
  display: block;
  font-size: 16px;
  line-height: 1.4;
}

.assessment-year-card__action {
  width: 48px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 11px;
  background: #172538;
  color: #fff;
  font-size: 12px;
  font-weight: var(--weight-semi);
}

.assessment-year-card__action .el-icon {
  font-size: 15px;
}

.assessment-year-card__history {
  position: absolute;
  right: 18px;
  bottom: 18px;
  z-index: 3;
  padding: 0 0 3px;
  border: 0;
  border-bottom: 1px solid currentcolor;
  border-radius: 0;
  background: transparent;
  color: #405064;
  font-family: inherit;
  font-size: 11px;
  font-weight: var(--weight-semi);
  cursor: pointer;
  transition: color var(--duration-fast) ease;
}

.assessment-year-card__history:hover {
  color: #187b71;
}

.assessment-year-card__history:focus-visible {
  outline-offset: 3px;
}

.assessment-year-state {
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: var(--color-ink-muted);
}

.assessment-year-state--error {
  color: var(--color-danger);
}

@media (max-width: 1100px) {
  .assessment-year-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.paper-card__lock-overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  overflow: hidden;
  border-radius: inherit;
  background: linear-gradient(
    to top,
    rgb(15 15 15 / 68%) 0%,
    rgb(20 20 20 / 42%) 38%,
    rgb(24 24 24 / 18%) 72%,
    rgb(24 24 24 / 7%) 100%
  );
  color: rgb(255 255 255 / 92%);
  cursor: not-allowed;
  pointer-events: auto;
  transition: background var(--duration-base) ease;
}

.assessment-year-card__lock-overlay {
  top: var(--assessment-year-cover-height);
  border-radius: 0 0 24px 24px;
}

.paper-card__lock-marker {
  position: absolute;
  top: 66.666%;
  left: 50%;
  display: grid;
  justify-items: center;
  gap: 6px;
  transform: translate(-50%, -50%);
  text-shadow: 0 1px 10px rgb(0 0 0 / 42%);
}

.paper-card__lock-marker .el-icon {
  font-size: 32px;
}

.paper-card__lock-marker span {
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
  letter-spacing: 0.04em;
}

.paper-card__lock-actions {
  position: absolute;
  bottom: 12px;
  right: 24px;
  left: 24px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition:
    opacity var(--duration-fast) ease,
    transform var(--duration-fast) ease;
}

.paper-card__unlock-button {
  min-width: 112px;
  height: var(--height-button);
  padding: 0 22px;
  border: 1px solid rgb(255 255 255 / 64%);
  border-radius: var(--radius-md);
  background: rgb(255 255 255 / 94%);
  box-shadow: 0 10px 28px rgb(0 0 0 / 20%);
  color: var(--color-ink);
  font: inherit;
  font-weight: var(--weight-bold);
  cursor: pointer;
  transition:
    border-color var(--duration-fast) ease,
    background var(--duration-fast) ease,
    color var(--duration-fast) ease;
}

.paper-card__unlock-options {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.paper-card__unlock-button--secondary {
  border-color: rgb(255 255 255 / 72%);
  background: rgb(17 24 39 / 74%);
  color: rgb(255 255 255 / 96%);
}

.paper-card__locked-history-button {
  padding: 5px 1px 3px;
  border: 0;
  border-bottom: 1px solid rgb(255 255 255 / 72%);
  background: transparent;
  color: rgb(255 255 255 / 94%);
  font: inherit;
  font-size: var(--text-sm);
  font-weight: var(--weight-semi);
  white-space: nowrap;
  cursor: pointer;
  transition:
    border-color var(--duration-fast) ease,
    color var(--duration-fast) ease;
}

.paper-card__unlock-button:hover {
  background: var(--color-surface);
}

.paper-card__unlock-button--secondary:hover {
  background: rgb(17 24 39 / 92%);
  color: rgb(255 255 255);
}

.paper-card__locked-history-button:hover {
  border-bottom-color: rgb(255 255 255);
  color: rgb(255 255 255);
}

.assessment-year-card--locked:hover .assessment-year-card__lock-overlay,
.assessment-year-card--locked:focus-within .assessment-year-card__lock-overlay {
  background: linear-gradient(
    to top,
    rgb(12 12 12 / 74%) 0%,
    rgb(18 18 18 / 48%) 38%,
    rgb(22 22 22 / 22%) 72%,
    rgb(22 22 22 / 9%) 100%
  );
}

.paper-card__lock-overlay:hover .paper-card__lock-actions,
.paper-card__lock-overlay:focus-within .paper-card__lock-actions {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.empty-state {
  margin-top: 24px;
  padding: 32px;
  border: 1px dashed var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-ink-muted);
  text-align: center;
}

.tmua-paper-confirmation {
  width: 100%;
}

.tmua-paper-confirmation > p {
  margin: 0 0 16px;
  color: var(--color-ink-soft);
  line-height: var(--leading-relaxed);
}

.tmua-paper-confirmation__options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.tmua-paper-confirmation__options > div {
  min-width: 0;
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 3px 10px;
  padding: 13px 14px;
  border: 1px solid rgba(35, 140, 136, 0.42);
  border-radius: var(--radius-md);
  background: #f0f8f6;
}

.tmua-paper-confirmation__options span {
  width: 22px;
  height: 22px;
  display: grid;
  grid-row: 1 / 3;
  place-items: center;
  border-radius: 7px;
  background: #238c88;
  color: #fff;
  font-size: 13px;
  font-weight: var(--weight-bold);
}

.tmua-paper-confirmation__options strong {
  color: var(--color-ink);
  font-size: var(--text-sm);
}

.tmua-paper-confirmation__options small {
  overflow: hidden;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tmua-paper-confirmation__options em {
  grid-column: 1 / -1;
  justify-self: end;
  color: #187b71;
  font-size: 10px;
  font-style: normal;
  font-weight: var(--weight-bold);
}

.esat-subject-dialog__intro {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 18px;
}

.esat-subject-dialog__intro strong {
  color: var(--color-ink);
  font-size: var(--text-base);
}

.esat-subject-dialog__intro p {
  margin: 6px 0 0;
  color: var(--color-ink-muted);
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
}

.esat-subject-dialog__goal-actions > span {
  min-width: 48px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-pill);
  background: #e7f6f2;
  color: #187b71;
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
}

.esat-subject-dialog__goal-actions {
  display: grid;
  justify-items: end;
  gap: 2px;
}

.esat-subject-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.esat-subject-option {
  min-width: 0;
  min-height: 72px;
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) auto;
  align-items: center;
  gap: 11px;
  padding: 12px 14px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-ink);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color var(--duration-fast) ease,
    background var(--duration-fast) ease,
    box-shadow var(--duration-fast) ease;
}

.esat-subject-option:first-child {
  grid-column: 1 / -1;
}

.esat-subject-option:hover,
.esat-subject-option:focus-visible {
  border-color: rgba(35, 140, 136, 0.46);
}

.esat-subject-option:focus-visible {
  outline: 3px solid rgba(35, 140, 136, 0.2);
  outline-offset: 2px;
}

.esat-subject-option--selected {
  border-color: rgba(35, 140, 136, 0.6);
  background: #f0f8f6;
  box-shadow: 0 0 0 1px rgba(35, 140, 136, 0.08);
}

.esat-subject-option--required {
  cursor: default;
}

.esat-subject-option--readonly {
  cursor: default;
}

.esat-subject-option--readonly:hover {
  border-color: rgba(35, 140, 136, 0.6);
}

.esat-subject-option__check {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border: 1px solid #b9c2c8;
  border-radius: 7px;
  background: #fff;
  color: #fff;
  font-size: 13px;
  font-weight: var(--weight-bold);
}

.esat-subject-option--selected .esat-subject-option__check {
  border-color: #238c88;
  background: #238c88;
}

.esat-subject-option strong,
.esat-subject-option small {
  display: block;
}

.esat-subject-option strong {
  font-size: var(--text-sm);
}

.esat-subject-option small {
  overflow: hidden;
  margin-top: 4px;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.esat-subject-option em {
  padding: 3px 7px;
  border-radius: var(--radius-pill);
  background: #dcefea;
  color: #187b71;
  font-size: 10px;
  font-style: normal;
  font-weight: var(--weight-bold);
}

.esat-subject-dialog__state {
  min-height: 236px;
  display: grid;
  place-items: center;
  gap: 12px;
  color: var(--color-ink-muted);
  text-align: center;
}

.esat-subject-dialog__state p {
  margin: 0;
}

.esat-subject-dialog__state--compact {
  min-height: 88px;
}

.esat-subject-dialog__state > .app-button.el-button {
  justify-self: center;
}

.esat-subject-dialog__state--error,
.esat-subject-dialog__unmatched {
  color: var(--color-danger);
}

.esat-subject-dialog__match {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 4px 16px;
  margin-top: 14px;
  padding: 12px 14px;
  border: 1px solid #cce2dd;
  border-radius: var(--radius-md);
  background: #f4faf8;
}

.esat-subject-dialog__match span {
  grid-column: 1 / -1;
  color: #187b71;
  font-size: var(--text-xs);
  font-weight: var(--weight-semi);
}

.esat-subject-dialog__match span em {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 6px;
  padding: 2px 6px;
  border-radius: var(--radius-pill);
  background: #dcefea;
  font-size: 10px;
  font-style: normal;
}

.esat-subject-dialog__match strong {
  overflow: hidden;
  color: var(--color-ink);
  font-size: var(--text-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.esat-subject-dialog__match small {
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  white-space: nowrap;
}

.esat-subject-dialog__unmatched {
  margin: 14px 0 0;
  font-size: var(--text-xs);
}

.diagnostic-history {
  padding-bottom: 12px;
}

.diagnostic-history__summary {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
  color: var(--color-ink-muted);
  font-size: 13px;

  strong {
    color: var(--color-ink);
    font-variant-numeric: tabular-nums;
  }
}

.diagnostic-history__state {
  min-height: 220px;
  display: grid;
  place-items: center;
  gap: 12px;
  padding: 32px;
  color: var(--color-ink-muted);
  text-align: center;
}

.diagnostic-history__state p {
  margin: 0;
}

.diagnostic-history__state--error {
  color: var(--color-danger);
}

.diagnostic-history__state > .app-button.el-button {
  justify-self: center;
}

.diagnostic-history__item {
  margin-bottom: 12px;
  padding: 18px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-surface);
}

.diagnostic-history__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.diagnostic-history__identity {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}

.diagnostic-history__heading h3 {
  margin: 0;
  font-weight: var(--weight-semi);
  color: var(--color-ink);
  font-size: 15px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.diagnostic-history__attempt {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 5px;
  background: #f1f5f9;
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: var(--weight-semi);
  white-space: nowrap;
}

.diagnostic-history__status {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 0 9px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  font-size: 14px;
  font-weight: var(--weight-semi);
  white-space: nowrap;
}

.diagnostic-history__status::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.diagnostic-history__status--completed {
  border-color: #a7f3d0;
  background: #ecfdf5;
  color: #047857;
}

.diagnostic-history__status--progress {
  border-color: #fde68a;
  background: #fffbeb;
  color: #92400e;
}

.diagnostic-history__status--failed {
  border-color: #fecaca;
  background: #fef2f2;
  color: #b91c1c;
}

.diagnostic-history__body {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
}

.diagnostic-history__score {
  margin: 0;
  border-right: 1px solid var(--color-line-soft);

  dt {
    color: var(--color-ink-muted);
    font-size: 12px;
  }

  dd {
    display: flex;
    align-items: baseline;
    gap: 5px;
    margin: 3px 0 0;
    font-variant-numeric: tabular-nums;
  }

  strong {
    color: var(--color-ink);
    font-size: 28px;
    line-height: 1.2;
    font-weight: var(--weight-semi);
  }

  span {
    color: var(--color-ink-muted);
    font-size: 13px;
  }
}

.diagnostic-history__metrics {
  min-width: 0;
  display: grid;
  grid-template-columns: 1.3fr 1fr 1.3fr;
  gap: 12px;
  margin: 0;
}

.diagnostic-history__metrics div {
  min-width: 0;
}

.diagnostic-history__metrics dt {
  margin-bottom: 5px;
  color: var(--color-ink-muted);
  font-size: 12px;
}

.diagnostic-history__metrics dd {
  margin: 0;
  color: #000;
  font-size: 14px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.diagnostic-history__action {
  align-self: center;
}

.diagnostic-history__actions {
  display: flex;
  align-items: center;
  gap: 12px;

  .app-button.el-button {
    margin: 0;
  }
}

.diagnostic-history__notice {
  margin: 14px 0 0;
  padding: 8px 12px;
  border-radius: 5px;
  background: #fff7ed;
  color: #9a3412;
  font-size: 13px;
}

.diagnostic-history__load-more {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 0;
  color: var(--color-ink-muted);
  font-size: 13px;
}

@media (max-width: 760px), (max-device-width: 760px) {
  :global(body:has(.assessment-page)) {
    min-width: 0;
  }

  .assessment-page {
    --fluid-page-min-width: 0px;
    --fluid-shell-width: calc(100% - 32px);

    min-width: 0;
  }

  :deep(.navbar) {
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }

  :deep(.navbar::-webkit-scrollbar) {
    display: none;
  }

  :deep(.nav-inner) {
    width: max-content;
    min-width: 100%;
    padding: 0 16px;
  }

  .assessment-shell {
    padding: 26px 0 48px;
  }

  .page-header h1 {
    font-size: 24px;
  }

  .assessment-year-overview {
    padding: 12px;
  }

  .assessment-year-overview__heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .assessment-year-overview__heading p {
    text-align: left;
  }

  .assessment-year-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 16px;
  }

  .assessment-year-card-stack {
    padding-top: 9px;
  }

  .assessment-year-card-stack::before {
    inset: 0 18px 10px;
    border-radius: 14px;
  }

  .assessment-year-card-stack::after {
    inset: 5px 9px 5px;
    border-radius: 14px;
  }

  .assessment-year-card {
    --assessment-year-cover-height: 92px;

    border-radius: 14px;
  }

  .assessment-year-card:hover {
    transform: none;
  }

  .assessment-year-card__topline {
    top: 8px;
    right: 8px;
    left: 8px;
  }

  .assessment-year-card__topline > i {
    min-width: 0;
    height: 22px;
    padding: 0 6px;
    border-radius: 6px;
    font-size: 8px;
  }

  .assessment-year-card__cover-copy {
    right: 10px;
    bottom: 8px;
    left: 10px;
  }

  .assessment-year-card__cover-copy strong {
    overflow: hidden;
    font-size: 16px;
    text-overflow: ellipsis;
  }

  .assessment-year-card__cover-copy small {
    display: none;
  }

  .assessment-year-card__body {
    min-height: 106px;
    grid-template-columns: minmax(0, 1fr) 30px;
    gap: 6px;
    padding: 11px 9px 34px;
  }

  .assessment-year-card__info > strong {
    font-size: 12px;
    line-height: 1.35;
  }

  .assessment-year-card__summary {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
    margin-top: 6px;
  }

  .assessment-year-card__summary b {
    font-size: 9px;
  }

  .assessment-year-card__summary em {
    padding: 3px 5px;
    font-size: 8px;
  }

  .assessment-year-card__action {
    width: 30px;
    min-height: 30px;
    border-radius: 8px;
  }

  .assessment-year-card__history {
    right: 10px;
    bottom: 10px;
    font-size: 9px;
  }

  .assessment-year-card__lock-overlay {
    border-radius: 0 0 14px 14px;
  }

  .esat-subject-options {
    grid-template-columns: 1fr;
  }

  .tmua-paper-confirmation__options {
    grid-template-columns: 1fr;
  }

  .esat-subject-option:first-child {
    grid-column: auto;
  }

  .esat-subject-dialog__match {
    grid-template-columns: 1fr;
  }

  .esat-subject-dialog__match span {
    grid-column: auto;
  }

  .diagnostic-history__item {
    padding: 14px;
  }

  .diagnostic-history__heading {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 10px;
  }

  .diagnostic-history__body {
    grid-template-columns: 76px minmax(0, 1fr);
    gap: 12px 16px;
  }

  .diagnostic-history__metrics {
    grid-template-columns: 1fr;
    gap: 4px;

    div {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 2px 10px;
    }

    dt {
      margin: 0;
    }

    dd {
      line-height: 1.4;
    }
  }

  .diagnostic-history__action {
    grid-column: 1 / -1;
    width: 100%;
  }

  .diagnostic-history__actions {
    grid-column: 1 / -1;
  }
}
</style>

<style scoped lang="scss" src="./assessment-desktop.scss"></style>
