<!-- 桌面首页：访客首屏、数据统计和产品介绍。登录后由学习概览接替首屏。 -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { AnnualPlan } from '@/constants/annualMembership'
import { t } from '@/locales'
import type { ActiveExamType } from '@/stores/auth'
import DesktopMarketingHero from './DesktopMarketingHero.vue'
import HomeDiagnosticIntro from './HomeDiagnosticIntro.vue'
import HomeLearningIntro from './HomeLearningIntro.vue'
import DesktopMockExamIntro from './DesktopMockExamIntro.vue'
import HomeMistakeIntro from './HomeMistakeIntro.vue'
import DesktopMembershipIntro from './DesktopMembershipIntro.vue'

defineProps<{ includeHero: boolean }>()
const emit = defineEmits<{
  navigate: [targetPath: string]
  'open-payment': [planId: AnnualPlan, examType?: ActiveExamType]
}>()

interface MarketingStatsCounts {
  diagnostic: number
  mockExam: number
  practice: number
  coverage: number
}

const STATS_ANIMATION_DURATION_MS = 900
const statsTargets: Readonly<MarketingStatsCounts> = {
  diagnostic: 15,
  mockExam: 30,
  practice: 5000,
  coverage: 100,
}
const statsSectionRef = ref<HTMLElement | null>(null)
const statsCounts = ref<MarketingStatsCounts>({
  diagnostic: 0,
  mockExam: 0,
  practice: 0,
  coverage: 0,
})
let statsObserver: IntersectionObserver | null = null
let statsAnimationFrame: number | null = null
let statsAnimationStarted = false
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

// 统计数字离开视口或组件销毁时停止当前帧，避免后台继续计算。
function cancelStatsAnimation(): void {
  if (statsAnimationFrame !== null) {
    window.cancelAnimationFrame(statsAnimationFrame)
    statsAnimationFrame = null
  }
}

// 统计数字结束动画或减少动效时一次写入最终值，避免逐项更新造成不同步。
function finishStatsAnimation(): void {
  cancelStatsAnimation()
  statsCounts.value = { ...statsTargets }
}

// 模块完全离开视口后归零，使用户下一次进入时可以重新看到增长过程。
function resetStatsAnimation(): void {
  cancelStatsAnimation()
  statsAnimationStarted = false
  statsCounts.value = {
    diagnostic: 0,
    mockExam: 0,
    practice: 0,
    coverage: 0,
  }
}

// 数据模块进入视口时快速从零增长到目标值，同一次可见期间只触发一遍。
function startStatsAnimation(): void {
  if (statsAnimationStarted) return
  statsAnimationStarted = true

  if (reducedMotion.matches) {
    finishStatsAnimation()
    return
  }

  const startedAt = performance.now()
  const updateCounts = (now: number): void => {
    const progress = Math.min((now - startedAt) / STATS_ANIMATION_DURATION_MS, 1)
    const easedProgress = 1 - Math.pow(1 - progress, 3)
    statsCounts.value = {
      diagnostic: Math.round(statsTargets.diagnostic * easedProgress),
      mockExam: Math.round(statsTargets.mockExam * easedProgress),
      practice: Math.round(statsTargets.practice * easedProgress),
      coverage: Math.round(statsTargets.coverage * easedProgress),
    }

    if (progress < 1) {
      statsAnimationFrame = window.requestAnimationFrame(updateCounts)
      return
    }
    statsAnimationFrame = null
    finishStatsAnimation()
  }
  statsAnimationFrame = window.requestAnimationFrame(updateCounts)
}

// 统计模块采用独立可见性观察器，只在用户真正看到该区域时播放数字动画。
function observeStatsSection(): void {
  const statsSection = statsSectionRef.value
  if (!statsSection) return
  if (!('IntersectionObserver' in window)) {
    startStatsAnimation()
    return
  }
  statsObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) {
        resetStatsAnimation()
        return
      }
      if (entry.intersectionRatio >= 0.35) startStatsAnimation()
    },
    { threshold: [0, 0.35] },
  )
  statsObserver.observe(statsSection)
}

// 用户在计数过程中开启减少动效时，直接显示最终统计值。
function handleMotionChange(event: MediaQueryListEvent) {
  if (event.matches && statsAnimationStarted) finishStatsAnimation()
}

