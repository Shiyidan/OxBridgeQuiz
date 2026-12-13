<!-- 移动端诊断目录：共享年份卡片，登录后增加答题进度与历史记录。 -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  ArrowDown,
  ArrowUp,
  DataAnalysis,
  Lock,
  Monitor,
  Notebook,
  Right,
} from '@element-plus/icons-vue'
import type { AssessmentYearSummary } from '@/api/papers'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'
import { t, useSiteLocale } from '@/locales'
import { createAuthRouteLocation } from '@/utils/authRedirect'
import MobileLayout from '@/mobile/layouts/MobileLayout.vue'
import GuestDiagnosticIntro from '@/views/assessment/GuestDiagnosticIntro.vue'
import AppButton from '@/components/AppButton.vue'
import DiagnosticSurface from './DiagnosticSurface.vue'

const props = defineProps<{
  years: AssessmentYearSummary[]
  loading: boolean
  error: string
  targetYear: number | null
  locked: (item: AssessmentYearSummary) => boolean
  status: (item: AssessmentYearSummary) => string
  hasDailyCard: boolean
}>()
const emit = defineEmits<{
  retry: []
  history: [item: AssessmentYearSummary]
  select: [year: number]
  upgrade: [year: number]
  purchase: [year: number]
}>()
const auth = useAuthStore()
const yearList = ref<HTMLElement>()
const exam = defineModel<ActiveExamType>('exam', { required: true })
const { homePath, isEnglish } = useSiteLocale()
const router = useRouter()
const exams = ['ESAT', 'TMUA'] as const
const expanded = ref(false)
const selected = ref<AssessmentYearSummary>()
const pageSize = 6
// 长列表默认只展示最新六年，顺序沿用诊断目录。
const visibleYears = computed(() => (expanded.value ? props.years : props.years.slice(0, pageSize)))
watch(exam, () => {
  expanded.value = false
  selected.value = undefined
})

// 从登录或报告回到较早年份时先展开卡片，再定位对应年份。
watch(
  () => props.years,
  async (years) => {
    const index = years.findIndex((item) => item.year === props.targetYear)
    if (index < 0) return
    if (index >= pageSize) expanded.value = true
    await nextTick()
    yearList.value?.children[index]?.scrollIntoView({ block: 'center' })
  },
  { immediate: true },
)

// 手机展示科目说明，原本允许答题的宽屏平板沿用诊断中心的确认流程。
function openYear(item: AssessmentYearSummary) {
  if (
    auth.isLoggedIn &&
    window.matchMedia('(min-width: 761px)').matches &&
    window.screen.width > 760
  ) {
    if (props.locked(item)) emit('upgrade', item.year)
    else emit('select', item.year)
    return
  }
  selected.value = item
}

// 顶栏和抽屉的登录操作都保留所选考试，选定年份后定位原卡片。
function login() {
  const redirect = router.resolve({
    path: '/assessment',
    query: { examType: exam.value, year: selected.value?.year },
  }).fullPath
  void router.push(createAuthRouteLocation('login', redirect))
}

// 顶栏默认登录目标是首页，诊断目录需要保留当前浏览位置。
function navigate(path: string) {
  if (path.startsWith('/login?')) login()
  else void router.push(path)
}
</script>

