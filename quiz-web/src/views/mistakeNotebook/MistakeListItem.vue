<!-- 正式错题本和访客页共用的错题行，收藏、批选和复习操作由所在页面处理。 -->
<script setup lang="ts">
import { ArrowDown, ArrowUp } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import LatexText from '@/components/LatexText.vue'
import { t } from '@/locales'
import { notebookLabel } from './notebookLabel'
import QuestionDifficultyTag from './QuestionDifficultyTag.vue'

defineProps<{
  title: string
  subject: string
  knowledge: string
  difficulty: string
  wrongCount: number
  selectedAnswers: string
  mode?: 'redo' | 'analysis'
  busy?: boolean
  missingRecord?: boolean
  reviewTarget?: string
}>()
const emit = defineEmits<{ open: [mode: 'redo' | 'analysis'] }>()
</script>

<template>
  <article class="wrong-item">
    <slot name="selection">
      <span class="wrong-item__document" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M6.5 3.5h7l4 4v13h-11z" />
          <path d="M13.5 3.5v4h4M9 12h6M9 15.5h4.5" />
        </svg>
      </span>
    </slot>

    <div class="wrong-item__body">
      <h3 class="wrong-item__title"><LatexText :text="title" /></h3>
      <div class="wrong-item__meta">
        <div class="wrong-item__subject">
          <slot name="favorite" />
          <span v-if="subject">{{ notebookLabel(subject) }}</span>
        </div>
        <QuestionDifficultyTag :difficulty="difficulty" />
        <span v-if="knowledge" class="wrong-item__knowledge">
          {{ t('知识点：{p0}', { p0: knowledge }) }}
        </span>
        <span>{{ t('历史错题：{p0} 次', { p0: wrongCount }) }}</span>
        <span v-if="mode !== 'redo' && selectedAnswers">
          {{ t('历史错选：{p0}', { p0: selectedAnswers }) }}
        </span>
        <slot name="status" />
      </div>
    </div>

    <div class="wrong-item__actions">
      <AppButton
        type="primary"
        size="small"
        :aria-expanded="reviewTarget ? undefined : mode === 'redo'"
        :aria-controls="reviewTarget || (mode === 'redo' ? 'wrong-analysis' : undefined)"
        :disabled="missingRecord || busy"
        @click="emit('open', 'redo')"
      >
        {{ t(mode === 'redo' ? '收起' : '重做') }}
      </AppButton>
      <AppButton
        type="secondary"
        size="small"
        class="wrong-item__action"
        :icon="mode === 'analysis' ? ArrowUp : ArrowDown"
        icon-position="right"
        :aria-expanded="reviewTarget ? undefined : mode === 'analysis'"
        :aria-controls="reviewTarget || (mode === 'analysis' ? 'wrong-analysis' : undefined)"
        :aria-label="missingRecord ? t('缺少答题记录，暂时无法查看解析') : undefined"
        :disabled="missingRecord || busy"
        @click="emit('open', 'analysis')"
      >
        {{ t(mode === 'analysis' ? '收起' : '查看解析') }}
      </AppButton>
      <slot name="remove" />
    </div>
    <slot />
  </article>
</template>

<style scoped>
.wrong-item__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
}

.wrong-item__actions > .app-button {
  margin-left: 0;
}

.wrong-item__actions > .app-button.el-button:not(.wrong-item__delete) {
  padding-inline: 10px;
}

.wrong-item__actions > .wrong-item__action.app-button.el-button {
  padding-right: 6px;
}

.wrong-item__actions .wrong-item__action :deep(> span) {
  gap: 3px;
}

.wrong-item {
  display: grid;
  scroll-margin-top: calc(var(--nav-height) + 12px);
  grid-template-columns: 32px minmax(0, 1fr) auto;
  gap: 16px;
  align-items: center;
  min-height: 82px;
  padding: 14px 16px 4px;
  border-bottom: 1px solid var(--color-line-soft);
  transition: background-color var(--duration-fast) ease;
}

.wrong-item:last-child {
  border-bottom: 0;
}

.wrong-item:hover:not(:has(.wrong-item__analysis)) {
  background: var(--color-hover);
}

.wrong-item__document {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  color: var(--color-ink-muted);
}

.wrong-item__document svg {
  width: 24px;
  height: 24px;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.wrong-item__body {
  min-width: 0;
}

.wrong-item__title {
  margin: 0;
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: var(--weight-semi);
  line-height: var(--leading-relaxed);
  overflow-wrap: anywhere;
}

.wrong-item__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 26px;
  align-items: center;
  margin-top: 7px;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
  line-height: var(--leading-normal);
}

.wrong-item__subject {
  display: flex;
  gap: 8px;
  align-items: center;
  min-width: 0;
  overflow-wrap: anywhere;
}

.wrong-item__subject :deep(.favorite-button) {
  margin-left: 0;
}

.wrong-item__knowledge {
  min-width: 0;
  overflow-wrap: anywhere;
}

.wrong-item > .wrong-item__actions {
  justify-self: end;
}

@media (max-width: 780px), (max-device-width: 780px) {
  .wrong-item {
    grid-template-columns: 30px minmax(0, 1fr);
    gap: 12px;
    padding: 14px;
  }

  .wrong-item > .wrong-item__actions {
    grid-column: 1 / -1;
    justify-self: end;
    gap: 4px;
  }

  .wrong-item__actions > .app-button.el-button:not(.wrong-item__delete) {
    padding-inline: 7px;
  }
}
</style>
