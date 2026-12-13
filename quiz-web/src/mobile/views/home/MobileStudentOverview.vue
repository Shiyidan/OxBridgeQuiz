<!-- 登录后移动首页：在移动端首屏呈现当前任务和学习进度。 -->
<script setup lang="ts">
import { Right } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import { t } from '@/locales'
import {
  useStudentOverview,
  type StudentHomeProps,
  type StudentHomeEvents,
} from '@/views/home/useStudentOverview'

const props = defineProps<StudentHomeProps>()
const emit = defineEmits<StudentHomeEvents>()
const { heroContent, handlePrimaryAction, handleSecondaryAction } = useStudentOverview(
  props,
  (path) => emit('navigate', path),
  'mobile',
)
</script>

<template>
  <section
    id="home-overview"
    class="mobile-overview"
    :aria-label="t('当前备考状态')"
    :aria-busy="loading"
  >
    <div class="welcome">
      <span>{{ t('欢迎回来，') }}{{ username }}</span>
      <button type="button" @click="emit('manage-goals')">
        {{ t('管理目标') }}<el-icon><Right /></el-icon>
      </button>
    </div>
    <div v-if="loading" class="pending" role="status">
      {{ t('正在读取你的备考记录') }}
      <el-skeleton animated :rows="3" />
    </div>
    <div v-else-if="error" class="pending" role="alert">
      {{ t('首页记录暂时无法载入') }}
      <AppButton type="secondary" @click="emit('retry')">{{ t('重新加载') }}</AppButton>
    </div>
    <template v-else>
      <h1>{{ t(heroContent.title) }}</h1>
      <p class="description">{{ t(heroContent.description || heroContent.kicker) }}</p>
      <div class="overview-actions">
        <template v-if="state === 'no-goal'">
          <AppButton @click="emit('select-exam', 'ESAT')">{{ t('选择 ESAT') }}</AppButton>
          <AppButton type="secondary" @click="emit('select-exam', 'TMUA')">{{
            t('选择 TMUA')
          }}</AppButton>
        </template>
        <template v-else>
          <AppButton :icon="Right" icon-position="right" @click="handlePrimaryAction">
            {{ t(state === 'progress' ? '诊断测试' : heroContent.primary) }}
          </AppButton>
          <AppButton v-if="heroContent.secondary" type="secondary" @click="handleSecondaryAction">
            {{ t(heroContent.secondary) }}
          </AppButton>
        </template>
      </div>
      <aside class="study-status">
        <header>
          {{ t(currentExam ? '当前考试' : '当前目标') }}
          <strong>{{ currentExam || t('尚未选择') }}</strong>
        </header>
        <div class="milestone">
          <strong>{{ t(heroContent.goodTitle) }}</strong>
          <p>{{ t(heroContent.goodDetail) }}</p>
        </div>
        <div class="milestone next">
          <strong>{{ t(heroContent.focusTitle) }}</strong>
          <p>{{ t(heroContent.focusDetail) }}</p>
        </div>
      </aside>
    </template>
  </section>
</template>

<style scoped src="./overview.css"></style>
