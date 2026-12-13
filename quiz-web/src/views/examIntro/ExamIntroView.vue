<!-- 考试介绍页：向学生展示 TMUA、ESAT、STEP 的考试概述、常见问题和横向对比。 -->
<template>
  <div class="exam-intro-page">
    <NavBar />

    <main>
      <section class="exam-hero">
        <svg
          class="exam-hero__waves"
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            v-for="i in 24"
            :key="i"
            :d="'M-40 ' + (140 + i * 7) + ' Q 710 ' + (405 - i * 3) + ' 1480 ' + (-80 + i * 11)"
          />
        </svg>
        <div class="exam-shell exam-hero__content">
          <div class="exam-kicker">{{ t('AceMock 云舟备考 · Exam Intro') }}</div>
          <h1>
            <em>{{ currentExam.code }}</em
            >{{ currentExam.title.slice(currentExam.code.length) }}
          </h1>
          <p>{{ currentExam.subtitle }}</p>
          <svg class="exam-hero__book" viewBox="0 0 320 210" aria-hidden="true">
            <defs>
              <linearGradient id="guide-cover" x2="0.8" y2="1">
                <stop stop-color="#6396ff" />
                <stop offset="1" stop-color="#214be1" />
              </linearGradient>
              <linearGradient id="guide-pages">
                <stop stop-color="#f8fbff" />
                <stop offset=".34" stop-color="#fff" />
                <stop offset=".5" stop-color="#d6e4ff" />
                <stop offset=".65" stop-color="#fff" />
                <stop offset="1" stop-color="#f5f9ff" />
              </linearGradient>
              <path
                id="guide-spread"
                d="M34 23Q103 5 160 36Q217 5 286 23L296 164Q221 149 160 179Q99 149 24 164Z"
              />
            </defs>
            <path
              d="M24 33Q103 15 160 47Q217 15 296 33L309 179Q224 165 174 192Q160 201 146 192Q96 165 11 179Z"
              fill="url(#guide-cover)"
              stroke="#315de3"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <use href="#guide-spread" y="10" fill="#bed2ff" />
            <use href="#guide-spread" y="6" fill="#eef5ff" stroke="#9ab9fc" />
            <use
              href="#guide-spread"
              fill="url(#guide-pages)"
              stroke="#fff"
              stroke-linejoin="round"
              stroke-width="2"
            />
            <path d="M160 37V179" stroke="#b9d0fd" />
            <g fill="none" stroke="#b2caf5" stroke-width="4" stroke-linecap="round">
              <path d="M55 45Q80 40 103 45" stroke="#497af2" stroke-width="7" />
              <path
                d="M54 63Q94 56 135 72M53 77Q93 70 135 86M51 91Q81 86 107 92M50 122Q90 115 134 131M49 135Q72 131 91 135"
              />
              <path d="M186 129Q228 113 270 121M187 143Q211 134 235 133" />
            </g>
            <path
              d="M187 106L263 97L220 48Z"
              fill="#e9f1ff"
              stroke="#497af2"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path d="M220 49L226 101" stroke="#7a9cec" stroke-width="2" stroke-dasharray="4 4" />
            <path d="M248 17Q258 16 269 19L272 69L260 60L251 68Z" fill="url(#guide-cover)" />
          </svg>
        </div>
      </section>

      <div class="exam-shell exam-content">
        <nav class="exam-tabs" :aria-label="t('考试介绍内容')">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            class="exam-tab"
            :class="{ 'exam-tab--active': activeTab === tab.id }"
            type="button"
            :aria-current="activeTab === tab.id ? 'page' : undefined"
            @click="activeTab = tab.id"
          >
            <svg v-if="tab.id === 'overview'" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 10v6M12 7.2v.1"></path>
            </svg>
            <svg v-else-if="tab.id === 'faq'" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5.5h14v11H9l-4 3v-14Z"></path>
              <path d="M9.5 9a2.5 2.5 0 0 1 4.8 1c0 1.7-2.3 1.8-2.3 3M12 14.8v.2"></path>
            </svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 19V9M12 19V5M19 19v-7"></path>
              <path d="M3 19h18"></path>
            </svg>
            {{ t(tab.label) }}
          </button>
        </nav>

        <div :key="`${examType}-${activeTab}`" class="exam-panel">
          <template v-if="activeTab === 'overview'">
            <article
              v-for="(section, sectionIndex) in currentExam.overview"
              :key="sectionIndex"
              class="content-card"
            >
              <SectionTitle :title="section.title" />
              <div class="markdown-content" v-html="renderMarkdown(section.markdown)"></div>
            </article>
          </template>

          <template v-else-if="activeTab === 'faq'">
            <section
              v-for="(group, groupIndex) in currentExam.faq"
              :key="groupIndex"
              class="faq-group"
            >
              <SectionTitle :title="group.title" />
              <div class="faq-list">
                <details v-for="(item, itemIndex) in group.items" :key="itemIndex" class="faq-item">
                  <summary>
                    <span>{{ item.question }}</span>
                    <span class="faq-item__toggle" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m7 9 5 5 5-5"></path>
                      </svg>
                    </span>
                  </summary>
                  <div
                    class="faq-item__answer markdown-content"
                    v-html="renderMarkdown(item.answer)"
                  ></div>
                </details>
              </div>
            </section>
          </template>

          <template v-else>
            <article v-if="currentExam.comparison" class="content-card">
              <SectionTitle :title="currentExam.comparison.title" />
              <div
                class="markdown-content markdown-content--comparison"
                v-html="renderMarkdown(currentExam.comparison.markdown)"
              ></div>
            </article>
            <article v-if="currentExam.references" class="content-card">
              <SectionTitle :title="currentExam.references.title" />
              <div
                class="markdown-content"
                v-html="renderMarkdown(currentExam.references.markdown)"
              ></div>
            </article>
          </template>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marked } from 'marked'
