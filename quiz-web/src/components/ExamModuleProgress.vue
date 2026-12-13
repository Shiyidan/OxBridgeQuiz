<!-- 正式答题页与访客试答共用的科目进度栏，只有试答允许点击切换科目。 -->
<script setup lang="ts">
import type { ExamModuleState } from '@/api/exam'
import { t } from '@/locales'

type ModuleSummary = Pick<
  ExamModuleState,
  'code' | 'label' | 'totalQuestions' | 'durationSeconds'
> & {
  status?: ExamModuleState['status']
}

defineProps<{
  modules: ModuleSummary[]
  currentIndex?: number
  selectable?: boolean
}>()
const emit = defineEmits<{ select: [index: number] }>()

// 分段时长来自试卷配置，统一按分钟展示。
function formatModuleMinutes(durationSeconds: number): number {
  return Math.round(Math.max(0, durationSeconds) / 60)
}
</script>

<template>
  <ol class="module-progress">
    <li
      v-for="(module, index) in modules"
      :key="module.code"
      :class="{
        'module-progress__item--active': index === currentIndex,
        'module-progress__item--completed': module.status === 'completed',
      }"
    >
      <button
        v-if="selectable"
        type="button"
        :aria-current="index === currentIndex ? 'step' : undefined"
        @click="emit('select', index)"
      >
        {{ t(module.label) }}
        <slot name="marker" :index="index" />
      </button>
      <span v-else
        ><slot :module="module">{{ t(module.label) }}</slot></span
      >
      <small>
        {{
          t('{p0} 题 · {p1} 分钟', {
            p0: t(module.totalQuestions),
            p1: t(formatModuleMinutes(module.durationSeconds)),
          })
        }}
      </small>
    </li>
  </ol>
</template>

<style scoped>
.module-progress {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.module-progress li {
  display: flex;
  min-width: 0;
  align-items: flex-start;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  color: var(--color-ink-muted);
  font-size: var(--text-xs);
}

.module-progress li small {
  color: var(--color-ink-muted);
  font-size: inherit;
}

.module-progress li.module-progress__item--active {
  border-color: var(--color-ink);
  color: var(--color-ink);
}

.module-progress li:has(button) {
  position: relative;
}

.module-progress button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: transparent;
  padding: 0;
  border: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.module-progress button::after {
  content: '';
  position: absolute;
  inset: 0;
}

.module-progress li:has(button:hover),
.module-progress li:focus-within {
  border-color: var(--color-ink);
  color: var(--color-ink);
}

@media (max-width: 900px) {
  .module-progress {
    display: flex;
    flex-wrap: wrap;
  }

  .module-progress li {
    min-width: 112px;
  }
}
</style>
