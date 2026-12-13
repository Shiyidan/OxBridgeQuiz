<!-- 未登录诊断页：串联真实年份目录、试答和诊断报告。 -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import {
  ArrowDown,
  ArrowUp,
  Bottom,
  Lock,
  Right,
  Tickets,
  Timer,
  DataAnalysis,
} from '@element-plus/icons-vue'
import type { AssessmentYearSummary } from '@/api/papers'
import AppButton from '@/components/AppButton.vue'
import GuestExamSwitcher from '@/components/GuestExamSwitcher.vue'
import { t, translateDiagnosticError } from '@/locales'
import { useAuthStore } from '@/stores/auth'
import DiagnosticLandscape from './DiagnosticLandscape.vue'
import DiagnosticTrial from './DiagnosticTrial.vue'
import DiagnosticReportStory from './DiagnosticReportStory.vue'

const props = defineProps<{
  years: AssessmentYearSummary[]
  loading: boolean
  error: string
  targetYear: number | null
}>()
const emit = defineEmits<{ select: [item: AssessmentYearSummary]; retry: [] }>()
const auth = useAuthStore()
const expanded = ref(false)
const catalogue = ref<HTMLElement>()
const trial = ref<HTMLElement>()
const report = ref<HTMLElement>()
const shelfSize = 3

// 保持后台的年份顺序，切换考试后先展示最新一排。
const visibleYears = computed(() =>
  expanded.value ? props.years : props.years.slice(0, shelfSize),
)
watch(
  () => auth.activeExamType,
  () => {
    expanded.value = false
  },
)

// 带年份的分享链接也能定位折叠区中的试卷，不会直接开始考试。
watch(
  () => props.years,
  async (years) => {
    const index = years.findIndex((item) => item.year === props.targetYear)
    if (index < 0) return
    expanded.value = index >= shelfSize
    await nextTick()
    catalogue.value?.querySelector('[data-target]')?.scrollIntoView({ block: 'center' })
  },
  { immediate: true },
)

