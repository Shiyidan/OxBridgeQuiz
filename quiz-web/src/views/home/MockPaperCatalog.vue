<!-- 首页模考目录，桌面与手机共用试卷概览、卷型切换和循环滚动。 -->
<script setup lang="ts">
import { t, useSiteLocale } from '@/locales'

import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Clock, Document, Reading, TopRight } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import { getMockExamModuleCatalogData, type MockExamModuleItem } from '@/api/mockExams'
import type { ActiveExamType } from '@/stores/auth'

defineProps<{ mobile?: boolean }>()
const emit = defineEmits<{ navigate: [path: string] }>()
const { isEnglish } = useSiteLocale()
const section = ref<HTMLElement | null>(null)
const scrollArea = ref<HTMLElement | null>(null)
const firstList = ref<HTMLElement | null>(null)
const visible = ref(false)
const single = ref(false)
const modules = ref<MockExamModuleItem[]>([])
const loading = ref(false)
const failed = ref(false)

// 两种考试交替展示，数量较多的一侧按原顺序继续排完。
function interleave<T>(esat: T[], tmua: T[]) {
  const items: T[] = []
  for (let i = 0; i < Math.max(esat.length, tmua.length); i++) {
    if (i < esat.length) items.push(esat[i]!)
    if (i < tmua.length) items.push(tmua[i]!)
  }
  return items
}

// 单项目录按考试分页，保留模考中心的发布顺序。
async function fetchModules(examType: ActiveExamType) {
  const items: MockExamModuleItem[] = []
  let page = 1
  while (true) {
    const data = await getMockExamModuleCatalogData({ examType, page, pageSize: 50 })
    items.push(...data.list)
    if (!data.pagination.hasNext) return items
    page++
  }
}

// 首次切到单项时并行读取两个目录，切回套卷不打断正在进行的请求。
async function loadModules() {
  if (loading.value || modules.value.length) return
  failed.value = false
  loading.value = true
  try {
    const [esat, tmua] = await Promise.all([fetchModules('ESAT'), fetchModules('TMUA')])
    modules.value = interleave(esat, tmua)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

watch(single, (active) => {
  if (active) void loadModules()
})

// 首页独立展示固定试卷概览；数量、题量与时长不依赖模考中心目录。
const displayProfiles = {
  ESAT: { count: 6, totalQuestions: 81, durationSeconds: 7200 },
  TMUA: { count: 11, totalQuestions: 40, durationSeconds: 9000 },
} satisfies Record<
  ActiveExamType,
  { count: number; totalQuestions: number; durationSeconds: number }
>
// 套卷编号只用于首页展示。
function fullPapers(examType: ActiveExamType) {
  const profile = displayProfiles[examType]
  return Array.from({ length: profile.count }, (_, index) => ({
    examType,
    id: 'home-' + examType + '-' + (index + 1),
    sequenceNo: String(index + 1).padStart(3, '0'),
    totalQuestions: profile.totalQuestions,
    durationSeconds: profile.durationSeconds,
  }))
}
const suites = interleave(fullPapers('ESAT'), fullPapers('TMUA'))
// 当前分类决定滚动内容，两类列表都包含 ESAT 和 TMUA。
const papers = computed(() => (single.value ? modules.value : suites))
let observer: IntersectionObserver | null = null
let frame: number | null = null
let lastTime: number | null = null
let offset = 0
let lastWritten = 0
let hovered = false
let focused = false
let touching = false
let resumeTimer: number | undefined
let motionPreference: MediaQueryList | null = null

// 固定编号随全局语言展示对应卷名。
function paperTitle(paper: (typeof papers.value)[number]) {
  if ('title' in paper) return t(paper.title)
  return isEnglish.value
    ? paper.examType + ' Mock Paper No.' + paper.sequenceNo
    : paper.examType + ' 模拟卷 No.' + paper.sequenceNo
}
// 副本衔接列表尾部，以每秒 14px 匀速向上滚动；保留小数位移避免低速舍入停滞。
function advanceFrame(time: number) {
  const area = scrollArea.value
  const distance = (firstList.value?.offsetHeight || 0) + 10
  if (area && firstList.value) {
    if (Math.abs(area.scrollTop - lastWritten) > 1) offset = area.scrollTop
    if (lastTime !== null) offset += (Math.min(time - lastTime, 80) / 1000) * 14
    offset %= distance
    area.scrollTop = offset
    lastWritten = area.scrollTop
  }
  lastTime = time
  frame = window.requestAnimationFrame(advanceFrame)
}

// 阅读、离屏、后台标签页及减少动态效果时暂停，恢复后从原位置继续。
function syncPlayback() {
  if (frame !== null) window.cancelAnimationFrame(frame)
  frame = null
  lastTime = null
  if (
    !scrollArea.value ||
    papers.value.length <= 3 ||
    hovered ||
    focused ||
    touching ||
    resumeTimer !== undefined ||
    !visible.value ||
    motionPreference?.matches ||
    document.visibilityState !== 'visible'
  )
    return
  offset = scrollArea.value.scrollTop
  lastWritten = offset
  frame = window.requestAnimationFrame(advanceFrame)
}

// 鼠标阅读时允许手动滚动，移出后继续循环。
function setHovered(value: boolean) {
  hovered = value
  syncPlayback()
}

// 手指按住时暂停，保留浏览器原生滑动。
function pauseForTouch() {
  touching = true
  syncPlayback()
}

// 等惯性滚动结束再继续轮播，避免手动翻阅时列表跳回。
function resumeAfterTouch() {
  touching = false
  window.clearTimeout(resumeTimer)
  resumeTimer = window.setTimeout(() => {
    resumeTimer = undefined
    syncPlayback()
  }, 1200)
}

// 键盘进入列表后暂停自动位移，触屏点击不会长期锁住播放。
function handleFocusIn() {
  focused = Boolean(scrollArea.value?.matches(':focus-visible'))
  syncPlayback()
}

// 焦点真正离开滚动区才恢复播放。
function handleFocusOut(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && scrollArea.value?.contains(event.relatedTarget)) return
  focused = false
  syncPlayback()
}

// 切换考试会重建滚动区域，清除上一列表的暂停及位移状态。
watch(
  scrollArea,
  () => {
    window.clearTimeout(resumeTimer)
    resumeTimer = undefined
    touching = false
    hovered = window.matchMedia('(hover: hover)').matches && !!scrollArea.value?.matches(':hover')
    focused = scrollArea.value?.contains(document.activeElement) || false
    syncPlayback()
  },
  { flush: 'post' },
)
// 展示时长以秒配置，统一换算为小时和分钟。
function formatDuration(seconds: number) {
  const minutes = Math.max(0, Math.round(seconds / 60))
  if (minutes < 60) return t('{p0} 分钟', { p0: t(minutes) })
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest
    ? t('{p0} 小时 {p1} 分钟', { p0: t(hours), p1: t(rest) })
    : t('{p0} 小时', { p0: t(hours) })
}

// 进入所选卷型，保留用户当前的考试偏好。
function enterMockExam() {
  emit('navigate', single.value ? '/mock-exams?tab=modules' : '/mock-exams')
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionPreference.addEventListener('change', syncPlayback)
  document.addEventListener('visibilitychange', syncPlayback)
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = Boolean(entry?.isIntersecting)
      syncPlayback()
    },
    { threshold: 0 },
  )
  if (section.value) observer.observe(section.value)
})
onBeforeUnmount(() => {
  window.clearTimeout(resumeTimer)
  if (frame !== null) window.cancelAnimationFrame(frame)
  motionPreference?.removeEventListener('change', syncPlayback)
  document.removeEventListener('visibilitychange', syncPlayback)
  observer?.disconnect()
})
</script>

