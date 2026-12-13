<!-- 诊断介绍的双语试答：仅保留组件内选择，复用正式考试题卡和答后校对。 -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import ExamModuleProgress from '@/components/ExamModuleProgress.vue'
import QuestionCard from '@/components/QuestionCard.vue'
import { t, useSiteLocale } from '@/locales'
import { useQuestionLanguage } from '@/composables/useQuestionLanguage'
import { samples as items, trialQuestion } from './diagnosticSamples'

const { isEnglish } = useSiteLocale()
const sheet = ref<HTMLElement>()
const current = ref(0)
const answers = ref<string[]>([])
const reviewed = ref(false)

// 长题翻到下一科时，把已经滚出视口的题头带回来，直接切换可见的科目栏时不移动页面。
watch(
  current,
  () => {
    const panel = sheet.value!
    if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: 'start' })
  },
  { flush: 'post' },
)

// 共享题卡负责题干、公式及选项的统一展示。
const question = computed(() => trialQuestion(items[current.value]!, current.value))
// 与正式答题一样，每题分别记住用户手动选择的题面语言。
const language = useQuestionLanguage(
  () => question.value.id,
  () => 'visitor-ESAT-2022',
)
// 跳题时按实际作答计数，数组长度不代表已答数量。
const answered = computed(() => answers.value.filter(Boolean).length)
// 末题是唯一空题时留在原位等待选择，避免“返回未答题”指向当前题。
const firstUnanswered = computed(() => items.findIndex((_, index) => !answers.value[index]))
// 优先检查漏题，选齐后可在任意题号核对。
const actionLabel = computed(() => {
  if (firstUnanswered.value === -1) return t('核对答案')
  if (current.value < items.length - 1) return t('下一题')
  return firstUnanswered.value === current.value ? t('核对答案') : t('返回未答题')
})
// 体验仅核对题目，不把小样本转换为正式分数。
const correct = computed(
  () => items.filter((item, index) => item.answer === answers.value[index]).length,
)

// 到末题时引导补齐漏答；全部作答后再一次性展示答案和本题讲解。
function advance() {
  if (answered.value === items.length) {
    reviewed.value = true
    const mistake = items.findIndex((item, index) => item.answer !== answers.value[index])
    current.value = Math.max(mistake, 0)
  } else if (current.value < items.length - 1) {
    current.value++
  } else {
    current.value = firstUnanswered.value
  }
}

// 再次试答清空选择与讲解，保留用户选用的题面语言。
function retry() {
  answers.value = []
  current.value = 0
  reviewed.value = false
}
</script>

<template>
  <div ref="sheet" class="trial-sheet">
    <header>
      <div class="exam-row">
        <strong>{{ t('ESAT {p0} 年诊断卷', { p0: question.year }) }}</strong>
        <span role="status">{{
          reviewed
            ? t('答对 {p0} / {p1} 题', { p0: correct, p1: items.length })
            : t('已答 {p0} / {p1} 题', { p0: answered, p1: items.length })
        }}</span>
        <strong class="timer" :aria-label="t('剩余时间')" :title="t('剩余时间')">18:30</strong>
      </div>
      <div class="progress" aria-hidden="true">
        <span :style="{ width: (answered / items.length) * 100 + '%' }" />
      </div>
    </header>
    <div class="workspace">
      <nav :aria-label="t('切换试答科目')">
        <ExamModuleProgress
          :modules="items"
          :current-index="current"
          selectable
          @select="current = $event"
        >
          <template #marker="{ index }">
            <span
              v-if="reviewed"
              :class="answers[index] === items[index]!.answer ? 'correct' : 'wrong'"
            >
              {{ answers[index] === items[index]!.answer ? '✓' : '×' }}
            </span>
            <i v-else-if="answers[index]" class="answered" :aria-label="t('已答')" />
          </template>
        </ExamModuleProgress>
      </nav>
      <div class="question-panel">
        <QuestionCard
          :key="question.id"
          v-model:language="language"
          variant="exam"
          show-language-switcher
          :question="question"
          :index="current"
          :meta-tags="[items[current]!.knowledgeLabel]"
          :selected-answer="answers[current]"
          :disabled="reviewed"
          :show-answer="reviewed"
          @select="answers[current] = $event"
        />
        <p v-if="reviewed" class="reason" aria-live="polite">
          <b>{{ t('正确答案：{p0}', { p0: items[current]!.answer }) }}</b>
          {{ items[current]!.reason[isEnglish ? 'en' : 'cn'] }}
        </p>
        <footer>
          <AppButton v-if="reviewed" type="text" :icon="RefreshRight" @click="retry">{{
            t('重新作答')
          }}</AppButton>
          <AppButton v-else type="secondary" :disabled="!current" @click="current--">{{
            t('上一题')
          }}</AppButton>
          <AppButton
            v-if="reviewed"
            type="secondary"
            @click="current = (current + 1) % items.length"
            >{{ t('下一题解析') }}</AppButton
          >
          <AppButton
            v-else
            :type="answered === items.length ? 'primary' : 'secondary'"
            :disabled="current === items.length - 1 && firstUnanswered === current"
            @click="advance"
            >{{ actionLabel }}</AppButton
          >
        </footer>
      </div>
    </div>
  </div>