import NavBar from '@/components/NavBar.vue'
import { i18n, t } from '@/locales'
import { examIntroData, examIntroEnglishData, isExamType, type ExamType } from './examIntroData'

type TabId = 'overview' | 'faq' | 'comparison'

const route = useRoute()
const router = useRouter()
const requestedTab = String(route.query.tab || '')
const activeTab = ref<TabId>(
  requestedTab === 'faq' || requestedTab === 'comparison' ? requestedTab : 'overview',
)
const tabs: Array<{ id: TabId; label: string }> = [
  { id: 'overview', label: '考试概述' },
  { id: 'faq', label: '常见问题' },
  { id: 'comparison', label: '考试对比' },
]
const examType = computed<ExamType>(() => {
  const value = String(route.params.examType || '').toLowerCase()
  return isExamType(value) ? value : 'tmua'
})
const currentExam = computed(
  () => (i18n.global.locale.value === 'en' ? examIntroEnglishData : examIntroData)[examType.value],
)

// 产品提供的 Markdown 是受信任的本地静态内容，渲染时保留表格、列表和原始换行。
function renderMarkdown(markdown: string): string {
  return String(marked.parse(markdown, { async: false, breaks: true, gfm: true })).replace(
    /<a href=/g,
    '<a target="_blank" rel="noopener noreferrer" href=',
  )
}

// 切换考试时回到概述并滚到页首，避免保留上一门考试的阅读位置。
watch(
  () => route.params.examType,
  (value) => {
    const normalized = String(value || '').toLowerCase()
    if (!isExamType(normalized)) {
      router.replace('/exam-intro/tmua')
      return
    }
    activeTab.value = 'overview'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  },
)

const SectionTitle = defineComponent({
  name: 'SectionTitle',
  props: { title: { type: String, required: true } },
  setup(props) {
    return () =>
      h('div', { class: 'section-title' }, [
        h('span', { class: 'section-title__bar', 'aria-hidden': 'true' }),
        h('h2', props.title),
      ])
  },
})
</script>

<style scoped>
.exam-intro-page {
  min-width: var(--fluid-page-min-width);
  min-height: 100vh;
  background: var(--color-hover);
}

.exam-shell {
  width: var(--fluid-shell-width);
  margin: 0 auto;
}

