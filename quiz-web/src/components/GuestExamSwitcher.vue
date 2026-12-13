<!-- 诊断、学习和模考目录共用的访客考试切换，仅改变本次浏览的考试。 -->
<script setup lang="ts">
import { t } from '@/locales'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const exams = ['ESAT', 'TMUA'] as const
</script>

<template>
  <el-radio-group
    v-if="!auth.isLoggedIn"
    class="guest-exams"
    :aria-label="t('选择备考考试')"
    :model-value="auth.activeExamType"
    @update:model-value="auth.setActiveExamType"
  >
    <el-radio-button v-for="exam in exams" :key="exam" :value="exam">{{ exam }}</el-radio-button>
  </el-radio-group>
</template>

<style scoped>
.guest-exams {
  --el-color-primary: var(--color-ink);
  flex-wrap: nowrap;
}
.guest-exams :deep(.el-radio-button__inner) {
  padding: 9px 12px;
  font-size: 13px;
  font-weight: 600;
}
</style>