</template>

<style scoped>
.trial-sheet {
  min-width: 0;
  scroll-margin-top: calc(var(--nav-height) + 12px);
  color: var(--color-ink);
  background: var(--color-bg);
  border-radius: 12px;
  box-shadow:
    0 22px 50px -24px #203e6d40,
    0 0 0 1px var(--line);
}
header {
  padding: 14px 22px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-line);
  border-radius: 12px 12px 0 0;
}
.exam-row,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.exam-row strong {
  font-size: var(--text-lg);
  font-weight: var(--weight-bold);
}
.exam-row .timer {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.exam-row span {
  margin-left: auto;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
}
.progress {
  margin-top: 8px;
  height: 4px;
  border-radius: var(--radius-pill);
  overflow: hidden;
  background: var(--color-line);
}
.progress span {
  display: block;
  height: 100%;
  background: var(--color-ink);
}
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 160px;
  align-items: start;
  gap: 20px;
  padding: 16px;
}
nav {
  grid-column: 2;
  grid-row: 1;
  position: sticky;
  top: calc(var(--nav-height) + 12px);
}
.answered {
  border-radius: 50%;
  width: 6px;
  height: 6px;
  background: var(--color-ink);
}
.correct {
  color: var(--color-success);
}
.wrong {
  color: var(--color-danger);
}
.question-panel {
  min-width: 0;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-surface);
  padding: 20px 28px;
}
.question-panel :deep(.question-card--exam .question-card__svg) {
  width: 100%;
  height: auto;
}
.question-panel :deep(.question-card__meta-tags) {
  order: 1;
  flex-basis: 100%;
  max-width: 100%;
  justify-content: flex-start;
}
@media (min-width: 601px) {
  .question-panel :deep(.question-card__meta-tag) {
    padding-block: 3px;
    line-height: 1.4;
  }
}
.reason {
  margin: 16px 0 0;
  background: #f1f6fe;
  color: var(--ink);
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.75;
}
.reason b {
  display: block;
  color: var(--blue);
}
footer {
  margin-top: 16px;
  flex-wrap: wrap;
}
footer .app-button.el-button {
  min-width: 96px;
  min-height: 40px;
}
footer .app-button--secondary.el-button {
  --app-button-border: var(--color-line);
}
@media (max-width: 860px) {
  .trial-sheet {
    scroll-margin-top: calc(var(--mobile-header) + 8px);
  }
  .workspace {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding: 10px;
  }
  nav {
    grid-column: 1;
    position: static;
  }
  nav :deep(.module-progress li) {
    flex: 1;
    min-width: 0;
    padding: 9px 6px;
  }
  .question-panel {
    padding: 14px;
  }
}
@media (max-width: 600px) {
  header {
    padding: 12px;
  }
  .exam-row {
    gap: 8px;
    flex-wrap: wrap;
  }
  .exam-row strong {
    font-size: 15px;
  }
  .exam-row span {
    font-size: 12px;
  }
  .workspace {
    padding: 8px;
    gap: 8px;
  }
  nav :deep(.module-progress) {
    gap: 4px;
  }
  nav :deep(.module-progress li) {
    font-size: 11px;
    padding: 8px 4px;
  }
  .question-panel {
    padding: 12px;
  }
  .question-panel :deep(.question-card--exam .question-card__prompt) {
    padding: 12px;
  }
  .question-panel :deep(.question-card--exam .question-card__media) {
    margin: 10px 0;
  }
  .question-panel :deep(.question-card--exam .question-card__stem) {
    font-size: 16px;
  }
  .question-panel :deep(.question-card--exam .opt-card) {
    min-height: 48px;
    gap: 8px;
    padding: 6px 10px;
  }
  footer .app-button.el-button {
    min-width: 0;
    padding-inline: 10px;
  }
}
</style>
