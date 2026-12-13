<!-- 学习平台入口：访客从产品介绍开始，已有学习任务直接进入工作区。 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import GuestLearningIntro from './GuestLearningIntro.vue'
import LearningWorkspaceView from './LearningWorkspaceView.vue'

const route = useRoute()
const auth = useAuthStore()

// 考点、难度和模式链接都带有明确的学习意图，沿用工作区的任务分流。
const showIntro = computed(
  () =>
    !auth.isLoggedIn &&
    route.name === 'question-bank' &&
    !route.query.mode &&
    !route.query.code &&
    !route.query.difficulty,
)
</script>

<template>
  <GuestLearningIntro v-if="showIntro" />
  <LearningWorkspaceView v-else />
</template>