onMounted(() => {
  reducedMotion.addEventListener('change', handleMotionChange)
  observeStatsSection()
})

onBeforeUnmount(() => {
  cancelStatsAnimation()
  statsObserver?.disconnect()
  reducedMotion.removeEventListener('change', handleMotionChange)
})
</script>

<template>
  <div class="home-marketing">
    <DesktopMarketingHero v-if="includeHero" @navigate="emit('navigate', $event)" />

    <section ref="statsSectionRef" class="home-stats-section" aria-labelledby="home-stats-title">
      <div class="home-page home-stats-inner">
        <header class="home-stats-heading">
          <p class="home-stats-kicker">{{ t('为什么选择AceMock') }}</p>
          <h2 id="home-stats-title">{{ t('从诊断到模考，每一道题都有解答') }}</h2>
        </header>

        <dl class="home-stats-grid">
          <div class="home-stat-item">
            <dd>
              <strong>{{ t(statsCounts.diagnostic) }}</strong
              ><span>{{ t('套') }}</span>
            </dd>
            <dt>{{ t('诊断测试卷') }}</dt>
          </div>
          <div class="home-stat-item">
            <dd>
              <strong>{{ t(statsCounts.mockExam) }}</strong
              ><span>+</span>
            </dd>
            <dt>{{ t('全真模考卷') }}</dt>
          </div>
          <div class="home-stat-item">
            <dd>
              <strong>{{ t(statsCounts.practice) }}</strong
              ><span>+</span>
            </dd>
            <dt>{{ t('原生练习题') }}</dt>
          </div>
          <div class="home-stat-item">
            <dd>
              <strong>{{ t(statsCounts.coverage) }}</strong
              ><span>%</span>
            </dd>
            <dt>{{ t('题目与模拟题解答覆盖') }}</dt>
          </div>
        </dl>

        <p class="home-stats-note"><i aria-hidden="true"></i>{{ t('内容数量仍在持续更新中') }}</p>
      </div>
    </section>

    <HomeDiagnosticIntro @navigate="emit('navigate', $event)" />
    <HomeLearningIntro @navigate="emit('navigate', $event)" />
    <DesktopMockExamIntro @navigate="emit('navigate', $event)" />
    <HomeMistakeIntro @navigate="emit('navigate', $event)" />
    <DesktopMembershipIntro
      @navigate="emit('navigate', $event)"
      @payment="(plan, exam) => emit('open-payment', plan, exam)"
    />
  </div>
</template>

<style scoped>
.home-marketing {
  overflow-x: clip;
  background-color: var(--home-paper);
}

.home-stats-section {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid rgba(23, 40, 57, 0.09);
  background: radial-gradient(circle at 50% 0, rgba(33, 140, 136, 0.07), transparent 42%), #f8fafb;
}

.home-stats-inner {
  padding-block: 58px 48px;
}

.home-stats-heading {
  text-align: center;
}

.home-stats-kicker {
  margin: 0 0 10px;
  color: var(--home-teal);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.home-stats-heading h2 {
  margin: 0;
  color: var(--home-ink);
  font-family: initial;
  font-size: clamp(25px, 2.4vw, 34px);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.035em;
}

.home-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 38px 0 0;
}

.home-stat-item {
  min-width: 0;
  margin: 0;
  padding: 0 28px;
  border-left: 1px solid rgba(23, 40, 57, 0.12);
  text-align: center;
}

.home-stat-item:first-child {
  border-left: 0;
}

.home-stat-item dd {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 5px;
  margin: 0;
  color: var(--home-ink);
  font-variant-numeric: tabular-nums;
  line-height: 0.88;
}

.home-stat-item dd strong {
  font-family: initial;
  font-size: clamp(48px, 5vw, 68px);
  font-weight: 650;
  letter-spacing: -0.06em;
}

.home-stat-item dd span {
  padding-bottom: 6px;
  color: inherit;
  font-size: 20px;
  font-weight: 750;
}

.home-stat-item dt {
  margin-top: 17px;
  color: #435064;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.home-stats-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 31px 0 0;
  color: var(--home-quiet);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.home-stats-note i {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--home-teal);
  box-shadow: 0 0 0 5px rgba(33, 140, 136, 0.1);
}
</style>