.exam-hero {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse 52% 95% at 42% 90%, #fff 5%, transparent 95%),
    radial-gradient(ellipse 42% 85% at 93% 96%, #a2e6fb, transparent),
    linear-gradient(118deg, #e6efff, #f3f8ff 39%, #c1d5ff 88%);
  color: #101d38;
}

.exam-hero__waves {
  position: absolute;
  bottom: -8%;
  width: 100%;
  height: 82%;
  fill: none;
  stroke: #ffffff80;
  stroke-width: 1.2;
}

.exam-hero__content {
  position: relative;
  padding: clamp(54px, 5.6vw, 82px) 0;
}

.exam-hero__book {
  position: absolute;
  top: 50%;
  right: 5%;
  width: min(26%, 300px);
  transform: translateY(-50%) rotate(-7deg);
  filter: drop-shadow(0 16px 16px #1c4eb333);
}

.exam-kicker {
  color: #2855e8;
  font-size: 18px;
  font-weight: 650;
}

.exam-hero h1 {
  margin: 18px 0;
  color: inherit;
  font-size: clamp(40px, 3.2vw, 48px);
  font-weight: 800;
  letter-spacing: -0.048em;
  line-height: 1.23;
}

.exam-hero h1 em {
  font-style: normal;
  font-weight: inherit;
  background: linear-gradient(108deg, #213cd2, #2d66ff 70%, #4186fe);
  background-clip: text;
  color: transparent;
}

.exam-hero p {
  max-width: min(65%, 720px);
  margin: 0;
  color: #475b78;
  font-size: 15px;
  line-height: 1.9;
}

.exam-content {
  position: relative;
  z-index: 2;
  padding: 15px 0 96px;
}

.exam-tabs {
  display: flex;
  align-items: stretch;
  gap: 4px;
  margin-bottom: 15px;
  padding: 0 24px;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.exam-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-width: 156px;
  height: 64px;
  padding: 0 22px;
  border: 0;
  background: transparent;
  color: var(--color-ink-muted);
  font: inherit;
  font-size: var(--text-sm);
  font-weight: var(--weight-semi);
  cursor: pointer;
  transition: color var(--duration-base) ease;
}

.exam-tab::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  background: transparent;
}

.exam-tab svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.exam-tab:hover,
.exam-tab--active {
  color: var(--color-ink);
}

.exam-tab--active::after {
  background: var(--color-ink);
}

.exam-panel {
  animation: panel-in var(--duration-slow) var(--ease-out);
}

.content-card {
  margin-bottom: 32px;
  padding: 40px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--duration-slow) ease;
}

.content-card:hover {
  box-shadow: var(--shadow-md);
}

:deep(.section-title) {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 30px;
}

:deep(.section-title__bar) {
  width: 6px;
  height: 25px;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
}

:deep(.section-title h2) {
  margin: 0;
  color: var(--color-ink);
  font-size: var(--text-2xl);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-tight);
}

.section-lead {
  max-width: 820px;
  margin: -8px 0 26px;
  color: var(--color-ink-soft);
  font-size: 15px;
  line-height: var(--leading-relaxed);
}

:deep(.markdown-content) {
  overflow-x: auto;
  color: var(--color-ink-soft);
  font-size: 15px;
  line-height: var(--leading-relaxed);
}

:deep(.markdown-content > :first-child) {
  margin-top: 0;
}

:deep(.markdown-content > :last-child) {
  margin-bottom: 0;
}

:deep(.markdown-content p) {
  margin: 0 0 18px;
}

:deep(.markdown-content strong) {
  color: var(--color-ink);
  font-weight: var(--weight-semi);
}

:deep(.markdown-content ul),
:deep(.markdown-content ol) {
  display: grid;
  gap: 10px;
  margin: 0 0 22px;
  padding-left: 22px;
}

:deep(.markdown-content li) {
  padding-left: 2px;
}

:deep(.markdown-content blockquote) {
  margin: 22px 0;
  padding: 16px 20px;
  border-left: 4px solid var(--color-ink);
  border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
  background: var(--color-surface-alt);
}

:deep(.markdown-content blockquote p) {
  margin: 0;
}

:deep(.markdown-content table) {
  width: 100%;
  margin: 22px 0;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-collapse: separate;
  border-spacing: 0;
  border-radius: var(--radius-lg);
  table-layout: auto;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}

:deep(.markdown-content th),
:deep(.markdown-content td) {
  min-width: 140px;
  padding: 15px 18px;
  border-right: 1px solid var(--color-line-soft);
  border-bottom: 1px solid var(--color-line-soft);
  text-align: left;
  vertical-align: top;
  line-height: var(--leading-relaxed);
}

:deep(.markdown-content th) {
  background: var(--color-surface-alt);
  color: var(--color-ink);
  font-size: 13px;
  font-weight: var(--weight-semi);
}

:deep(.markdown-content td) {
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
}

:deep(.markdown-content tr:last-child td) {
  border-bottom: 0;
}

:deep(.markdown-content th:last-child),
:deep(.markdown-content td:last-child) {
  border-right: 0;
}

:deep(.markdown-content pre) {
  margin: 20px 0;
  padding: 22px 24px;
  overflow-x: auto;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface-alt);
  color: var(--color-ink-soft);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.8;
}