<template>
  <div ref="section" class="mock-paper" :class="{ mobile }">
    <div class="mode-tabs">
      <button type="button" :aria-pressed="!single" @click="single = false">
        {{ t('模拟套卷') }}
      </button>
      <button type="button" :aria-pressed="single" @click="single = true">
        {{ t('单项模考') }}
      </button>
      <span v-if="!mobile && !single" class="catalog-count"
        >{{ t('共') }}{{ t(papers.length) }}{{ isEnglish ? ' ' : '' }}{{ t('套试卷') }}</span
      >
    </div>
    <div v-if="!papers.length" class="paper-content catalog-state" role="status">
      <span v-if="loading">{{ t('正在加载 {p0} 单项模考', { p0: 'ESAT / TMUA' }) }}</span>
      <template v-else-if="failed">
        {{ t('单项模考暂时无法加载') }}
        <AppButton type="text" @click="loadModules">{{ t('重试') }}</AppButton>
      </template>
      <span v-else>{{ t('暂无可用单项模考') }}</span>
    </div>
    <div
      v-else
      :key="single ? 'modules' : 'suites'"
      ref="scrollArea"
      class="paper-content"
      role="region"
      tabindex="0"
      :aria-label="t('{p0}全部模拟试卷，可上下滚动查看', { p0: 'ESAT / TMUA' })"
      @pointerenter="$event.pointerType === 'mouse' && setHovered(true)"
      @pointerleave="$event.pointerType === 'mouse' && setHovered(false)"
      @touchstart.passive="pauseForTouch"
      @touchend.passive="resumeAfterTouch"
      @touchcancel.passive="resumeAfterTouch"
      @scroll.passive="!touching && resumeTimer !== undefined && resumeAfterTouch()"
      @focusin="handleFocusIn"
      @focusout="handleFocusOut"
    >
      <ul
        v-for="listCopy in papers.length > 3 ? 2 : 1"
        :key="listCopy"
        :ref="
          (element) => {
            if (listCopy === 1) firstList = element as HTMLElement | null
          }
        "
        class="paper-list"
        :aria-label="listCopy === 1 ? t('{p0}模拟试卷列表', { p0: 'ESAT / TMUA' }) : undefined"
        :aria-hidden="listCopy === 2 ? true : undefined"
        :inert="listCopy === 2 ? true : undefined"
      >
        <li v-for="paper in papers" :key="paper.id" class="paper-row">
          <span class="paper-icon" aria-hidden="true"><Document /></span>
          <div class="paper-details">
            <h3>{{ paperTitle(paper) }}</h3>
            <div class="paper-meta">
              <span
                ><Document aria-hidden="true" />{{
                  t('{p0} 题', { p0: paper.totalQuestions })
                }}</span
              >
              <span
                ><Clock aria-hidden="true" />{{ t(formatDuration(paper.durationSeconds)) }}</span
              >
              <span class="paper-subjects"
                ><Reading aria-hidden="true" />{{
                  t(
                    'label' in paper
                      ? paper.label
                      : paper.examType === 'ESAT'
                        ? '数学1 + 两门选考科目'
                        : 'Paper 1 · Paper 2',
                  )
                }}</span
              >
            </div>
          </div>
        </li>
      </ul>
    </div>
    <AppButton class="mock-start" :icon="TopRight" icon-position="right" @click="enterMockExam">{{
      t(mobile ? '进入模考中心' : '选卷，开始模考')
    }}</AppButton>
  </div>
