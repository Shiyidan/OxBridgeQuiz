<!-- 错题解析右侧时间轴：倒序展示原错误记录及每次重做的结果。 -->
<template>
  <aside class="attempt-timeline" :aria-label="t('答题轨迹')">
    <header class="attempt-timeline__header">
      <span>{{ t('答题轨迹') }}</span>
      <p>{{ t('共 {p0} 次记录，最近一次优先', { p0: t(total) }) }}</p>
    </header>

    <div v-if="loading" class="attempt-timeline__state">
      <el-skeleton :rows="4" animated />
    </div>
    <div v-else-if="error" class="attempt-timeline__state attempt-timeline__state--error">
      <p>{{ t(error) }}</p>
      <AppButton type="secondary" size="small" @click="$emit('retry')">{{
        t('重新加载')
      }}</AppButton>
    </div>
    <div v-else-if="!items.length" class="attempt-timeline__state">{{ t('暂无历史作答记录') }}</div>
    <el-timeline v-else class="attempt-timeline__list">
      <el-timeline-item
        v-for="(item, index) in items"
        :key="item.id"
        :timestamp="formatAttemptTime(item.submittedAt)"
        :type="item.isCorrect ? 'success' : isAnsweredAttempt(item) ? 'danger' : 'info'"
        placement="top"
      >
        <article class="attempt-card">
          <div class="attempt-card__meta">
            <span class="attempt-card__source" :class="`attempt-card__source--${item.sourceType}`">
              {{ t(item.sourceLabel) }}
            </span>
            <span>{{ t(attemptSequenceLabel(index)) }}</span>
          </div>
          <h3 :title="t(attemptSourceTitle(item))">{{ t(attemptSourceTitle(item)) }}</h3>
          <p :class="{ 'attempt-card__answer--empty': !isAnsweredAttempt(item), 'attempt-card__answer--correct': item.isCorrect }">
            {{ attemptAnswerLabel(item) }}
          </p>
          <small v-if="item.durationSeconds > 0"
            >{{ t('本题用时 {p0}', { p0: t(formatDuration(item.durationSeconds)) }) }}
          </small>
        </article>
      </el-timeline-item>
    </el-timeline>
  </aside>
</template>

<script setup lang="ts">
import { i18n, t } from '@/locales'
import { notebookLabel } from './notebookLabel'

import type { MistakeAttemptHistoryItem } from '@/api/exam'
import AppButton from '@/components/AppButton.vue'

const props = defineProps<{
  items: MistakeAttemptHistoryItem[]
  total: number
  moduleLabel?: string
  loading: boolean
  error: string
}>()

defineEmits<{
  retry: []
}>()

const attemptTimeFormatter = new Intl.DateTimeFormat(
  i18n.global.locale.value === 'en' ? 'en-GB' : 'zh-CN',
  {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  },
)

// 来源标题与当前题目模块合并展示，减少轨迹卡片中的重复说明行。
function attemptSourceTitle(item: MistakeAttemptHistoryItem): string {
  const title = t(item.sourceTitle)
  return props.moduleLabel ? `${title} - ${notebookLabel(props.moduleLabel)}` : title
}

// 时间轴以服务端保存的交卷时间展示，避免把保存时间误称为精确点击答案的时刻。
function formatAttemptTime(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '时间未知' : attemptTimeFormatter.format(date)
}

// 回答状态同时检查状态码和答案内容，兼容早期记录缺少标准状态的情况。
function isAnsweredAttempt(item: MistakeAttemptHistoryItem): boolean {
  return item.answerState === 'answered' && Boolean(item.selectedAnswer)
}

// 按合并后的轨迹编号，最新一条额外给出明确提示。
function attemptSequenceLabel(index: number): string {
  return index === 0 ? '最近一次' : `第 ${props.total - index} 次`
}

// 未作答单独展示，已选答案标明此次判分。
function attemptAnswerLabel(item: MistakeAttemptHistoryItem): string {
  if (!isAnsweredAttempt(item)) return t('本次未作答')
  return t(item.isCorrect ? '回答：{p0} · 正确' : '回答：{p0} · 错误', { p0: item.selectedAnswer })
}

// 单题用时采用紧凑分秒格式，适配窄侧栏展示。
function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.round(seconds))
  const minutes = Math.floor(safeSeconds / 60)
  const remainder = safeSeconds % 60
  return minutes ? `${minutes}分${remainder}秒` : `${remainder}秒`
}
</script>

<style scoped>
.attempt-timeline {
  position: sticky;
  top: 84px;
  min-width: 0;
  overflow-x: hidden;
  padding: 20px 18px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
}

.attempt-timeline__header {
  margin-bottom: 22px;
}

.attempt-timeline__header > span {
  display: block;
  color: var(--color-report-orange);
  font-size: 14px;
  font-weight: var(--weight-medium);
  line-height: 1.5;
  letter-spacing: normal;
}

.attempt-timeline__header h2 {
  margin: 6px 0 4px;
  color: var(--color-ink);
  font-size: 18px;
}

.attempt-timeline__header p {
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 12px;
}

.attempt-timeline__state {
  padding: 20px 2px 28px;
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
}

.attempt-timeline__state p {
  margin: 0 0 12px;
}

.attempt-timeline__state--error {
  color: var(--color-danger);
}

.attempt-timeline__list.el-timeline {
  --el-timeline-node-size-normal: 6px;
  padding: 0;
}

.attempt-card {
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-md);
  background: var(--color-surface-alt);
}

.attempt-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
  color: var(--color-ink-muted);
  font-size: 11px;
}

.attempt-card__source {
  display: inline-flex;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--color-warning-bg);
  color: var(--color-report-orange);
  font-weight: var(--weight-semi);
}

.attempt-card__source--diagnostic {
  background: #eef4ff;
  color: var(--color-report-blue);
}

.attempt-card__source--question-bank {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.attempt-card__source--mock-exam {
  background: var(--color-report-purple-soft);
  color: var(--color-report-purple);
}

.attempt-card h3 {
  display: -webkit-box;
  overflow: hidden;
  margin: 10px 0 8px;
  color: var(--color-ink);
  font-size: 13px;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.attempt-card p {
  margin: 0;
  color: var(--color-danger);
  font-size: 13px;
  font-weight: var(--weight-semi);
}

.attempt-card .attempt-card__answer--correct {
  color: var(--color-success);
}

.attempt-card .attempt-card__answer--empty {
  color: var(--color-ink-muted);
}

.attempt-card small {
  display: block;
  margin-top: 6px;
  color: var(--color-ink-muted);
  font-size: 11px;
}

/* 时间与小圆点保留轴线关系，记录卡片占满内容区以保持左右留白一致。 */
:deep(.el-timeline-item.is-start .el-timeline-item__wrapper) {
  top: 0;
  padding-left: 0;
}

:deep(.el-timeline-item.is-start .el-timeline-item__node) {
  top: 5px;
  left: 0;
}

:deep(.el-timeline-item:last-child) {
  padding-bottom: 0;
}

:deep(.el-timeline-item__timestamp) {
  color: var(--color-ink-muted);
  font-size: 11px;
  line-height: 16px;
}

:deep(.el-timeline-item__timestamp.is-top) {
  padding: 0 0 0 16px;
  margin-bottom: 8px;
}

:deep(.el-timeline-item.is-start .el-timeline-item__tail) {
  top: 14px;
  bottom: 0;
  left: 2.5px;
  height: auto;
  border-left-width: 1px;
  border-left-color: var(--color-line);
}

@media (max-width: 1100px) {
  .attempt-timeline {
    position: static;
  }
}
</style>
