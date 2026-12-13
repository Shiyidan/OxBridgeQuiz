<!-- 应用根层：承接业务路由、访客页脚及邀请权益弹窗。 -->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import InvitationBenefitDialog from '@/components/InvitationBenefitDialog.vue'
import HomeFooter from '@/views/home/HomeFooter.vue'
import { useAuthStore } from '@/stores/auth'
import en from 'element-plus/es/locale/lang/en'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useSiteLocale } from '@/locales'

const { isEnglish, homePath } = useSiteLocale()
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

// 中英文首页自带页脚，登录和注册页保留独立的表单布局。
const showGuestFooter = computed(
  () =>
    !auth.isLoggedIn &&
    !!route.name &&
    !['home', 'home-en', 'login', 'register'].includes(String(route.name)),
)

// 从其他模块的页脚回到当前语言的首页首屏。
async function returnHome() {
  await router.push(homePath.value)
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}
</script>

<template>
  <el-config-provider :locale="isEnglish ? en : zhCn">
    <RouterView />
    <HomeFooter v-if="showGuestFooter" @scroll-top="returnHome" />
    <InvitationBenefitDialog />
  </el-config-provider>
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: var(--font-sans);
  background: #f0f2f5;
}
#app {
  min-height: 100vh;
}
</style>