</template>

<style scoped>
.mock-paper {
  --paper-row-height: 96px;
  --paper-list-height: calc(var(--paper-row-height) * 3 + 20px);
  position: relative;
  padding: 30px;
  border: 1px solid #fff;
  border-radius: 17px;
  background: #ffffffed;
  box-shadow: 0 10px 35px #5486ba0a;
}
.mode-tabs {
  display: flex;
  gap: 22px;
  align-items: center;
  border-bottom: 1px solid #e4edf7;
}
.mode-tabs button {
  padding: 10px 0;
  background: transparent;
  border: 0;
  border-bottom: 2px solid transparent;
  color: #60748b;
  font-size: 14px;
  cursor: pointer;
}
.mode-tabs button[aria-pressed='true'] {
  color: #17252e;
  border-color: #b6e932;
  font-weight: 700;
}
.catalog-state {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #60748b;
  font-size: 14px;
}
.catalog-count {
  margin-left: auto;
  font-size: 12px;
  color: #7c91a5;
}
.paper-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-auto-rows: minmax(var(--paper-row-height), max-content);
  align-content: start;
  gap: 10px;
}
.paper-list + .paper-list {
  margin-top: 10px;
}
.paper-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid #e4edf7;
  border-radius: 10px;
  background: linear-gradient(110deg, #f5f9ff, #fff 80%);
}
.paper-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 42px;
  flex-shrink: 0;
  color: #75a7dd;
  background: #eaf3ff;
  border-radius: 7px;
}
.paper-icon svg {
  width: 21px;
  height: 21px;
}
.paper-details {
  min-width: 0;
  flex: 1;
}
.paper-details h3 {
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.paper-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 7px;
  font-size: 11px;
  line-height: 1.6;
  color: #71869b;
}
.paper-meta > span {
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}
.paper-meta > .paper-subjects {
  white-space: normal;
}
.paper-meta svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}
.mock-start.app-button.el-button {
  width: 100%;
  --app-button-bg: #17252e;
  --app-button-border: #17252e;
}
.mock-start :deep(.el-icon) {
  color: #d5ef83;
}
.paper-content {
  height: var(--paper-list-height);
  margin: 22px 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-width: none;
  animation: paper-in 0.25s ease-out;
}
.paper-content::-webkit-scrollbar {
  display: none;
}
.paper-content:focus-visible {
  outline: 2px solid #75a7dd;
  outline-offset: 4px;
  border-radius: 10px;
}
@keyframes paper-in {
  from {
    opacity: 0.4;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (max-width: 1100px) {
  .mock-paper {
    padding: 24px;
  }
}
.mock-paper.mobile {
  --paper-row-height: 104px;
  margin-top: 20px;
  padding: 14px;
  border-color: var(--mobile-line);
  border-radius: 16px;
}
.mobile .paper-content {
  margin: 14px 0;
  overscroll-behavior-y: auto;
}
.mobile .paper-row {
  padding: 10px;
  gap: 10px;
}
.mobile .paper-icon {
  width: 30px;
  height: 36px;
}
.mobile .paper-meta {
  margin-top: 4px;
  gap: 3px 14px;
  font-size: 12px;
  color: var(--mobile-muted);
}
.mobile .paper-subjects {
  flex-basis: 100%;
}
.mobile .mock-start {
  min-height: 44px;
}
@media (prefers-reduced-motion: reduce) {
  .paper-list + .paper-list {
    display: none;
  }
  .paper-content {
    animation: none;
  }
}
</style>