// 页内入口只移动阅读位置，键盘用户也能直接继续操作目标区。
function explore(section: HTMLElement | undefined) {
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
</script>

<template>
  <div class="diagnostic-tour">
    <header class="intro">
      <svg class="waves" viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="#fff" stroke-width="1.3">
          <path
            v-for="n in 29"
            :key="n"
            :d="
              'M-10 ' +
              (104 + n * 13) +
              ' C 420 ' +
              (670 - n * 6) +
              ' 1040 ' +
              (230 + n * 19) +
              ' 1450 ' +
              (10 + n * 11)
            "
            :opacity="0.15 + n * 0.013"
          />
        </g>
      </svg>
      <div class="tour-width intro-layout">
        <div class="intro-copy">
          <p class="kicker">ESAT <span>/</span> TMUA {{ t('诊断测试') }}</p>
          <h1>
            {{ t('先找准失分点，') }}<br /><em>{{ t('再决定怎么练。') }}</em>
          </h1>
          <p class="lead">
            {{
              t(
                '用一套历年真题，把答错的题、花掉的时间和背后的知识点联系起来。看清哪里值得多花时间，哪里可以换种解法。',
              )
            }}
          </p>
          <div class="intro-actions">
            <AppButton
              class="tour-action"
              size="large"
              :icon="Right"
              icon-position="right"
              @click="explore(catalogue)"
              >{{ t('选择诊断卷') }}</AppButton
            >
            <AppButton
              type="secondary"
              size="large"
              :icon="Bottom"
              icon-position="right"
              @click="explore(trial)"
              >{{ t('先试答 3 题') }}</AppButton
            >
          </div>
        </div>
        <DiagnosticLandscape />
        <nav class="journey" :aria-label="t('诊断流程')">
          <button type="button" @click="explore(catalogue)">
            <Tickets />{{ t('历年诊断卷') }}
          </button>
          <button type="button" @click="explore(trial)"><Timer />{{ t('在线答题') }}</button>
          <button type="button" @click="explore(report)">
            <DataAnalysis />{{ t('诊断报告') }}
          </button>
        </nav>
      </div>
    </header>

    <section
      ref="catalogue"
      class="tour-width catalogue"
      tabindex="-1"
      aria-labelledby="paper-heading"
    >
      <header class="catalogue-heading">
        <div>
          <p class="eyebrow">01 <span>/</span> {{ t('历年诊断卷') }}</p>
          <h2 id="paper-heading">{{ t('从你要考的科目开始') }}</h2>
          <p class="section-note">
            {{
              auth.activeExamType === 'ESAT'
                ? t('ESAT 按备考目标匹配数学 1 和另外两科。选定年份，一次测完自己的科目组合。')
                : t('TMUA 分卷考查数学应用和数学推理。对比两卷的表现，分清该补计算还是推理。')
            }}
          </p>
        </div>
        <GuestExamSwitcher />
      </header>
      <div
        v-if="loading"
        class="shelf"
        role="status"
        :aria-label="t('正在加载 {p0} 试卷年份...', { p0: auth.activeExamType })"
      >
        <el-skeleton v-for="number in shelfSize" :key="number">
          <template #template><el-skeleton-item class="cover" /></template>
        </el-skeleton>
      </div>
      <div v-else-if="error" class="catalogue-state" role="alert">
        {{ translateDiagnosticError(error) }}
        <AppButton type="secondary" size="small" @click="emit('retry')">{{
          t('重新加载')
        }}</AppButton>
      </div>
      <p v-else-if="!years.length" class="catalogue-state" role="status">
        {{ t('暂无可用诊断卷，请切换考试查看。') }}
      </p>
      <template v-else>
        <ul id="diagnostic-papers" class="shelf">
          <li v-for="item in visibleYears" :key="item.year">
            <button
              class="paper"
              type="button"
              :data-target="targetYear === item.year ? '' : undefined"
              :aria-label="
                t('{p0} {p1} 年诊断卷', { p0: auth.activeExamType, p1: item.year }) +
                ' · ' +
                t(item.freePaperCount ? '免费' : '会员专享')
              "
              @click="emit('select', item)"
            >
              <span class="cover" aria-hidden="true">
                <span class="edition">{{ auth.activeExamType }}</span>
                <strong>{{ item.year }}</strong>
                <small>DIAGNOSTIC PAPER</small>
                <svg viewBox="0 0 200 160" fill="none" stroke="currentColor" stroke-width=".85">
                  <ellipse
                    v-for="ring in 34"
                    :key="ring"
                    cx="110"
                    cy="80"
                    rx="96"
                    ry="43"
                    :transform="
                      'rotate(' +
                      (ring * 3 + item.year * 37) +
                      ' 110 80) translate(' +
                      ring * 0.9 +
                      ' 0)'
                    "
                  />
                </svg>
              </span>
              <span class="paper-label">
                <b>{{ t('{p0} {p1} 年诊断卷', { p0: auth.activeExamType, p1: item.year }) }}</b>
                <span class="tier" :class="{ free: item.freePaperCount }">
                  <Lock v-if="!item.freePaperCount" aria-hidden="true" />
                  {{ t(item.freePaperCount ? '免费' : '会员专享') }}
                </span>
                <Right class="paper-arrow" aria-hidden="true" />
              </span>
            </button>
          </li>
        </ul>
        <div class="catalogue-footer">
          <span>{{ t('正式测试需登录，请在电脑上作答。') }}</span>
          <AppButton
            v-if="years.length > shelfSize"
            type="text"
            size="small"
            :icon="expanded ? ArrowUp : ArrowDown"
            icon-position="right"
            aria-controls="diagnostic-papers"
            :aria-expanded="expanded"
            @click="expanded = !expanded"
            >{{ expanded ? t('收起') : t('查看全部 {p0} 个年份', { p0: years.length }) }}</AppButton
          >
        </div>
      </template>
    </section>

    <section ref="trial" class="trial" tabindex="-1" aria-labelledby="trial-heading">
      <div class="tour-width feature-layout">
        <div class="feature-copy">
          <p class="eyebrow">02 <span>/</span> {{ t('在线答题') }}</p>
          <h2 id="trial-heading">
            {{ t('会做的题，') }}<br /><em>{{ t('考场上来得及吗？') }}</em>
          </h2>
          <p>
            {{
              t(
                '从 2022 年 ESAT 诊断卷中挑选了三道题。切换科目，试试几何推理、电路分析和遗传概率。正式测试按科目计时，难题可以先跳过，留到本科目结束前再检查。',
              )
            }}
          </p>
          <p class="trial-note">
            {{ t('无需登录，试答不限时。可切换中英文，答完查看解析。') }}
          </p>
          <AppButton
            type="text"
            class="report-link"
            :icon="Bottom"
            icon-position="right"
            @click="explore(report)"
            >{{ t('了解诊断报告') }}</AppButton
          >
        </div>
        <DiagnosticTrial />
      </div>
    </section>

    <section ref="report" class="tour-width report" tabindex="-1" aria-labelledby="report-heading">
      <header>
        <p class="eyebrow">03 <span>/</span> {{ t('诊断报告') }}</p>
        <h2 id="report-heading">
          {{ t('交卷后，') }}<em>{{ t('先练什么？') }}</em>
        </h2>
        <p class="section-note">
          {{
            auth.activeExamType === 'ESAT'
              ? t(
                  '如果数学 2 的 11 道题答对了 9 道，剩下的两道为什么丢分？沿着这份答卷，找出下一次练习的重点。',
                )
              : t(
                  '如果 Paper 1 的 20 道题答对了 15 道，先补哪一块最有帮助？从失分分布和逐题用时看起。',
                )
          }}
        </p>
      </header>
      <DiagnosticReportStory :exam="auth.activeExamType" />
      <div class="next-step">
        <h2>{{ t('下一次练习，从哪里开始？') }}</h2>
        <AppButton
          class="tour-action"
          :icon="Right"
          icon-position="right"
          @click="explore(catalogue)"
          >{{ t('选择诊断卷') }}</AppButton
        >
      </div>
    </section>
  </div>
</template>

<style scoped>
.diagnostic-tour {
  --ink: #101d38;
  --muted: #475b78;
  --blue: #2f55ea;
  --line: #dce6f0;
  --paper: #f3f7fc;
  color: var(--ink);
  background: #fff;
}
.tour-width {
  width: var(--fluid-shell-width);
  margin: auto;
}
section {
  scroll-margin-top: var(--nav-height);
  outline: 0;
}
h1,
h2,
h3,
p,
ul {
  margin: 0;
}
.intro {
  overflow: hidden;
  position: relative;
  isolation: isolate;
  background:
    radial-gradient(ellipse 38% 65% at 9% 16%, #ffffffba, transparent),
    radial-gradient(ellipse 55% 120% at 52% 106%, #ffffff 0%, #ffffff80 48%, transparent 82%),
    radial-gradient(ellipse 44% 82% at 90% 78%, #9dccff, transparent),
    linear-gradient(116deg, #e3eeff, #f3f7ff 40%, #d2ddff 82%, #c3cfff);
}
.waves {
  position: absolute;
  bottom: -8%;
  width: 100%;
  height: 70%;
  z-index: -1;
  mask-image: linear-gradient(to top, black 55%, transparent);
}
.intro-layout {
  display: grid;
  grid-template-columns: 49% 51%;
  grid-template-rows: auto auto;
  align-content: center;
  align-items: center;
  min-height: clamp(560px, 74svh, 700px);
  padding: 60px 0 72px;
}
.intro-copy {
  align-self: end;
}
.intro-layout .scene {
  grid-area: 1 / 2 / span 2 / 3;
}
.kicker,
.eyebrow {
  color: var(--blue);
  font-size: 18px;
  font-weight: 650;
  letter-spacing: 0.02em;
}
.kicker span,
.eyebrow span {
  opacity: 0.5;
  font-weight: 400;
  margin: 0 3px;
}
h1 {
  margin: 18px 0;
  font-size: clamp(40px, 3.2vw, 48px);
  letter-spacing: -0.048em;
  font-weight: 800;
  line-height: 1.23;
}
em {
  font-style: normal;
  font-weight: inherit;
  background: linear-gradient(108deg, #213cd2, #2d66ff 70%, #4186fe);
  background-clip: text;
  color: transparent;
}
.lead,
.section-note,
.feature-copy > p:not(.eyebrow) {
  color: var(--muted);
  font-size: 17px;
  line-height: 1.92;
}
.lead {
  font-size: 15px;
  max-width: 430px;
}
.intro-actions,
.next-step,
.catalogue-heading,
.catalogue-footer,
.journey {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.intro-actions {
  justify-content: flex-start;
  margin-top: 32px;
  gap: 14px;
}
.tour-action.app-button.el-button,
.intro-actions .app-button.el-button {
  min-height: 50px;
  font-size: 16px;
  border-radius: var(--radius-md);
  padding: 0 25px;
}
.intro-actions .app-button.el-button {
  font-size: 14px;
}
.tour-action.app-button.el-button {
  --app-button-bg: linear-gradient(110deg, #304af0, #246bfa);
  --app-button-border: transparent;
  --app-button-hover-bg: #203cdf;
  --app-button-hover-border: #203cdf;
  box-shadow: 0 9px 22px -6px #2f5bff82;
  background: var(--app-button-bg);
}
.tour-action.app-button.el-button:hover {
  background: var(--app-button-hover-bg);
  transform: translateY(-2px);
}
.intro-actions .app-button--secondary.el-button {
  color: var(--ink);
  background: #ffffffd6;
  border-color: white;
  box-shadow: 0 3px 16px #283e810d;
}
.intro-actions .app-button--secondary.el-button:hover {
  color: var(--blue);
}
.journey {
  justify-content: flex-start;
  gap: 0;
  margin-top: 42px;
  align-self: start;
}
.journey button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 22px;
  background: none;
  border: 0;
  font: inherit;
  cursor: pointer;
  font-weight: 600;
  color: var(--ink);
  font-size: 13px;
}
.journey button:first-child {
  padding-left: 0;
}
.journey button + button {
  border-left: 1px solid #afc5eb;
}
.journey svg {
  width: 20px;
  color: var(--blue);
}
.journey button:hover {
  color: var(--blue);
}
h2 {
  margin-top: 14px;
  font-size: clamp(36px, 3vw, 46px);
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.34;
}
.catalogue {
  padding: 82px 0;
}
.section-note {
  margin: 14px 0 0;
  max-width: 760px;
}
.catalogue-heading :deep(.guest-exams) {
  --el-color-primary: var(--ink);
  padding: 4px;
  border-radius: 10px;
  background: #edf2f7;
}
.catalogue-heading :deep(.el-radio-button__inner) {
  min-width: 98px;
  border: 0;
  border-radius: 7px;
  padding: 12px 18px;
  background: transparent;
  box-shadow: none;
  font-size: 14px;
  color: var(--muted);
}
.catalogue-heading :deep(.is-active .el-radio-button__inner) {
  background: var(--ink);
  color: white;
}
.shelf {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  list-style: none;
  gap: 28px 26px;
  padding: 0;
  margin-top: 38px;
}
.paper {
  display: block;
  text-align: left;
  width: 100%;
  padding: 0;
  border: none;
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
  border-radius: 10px;
}
.paper:focus-visible,
.paper[data-target] {
  outline: 2px solid var(--blue);
  outline-offset: 6px;
}
.cover {
  display: flex;
  position: relative;
  flex-direction: column;
  align-items: flex-start;
  overflow: hidden;
  justify-content: center;
  isolation: isolate;
  height: 170px;
  padding-left: 34px;
  background: linear-gradient(116deg, #162c52, #234b85);
  border-radius: 5px 12px 12px 5px;
  box-shadow:
    0 2px 0 #fff,
    0 4px 0 #d3dfea,
    0 9px 17px -8px #17325038;
  color: white;
  transition: transform 0.22s ease;
}
.cover::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 12px;
  width: 1px;
  background: #ffffff47;
  box-shadow: 2px 0 #162d564a;
}
.cover svg {
  position: absolute;
  right: -4%;
  width: 60%;
  color: var(--cover-art, #84c2ff);
  z-index: -1;
}
.shelf li:nth-child(3n + 2) .cover {
  background: linear-gradient(116deg, #204fc4, #3878ec);
  --cover-art: #bde7ff;
}
.shelf li:nth-child(3n) .cover {
  background: linear-gradient(116deg, #125457, #147a80);
  --cover-art: #7bf1dc;
}
.cover strong {
  font-size: 44px;
  font-weight: 600;
  line-height: 1.22;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
.cover small,
.edition {
  font-size: 10px;
  letter-spacing: 0.13em;
  font-weight: 550;
}
.edition {
  font-size: 14px;
  letter-spacing: 0.08em;
}
.paper-label,
.tier {
  display: flex;
  align-items: center;
  gap: 10px;
}
.paper-label {
  padding-top: 20px;
}
.paper-label b {
  font-size: 16px;
  font-weight: 600;
}
.tier {
  color: var(--muted);
  font-size: 12px;
  gap: 4px;
}
.tier svg {
  width: 14px;
}
.free {
  color: #077468;
  background: #e6f8f2;
  padding: 2px 8px;
  border-radius: 5px;
  font-weight: 550;
}
.paper-arrow {
  width: 19px;
  margin-left: auto;
  color: var(--muted);
}
.paper:hover .cover {
  transform: translateY(-4px);
}
.paper:hover .paper-label,
.paper:hover .paper-arrow {
  color: var(--blue);
}
.catalogue-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 190px;
  color: var(--muted);
}
.catalogue-footer {
  color: var(--muted);
  font-size: 13px;
  margin-top: 22px;
}
.catalogue-footer .app-button {
  padding-right: 0;
}
.trial {
  background: radial-gradient(ellipse at top right, #dceaff, transparent 70%), #f2f6ff;
  padding: 64px 0;
}
.feature-layout {
  display: grid;
  grid-template-columns: minmax(0, 2.1fr) minmax(0, 1fr);
  align-items: center;
  gap: 5%;
}
.feature-layout .feature-copy {
  grid-column: 2;
  grid-row: 1;
}
.feature-copy > p:not(.eyebrow) {
  margin-top: 20px;
}
.feature-copy > p.trial-note {
  font-size: 14px;
  margin-top: 14px;
}
.report-link.app-button.el-button {
  --app-button-color: var(--blue);
  padding: 0;
  margin-top: 20px;
}
.report {
  padding: 96px 0 72px;
}
.report header {
  margin-bottom: 48px;
  text-align: center;
}
.report .section-note {
  margin-inline: auto;
  text-wrap: balance;
}
.next-step {
  flex-direction: column;
  margin-top: 88px;
  padding: 52px 24px;
  text-align: center;
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 38% 115%, #fff, transparent 65%),
    linear-gradient(116deg, #d8e9ff, #e8edff 49%, #c9dbff);
}
.next-step h2 {
  margin: 0;
  font-size: 32px;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .catalogue-heading,
    .trial .feature-layout,
    .report > *,
    .shelf li {
      animation: enter both ease-out;
      animation-timeline: view();
      animation-range: entry 0% entry 35%;
    }
    @keyframes enter {
      from {
        opacity: 0.15;
        translate: 0 34px;
      }
    }
  }
}
@media (max-width: 860px) {
  .tour-width {
    width: auto;
    margin: 0 var(--mobile-inset);
  }
  section {
    scroll-margin-top: var(--mobile-header);
  }
  .intro-layout {
    min-height: 0;
    padding: 52px 0;
    grid-template-columns: 53% 47%;
  }
  h1 {
    font-size: clamp(30px, 4.3vw, 36px);
    margin: 16px 0;
  }
  h2 {
    font-size: 30px;
    margin-top: 8px;
  }
  .eyebrow {
    font-size: 15px;
  }
  .lead,
  .section-note,
  .feature-copy > p:not(.eyebrow) {
    font-size: 15px;
    line-height: 1.75;
  }
  .kicker,
  .lead {
    font-size: 14px;
  }
  .intro-actions {
    gap: 10px;
    margin-top: 22px;
    flex-wrap: wrap;
  }
  .intro-actions .app-button.el-button {
    padding-inline: 16px;
    min-height: 44px;
    height: 44px;
  }
  .journey {
    grid-column: span 2;
    justify-content: center;
    margin-top: 32px;
  }
  .journey button {
    padding: 0 16px;
  }
  .catalogue {
    padding: 48px 0;
  }
  .catalogue-heading {
    flex-wrap: wrap;
    gap: 18px;
  }
  .catalogue-heading :deep(.el-radio-button__inner) {
    min-width: 84px;
  }
  .shelf {
    grid-template-columns: 1fr;
    gap: 0;
    margin-top: 14px;
  }
  .paper {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
    border-radius: 0;
  }
  .paper-label {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr auto;
    padding: 0;
    gap: 6px;
  }
  .paper-label b {
    font-size: 15px;
  }
  .tier {
    justify-self: start;
  }
  .cover {
    height: 72px;
    width: 114px;
    padding-left: 12px;
  }
  .cover::before {
    left: 4px;
  }
  .cover strong {
    font-size: 19px;
  }
  .cover small {
    display: none;
  }
  .cover svg {
    width: 58%;
  }
  .edition {
    font-size: 10px;
  }
  .paper-arrow {
    grid-area: 1 / 2 / span 2 / 3;
  }
  .catalogue-footer {
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 14px;
  }
  .catalogue-footer .app-button {
    padding: 0;
    min-height: 40px;
  }
  .feature-layout {
    display: block;
  }
  .feature-copy > p:not(.eyebrow) {
    margin-top: 12px;
  }
  .feature-copy > p.trial-note {
    font-size: 13px;
  }
  .report-link.app-button.el-button {
    margin: 6px 0 18px;
  }
  .trial,
  .report {
    padding: 48px 0;
  }
  .report header {
    margin-bottom: 22px;
    text-align: left;
  }
  .next-step {
    gap: 16px;
    margin-top: 44px;
    padding: 30px 12px;
  }
  .next-step h2 {
    font-size: 21px;
  }
}
@media (max-width: 640px) {
  .intro-layout {
    display: block;
    padding: 42px 0 32px;
  }
  .intro-copy {
    text-align: center;
  }
  .lead {
    margin: auto;
    padding: 0;
    text-wrap: balance;
  }
  .intro-actions {
    justify-content: center;
  }
  .intro-layout .scene {
    width: 92%;
    max-width: 345px;
    margin: 28px auto 0;
  }
  .journey {
    margin-top: 24px;
  }
  .journey button {
    padding: 0 3vw;
    gap: 5px;
    font-size: 13px;
  }
  .journey button:last-child {
    padding-right: 0;
  }
  .journey svg {
    width: 16px;
  }
  .catalogue-heading :deep(.guest-exams) {
    width: 100%;
  }
  .catalogue-heading :deep(.el-radio-button) {
    flex: 1;
  }
  .catalogue-heading :deep(.el-radio-button__inner) {
    width: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .paper .cover {
    transition: none;
    transform: none;
  }
}
</style>