<template>
  <MobileLayout :current-exam="exam" @home="router.push(homePath)" @navigate="navigate">
    <GuestDiagnosticIntro
      v-if="!auth.isLoggedIn"
      :years="years"
      :loading="loading"
      :error="error"
      :target-year="targetYear"
      @retry="emit('retry')"
      @select="openYear"
    />
    <div v-else class="directory">
      <header class="intro">
        <div>
          <h1>{{ t('诊断测试') }}</h1>
          <p>
            {{ isEnglish ? 'Find your weak spots with a past paper.' : '用一套真题，找到薄弱点。' }}
          </p>
        </div>
        <DiagnosticSurface />
      </header>
      <div class="tabs" role="group" :aria-label="t('选择考试')">
        <button
          v-for="type in exams"
          :key="type"
          type="button"
          :aria-pressed="exam === type"
          @click="exam = type"
        >
          {{ type }}
        </button>
      </div>
      <div class="heading">
        <h2>{{ t('选择年份') }}</h2>
        <span v-if="exam === 'ESAT'">{{
          isEnglish ? 'Maths 1 + two electives' : '数学 1 必选，另选两科'
        }}</span>
        <span v-else>{{ isEnglish ? 'Both papers required' : 'Paper 1 和 Paper 2 均必考' }}</span>
      </div>
      <div v-if="loading" class="state" role="status">
        {{ t('正在加载 {p0} 试卷年份...', { p0: exam }) }}
      </div>
      <div v-else-if="error" class="state" role="alert">
        {{ t(error) }}
        <AppButton type="text" @click="$emit('retry')">{{ t('重新加载') }}</AppButton>
      </div>
      <div v-else-if="!years.length" class="state">
        {{ isEnglish ? 'No papers available yet.' : '暂无可用诊断卷' }}
      </div>
      <template v-else>
        <ul id="diagnostic-years" ref="yearList">
          <li v-for="item in visibleYears" :key="item.year">
            <button type="button" class="year-card" aria-haspopup="dialog" @click="openYear(item)">
              <span class="cover" aria-hidden="true">
                <span>AceMock</span>
                <strong>{{ exam }} {{ item.year }}</strong>
                <small>Equivalent assessment</small>
              </span>
              <span class="details">
                <strong>{{ item.year }} {{ isEnglish ? 'diagnostic' : '年诊断卷' }}</strong>
                <span
                  v-if="auth.isLoggedIn && !locked(item)"
                  class="access progress"
                  :class="{
                    free: item.completedPaperCount && !item.inProgressPaperCount,
                    pending: item.inProgressPaperCount,
                  }"
                  >{{ t(status(item)) }}</span
                >
                <span v-else-if="item.freePaperCount" class="access free">{{ t('免费') }}</span>
                <span v-else class="access"
                  ><el-icon><Lock /></el-icon>{{ t('会员专享') }}</span
                >
              </span>
              <el-icon class="arrow"><Right /></el-icon>
            </button>
            <button
              v-if="auth.isLoggedIn && item.completedAttemptCount"
              type="button"
              class="history"
              @click="emit('history', item)"
            >
              {{ t('历史记录（{p0}）', { p0: item.completedAttemptCount })
              }}<el-icon><Right /></el-icon>
            </button>
          </li>
        </ul>
        <button
          v-if="years.length > pageSize"
          class="expand"
          type="button"
          aria-controls="diagnostic-years"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          {{
            expanded
              ? isEnglish
                ? 'Show fewer'
                : '收起'
              : isEnglish
                ? 'More years'
                : '展开更多年份'
          }}
          <el-icon><ArrowUp v-if="expanded" /><ArrowDown v-else /></el-icon>
        </button>
      </template>
      <p class="desktop-note">
        <el-icon><Monitor /></el-icon
        >{{ isEnglish ? 'Take the test on a computer.' : '请在电脑端开始答题' }}
      </p>
    </div>
    <el-drawer
      :model-value="!!selected"
      direction="btt"
      size="auto"
      class="diagnostic-sheet"
      :title="t('{p0} {p1} 年诊断卷', { p0: exam, p1: selected?.year })"
      @closed="selected = undefined"
    >
      <div class="sheet-body">
        <h3>{{ isEnglish ? 'Test structure' : '科目组合' }}</h3>
        <template v-if="exam === 'ESAT'">
          <div class="required">
            {{ t('数学 1') }}<span>{{ t('必选') }}</span>
          </div>
          <p>{{ isEnglish ? 'Choose two more subjects' : '以下任选两科' }}</p>
          <div class="subjects">
            <span v-for="subject in ['数学 2', '物理', '化学', '生物']" :key="subject">{{
              t(subject)
            }}</span>
          </div>
        </template>
        <template v-else>
          <p>{{ t('本次诊断包含两个必做 Paper。') }}</p>
          <div class="subjects"><span>Paper 1</span><span>Paper 2</span></div>
        </template>
        <h3>{{ isEnglish ? 'After the test' : '完成后可查看' }}</h3>
        <div class="outcomes">
          <span
            ><el-icon><DataAnalysis /></el-icon>{{ t('诊断报告') }}</span
          >
          <span
            ><el-icon><Notebook /></el-icon>{{ isEnglish ? 'Mistake review' : '错题回顾' }}</span
          >
        </div>
        <AppButton v-if="!auth.isLoggedIn" :icon="Right" icon-position="right" @click="login">{{
          isEnglish ? 'Sign in' : '登录账号'
        }}</AppButton>
        <template v-else-if="selected && locked(selected)">
          <AppButton v-if="hasDailyCard" @click="emit('upgrade', selected.year)">{{
            t('使用免费日卡')
          }}</AppButton>
          <AppButton @click="emit('purchase', selected.year)">{{ t('开通会员') }}</AppButton>
        </template>
        <p class="hint">{{ isEnglish ? 'Take the test on a computer.' : '正式答题请使用电脑' }}</p>
      </div>
    </el-drawer>
  </MobileLayout>
</template>

<style scoped src="./assessment.css"></style>