:deep(.markdown-content code) {
  font-family: var(--font-mono);
}

:deep(.markdown-content a) {
  color: var(--color-ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}

:deep(.markdown-content hr) {
  margin: 28px 0;
  border: 0;
  border-top: 1px solid var(--color-line);
}

:deep(.markdown-content--comparison table) {
  min-width: 980px;
}

.table-wrap {
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}

table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

th,
td {
  padding: 16px 22px;
  border-bottom: 1px solid var(--color-line-soft);
  text-align: left;
  vertical-align: top;
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
}

th {
  background: var(--color-surface-alt);
  color: var(--color-ink);
  font-weight: var(--weight-semi);
}

td {
  color: var(--color-ink-soft);
}

th:first-child,
td:first-child {
  width: 23%;
}

tr:last-child td {
  border-bottom: 0;
}

.table-label {
  color: var(--color-ink);
  font-weight: var(--weight-semi);
}

.notice-box {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-top: 24px;
  padding: 18px 20px;
  border-left: 4px solid var(--color-ink);
  border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
  background: var(--color-surface-alt);
}

.notice-box__mark {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1px solid var(--color-ink);
  border-radius: 50%;
  color: var(--color-ink);
  font-size: 12px;
  font-weight: var(--weight-bold);
}

.notice-box p,
.timeline-tip {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
}

.purpose-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 28px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.purpose-list li {
  position: relative;
  padding: 18px 20px 18px 48px;
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-lg);
  color: var(--color-ink-soft);
  font-size: 15px;
  line-height: var(--leading-relaxed);
}

.purpose-list li::before {
  content: '✓';
  position: absolute;
  top: 18px;
  left: 20px;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-ink);
  color: var(--color-ink-inverse);
  font-size: 11px;
  font-weight: var(--weight-bold);
}

.paper-list {
  display: grid;
  gap: 16px;
}

.paper-item {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 24px;
  padding: 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
}

.paper-item__number {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  background: var(--color-ink);
  color: var(--color-ink-inverse);
  font-family: var(--font-mono);
  font-size: var(--text-lg);
  font-weight: var(--weight-semi);
}

.paper-item h3 {
  margin: 2px 0 18px;
  color: var(--color-ink);
  font-size: var(--text-lg);
}

.paper-item dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 24px;
  margin: 0;
}

.paper-item dl div {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 10px;
}

.paper-item dt,
.paper-item dd {
  margin: 0;
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
}

.paper-item dt {
  color: var(--color-ink-muted);
}

.paper-item dd {
  color: var(--color-ink-soft);
}

.timeline-tip {
  margin-top: 22px;
}

.timeline-tip strong {
  color: var(--color-ink);
}

.faq-group {
  margin-bottom: 46px;
}

.faq-group :deep(.section-title) {
  padding: 0 4px;
  margin-bottom: 22px;
}

.faq-list {
  display: grid;
  gap: 14px;
}

.faq-item {
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--duration-slow) ease;
}

.faq-item:hover {
  box-shadow: var(--shadow-md);
}

.faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 74px;
  padding: 20px 28px;
  color: var(--color-ink);
  font-size: var(--text-base);
  font-weight: var(--weight-semi);
  cursor: pointer;
  list-style: none;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item__toggle {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-hover);
  transition: background var(--duration-base) ease;
}

.faq-item__toggle svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--color-ink-soft);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform var(--duration-slow) var(--ease-out);
}

.faq-item[open] .faq-item__toggle svg {
  transform: rotate(180deg);
}

.faq-item__answer {
  padding: 0 28px 24px;
}

