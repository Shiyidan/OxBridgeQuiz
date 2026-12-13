<!-- 移动端布局：登录后由公共导航处理账号状态与退出，访客使用轻量导航。 -->
<script setup lang="ts">
import MobileNavBar from '@/components/MobileNavBar.vue'
import NavBar from '@/components/NavBar.vue'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'

defineProps<{ currentExam: ActiveExamType | null }>()
const emit = defineEmits<{ home: []; navigate: [path: string] }>()
const auth = useAuthStore()
</script>

<template>
  <div class="mobile-layout">
    <NavBar
      v-if="auth.isLoggedIn"
      delegate-navigation
      :mistake-exam-type="currentExam"
      @home="emit('home')"
      @navigate="emit('navigate', $event)"
    />
    <MobileNavBar
      v-else
      :current-exam="currentExam || auth.activeExamType"
      @home="emit('home')"
      @navigate="emit('navigate', $event)"
    />
    <main><slot /></main>
  </div>
</template>

<style scoped src="../styles/layout.css"></style>
