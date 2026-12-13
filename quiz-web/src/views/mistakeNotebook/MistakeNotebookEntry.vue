<!-- 错题本入口：游客浏览公开复盘内容，登录后才挂载个人错题和收藏列表。 -->
<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useAuthStore } from '@/stores/auth'

const MistakeNotebookView = defineAsyncComponent(() => import('./MistakeNotebookView.vue'))
const GuestMistakeIntro = defineAsyncComponent(() => import('./GuestMistakeIntro.vue'))
const auth = useAuthStore()
</script>

<template>
  <MistakeNotebookView v-if="auth.isLoggedIn" />
  <GuestMistakeIntro v-else />
</template>