.faq-item__answer p {
  margin: 0;
  padding-top: 18px;
  border-top: 1px solid var(--color-line-soft);
  color: var(--color-ink-soft);
  font-size: 15px;
  line-height: var(--leading-relaxed);
}

.comparison-table th:first-child,
.comparison-table td:first-child {
  width: 18%;
}

.notice-box--comparison {
  margin-top: 30px;
}

@keyframes panel-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 860px) {
  .exam-intro-page {
    --fluid-page-min-width: 0px;
    --fluid-shell-width: 100%;

    width: 100%;
    min-width: 0;
    max-width: 100%;
    overflow-x: clip;
  }

  .exam-shell {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    max-width: 100%;
  }

  .exam-hero__content {
    width: calc(100% - 48px);
    margin-inline: auto;
    padding: 42px 0 48px;
  }

  .exam-kicker {
    font-size: 14px;
    line-height: 1.6;
  }

  .exam-hero__book {
    display: none;
  }

  .exam-hero h1 {
    margin: 16px 0;
    font-size: clamp(30px, 4.3vw, 36px);
    text-wrap: balance;
  }

  .exam-hero p {
    max-width: 100%;
    font-size: 14px;
    line-height: 1.8;
    text-wrap: balance;
  }

  .exam-content {
    padding: 14px 14px 64px;
  }

  .exam-tabs {
    width: 100%;
    margin-bottom: 14px;
    padding: 0 4px;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .exam-tabs::-webkit-scrollbar {
    display: none;
  }

  .exam-tab {
    min-width: 108px;
    height: 58px;
    flex: 1 0 108px;
    gap: 7px;
    padding: 0 12px;
    white-space: nowrap;
  }

  .exam-panel {
    min-width: 0;
  }

  .content-card {
    min-width: 0;
    margin-bottom: 18px;
    padding: 24px 16px;
    border-radius: var(--radius-lg);
  }

  :deep(.section-title) {
    align-items: flex-start;
    gap: 11px;
    margin-bottom: 22px;
  }

  :deep(.section-title__bar) {
    width: 5px;
    height: 23px;
    margin-top: 2px;
  }

  :deep(.section-title h2) {
    min-width: 0;
    font-size: var(--text-xl);
    overflow-wrap: anywhere;
  }

  :deep(.markdown-content) {
    max-width: 100%;
    font-size: 14px;
    overflow-wrap: anywhere;
  }

  :deep(.markdown-content p) {
    margin-bottom: 15px;
  }

  :deep(.markdown-content ul),
  :deep(.markdown-content ol) {
    gap: 8px;
    padding-left: 20px;
  }

  :deep(.markdown-content blockquote) {
    margin: 18px 0;
    padding: 14px 14px;
  }

  :deep(.markdown-content table) {
    min-width: 0;
    margin: 16px 0;
    table-layout: fixed;
  }

  :deep(.markdown-content th),
  :deep(.markdown-content td) {
    min-width: 0;
    padding: 12px 10px;
    overflow-wrap: anywhere;
  }

  :deep(.markdown-content th:first-child),
  :deep(.markdown-content td:first-child) {
    width: 34%;
  }

  :deep(.markdown-content--comparison) {
    overflow-x: auto;
  }

  :deep(.markdown-content--comparison table) {
    min-width: 720px;
    table-layout: auto;
  }

  :deep(.markdown-content--comparison th),
  :deep(.markdown-content--comparison td) {
    min-width: 132px;
  }

  :deep(.markdown-content pre) {
    margin: 16px 0;
    padding: 16px;
  }

  .purpose-list {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .paper-item {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 18px 16px;
  }

  .paper-item__number {
    width: 48px;
    height: 48px;
  }

  .paper-item dl {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .faq-group {
    margin-bottom: 30px;
  }

  .faq-group :deep(.section-title) {
    margin-bottom: 16px;
  }

  .faq-list {
    gap: 10px;
  }

  .faq-item {
    border-radius: var(--radius-lg);
  }

  .faq-item summary {
    gap: 14px;
    min-height: 66px;
    padding: 17px 16px;
    font-size: 14px;
    line-height: 1.55;
  }

  .faq-item__toggle {
    width: 28px;
    height: 28px;
  }

  .faq-item__answer {
    padding: 0 16px 18px;
  }

  .faq-item__answer p {
    padding-top: 15px;
    font-size: 14px;
  }
}
</style>
