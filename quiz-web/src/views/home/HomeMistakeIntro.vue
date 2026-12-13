<!-- 桌面与移动首页共用的错题本入口，按正式错题本的布局展开一道题的解析。 -->
<script setup lang="ts">
import { ArrowDown, ArrowUp, Delete, Right, Star, StarFilled } from '@element-plus/icons-vue'
import type { ExamQuestion, MistakeAttemptHistoryItem } from '@/api/exam'
import AppButton from '@/components/AppButton.vue'
import LatexText from '@/components/LatexText.vue'
import QuestionLanguageSwitcher from '@/components/QuestionLanguageSwitcher.vue'
import ExamQuestionAnalysis from '@/components/report/ExamQuestionAnalysis.vue'
import { t } from '@/locales'
import MistakeAttemptTimeline from '../mistakeNotebook/MistakeAttemptTimeline.vue'
import { notebookLabel } from '../mistakeNotebook/notebookLabel'
import QuestionDifficultyTag from '../mistakeNotebook/QuestionDifficultyTag.vue'

const emit = defineEmits<{ navigate: [path: string] }>()

const subject = 'Mathematics 1 (数学1)'
const entries = [
  {
    title:
      'A price is increased by 20% and then reduced by 20%. What fraction of the original price is the final price?',
    topic: 'Decimals, percentages and fractions (小数、百分数与分数转换)',
    expanded: false,
  },
  {
    title:
      'Let $a>0$, with $a\\ne 1$, and let $x$ and $y$ be real. Which of statements I, II and III must be true?',
    topic: 'Index laws for numbers (数值指数律)',
    expanded: true,
  },
] as const

// 固定展示题库指数律一题的英文题面，题干与选项均由正式解析组件排版。
const question = {
  id: 'QB-TMUA-MATHEMATICS1-03E2C49EE252',
  number: 1,
  title: entries[1].title,
  examType: 'TMUA',
  source_examType: 'TMUA',
  year: 2026,
  question_type: 'single_choice',
  content_blocks: [
    { type: 'paragraph', text: entries[1].title },
    { type: 'paragraph', text: 'I $a^x a^y = a^{x+y}$' },
    { type: 'paragraph', text: 'II $(a^x)^y = a^{xy}$' },
    { type: 'paragraph', text: 'III $a^x + a^y = a^{x+y}$' },
  ],
  images: [],
  options: [
    { label: 'A', text: 'None of them' },
    { label: 'B', text: 'I only' },
    { label: 'C', text: 'II only' },
    { label: 'D', text: 'III only' },
    { label: 'E', text: 'I and II only' },
    { label: 'F', text: 'I and III only' },
    { label: 'G', text: 'II and III only' },
    { label: 'H', text: 'I, II and III' },
  ],
  selectedAnswer: 'A',
  isCorrect: false,
  answer: ['E'],
  learning_analysis: {
    correct_solution:
      'I and II follow from the product rule and the power rule. For III, take $a=3$ and $x=y=1$. Then $3+3=6$, but $3^{1+1}=9$. Only I and II must be true.',
  },
} satisfies ExamQuestion

// 仅使用页面内的固定作答记录，不读取访客的个人错题和收藏。
const attempts: MistakeAttemptHistoryItem[] = [
  {
    id: 'practice',
    examRecordId: 'home-practice',
    sourceType: 'question-bank',
    sourceLabel: '试题库',
    sourceTitle: 'Mathematics 1 (数学1)专项练习',
    submittedAt: '2026-08-28T23:57:00+08:00',
    answeredAt: null,
    answerState: 'answered',
    selectedAnswer: question.selectedAnswer,
    isCorrect: false,
    durationSeconds: 1,
  },
]
</script>

<template>
  <section
    id="home-mistake-intro"
    class="study-preview mistake-intro"
    aria-labelledby="mistake-intro-title"
  >
    <div class="preview">
      <header class="copy">
        <div>
          <p class="eyebrow">04 / MISTAKE REVIEW</p>
          <h2 id="mistake-intro-title">{{ t('上次做错，这次能做对吗？') }}</h2>
          <p class="summary">
            {{
              t('把做错的题按考点找回来，独立重做，对照解析和历次作答，把值得再看的题分组收藏。')
            }}
          </p>
        </div>
        <AppButton
          :icon="Right"
          icon-position="right"
          @click="emit('navigate', '/mistake-notebook')"
        >
          {{ t('探索错题本') }}
        </AppButton>
      </header>

      <div class="wrong-list">
        <article v-for="entry in entries" :key="entry.topic" class="wrong-item">
          <svg class="document" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6.5 3.5h7l4 4v13h-11z" />
            <path d="M13.5 3.5v4h4M9 12h6M9 15.5h4.5" />
          </svg>
          <div>
            <h3 lang="en"><LatexText :text="entry.title" /></h3>
            <div class="meta">
              <span class="subject">
                <span class="star" :class="{ saved: entry.expanded }" aria-hidden="true">
                  <StarFilled v-if="entry.expanded" /><Star v-else />
                </span>
                {{ notebookLabel(subject) }}
              </span>
              <QuestionDifficultyTag difficulty="easy" />
              <span>{{ t('知识点：{p0}', { p0: notebookLabel(entry.topic) }) }}</span>
              <span>{{ t('历史错题：{p0} 次', { p0: 1 }) }}</span>
              <span>{{ t('历史错选：{p0}', { p0: 'A' }) }}</span>
            </div>
          </div>
          <div class="actions" inert>
            <AppButton size="small">{{ t('重做') }}</AppButton>
            <AppButton
              type="secondary"
              size="small"
              :icon="entry.expanded ? ArrowUp : ArrowDown"
              icon-position="right"
            >
              {{ t(entry.expanded ? '收起' : '查看解析') }}
            </AppButton>
            <AppButton
              type="text"
              size="small"
              class="remove"
              :icon="Delete"
              icon-only
              :aria-label="t('移出错题本')"
            />
          </div>
          <div v-if="entry.expanded" class="expanded">
            <div
              class="paper"
              role="img"
              :aria-label="t('正确答案：{p0}', { p0: question.answer[0] })"
            >
              <ExamQuestionAnalysis
                inert
                single-question-mode
                :questions="[question]"
                :correct-count="0"
                :show-favorite="false"
              >
                <template #question-actions><QuestionLanguageSwitcher model-value="en" /></template>
              </ExamQuestionAnalysis>
            </div>
            <MistakeAttemptTimeline
              :items="attempts"
              :total="attempts.length"
              module-label="Paper 2"
              :loading="false"
              error=""
            />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped src="./home-study-preview.css"></style>
<style scoped>
.mistake-intro {
  --accent: #3751b2;
  background: linear-gradient(112deg, #f7f8ff, #e7edff);
}
.preview {
  max-width: var(--fluid-shell-width);
  min-height: auto;
  padding-block: 52px;
}
.wrong-list {
  --color-ink: #17252e;
  --color-ink-soft: #536b83;
  --color-ink-muted: #718397;
  --color-line: #dce7f2;
  --color-line-soft: #e9f0f7;
  --color-surface-alt: #f5f9ff;
  --color-hover: #edf4fc;
  --color-success: #16847b;
  --color-success-bg: #e6f7f3;
  overflow: clip;
  border: 1px solid #d4e3f4;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 16px #264f7a08;
  color: var(--color-ink);
}
.wrong-item {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  min-height: 82px;
  padding: 14px 16px 4px;
}
.wrong-item + .wrong-item {
  border-top: 1px solid var(--color-line-soft);
}
.document {
  justify-self: center;
  width: 24px;
  stroke: var(--color-ink-muted);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}
h3 {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: var(--weight-semi);
  line-height: var(--leading-relaxed);
  overflow-wrap: anywhere;
}
.meta,
.subject,
.actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.meta {
  flex-wrap: wrap;
  column-gap: 26px;
  margin-top: 7px;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  line-height: var(--leading-normal);
}
.subject {
  gap: 8px;
}
.star {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
}
.star svg {
  width: 16px;
}
.saved {
  color: var(--color-favorite);
  background: var(--color-favorite-bg);
}
.actions .app-button.el-button:not(.remove) {
  padding-inline: 10px;
}
.actions .app-button--secondary.el-button {
  padding-right: 6px;
}
.actions .app-button--secondary :deep(> span) {
  gap: 3px;
}
.actions .remove.app-button.el-button {
  --app-button-color: var(--color-danger);
}
.expanded {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  align-items: start;
  padding-block: 16px;
  border-top: 1px solid var(--color-line-soft);
}
.attempt-timeline {
  position: static;
}
@media (max-width: 1100px) {
  .expanded {
    grid-template-columns: minmax(0, 1fr) 230px;
    gap: 14px;
  }
  .meta {
    column-gap: 12px;
  }
}
@media (max-width: 860px) {
  .preview {
    padding-block: 28px;
  }
  .wrong-item {
    grid-template-columns: minmax(0, 1fr);
    padding: 14px;
    gap: 10px;
  }
  .document {
    display: none;
  }
  .actions {
    justify-self: end;
  }
  .expanded {
    grid-template-columns: minmax(0, 1fr);
    padding: 12px 0 0;
  }
  .paper :deep(.report-card) {
    padding: 12px;
  }
  .paper :deep(.question-card__prompt) {
    padding: 12px;
  }
  .paper :deep(.question-card__stem),
  .paper :deep(.opt-card) {
    font-size: 15px;
  }
  .paper :deep(.opt-card) {
    padding: 6px 10px;
    gap: 6px;
    min-height: 44px;
  }
}
</style>
