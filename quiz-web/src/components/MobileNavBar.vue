<!-- 全站移动端导航：共用顶部下拉菜单和账户入口。 -->
<template>
  <div class="home-mobile-nav">
    <header class="home-mobile-nav__bar">
      <button
        class="home-mobile-nav__brand-button"
        type="button"
        :aria-label="t('AceMock 返回首页')"
        @click="goHome"
      >
        <img :src="brandIconUrl" alt="" />
        <span>AceMock</span>
      </button>
      <button
        class="home-mobile-nav__trigger"
        type="button"
        :aria-label="t(menuOpen ? '收起' : '导航')"
        :aria-expanded="menuOpen"
        aria-controls="global-mobile-menu"
        @click="menuOpen ? closeMenu() : openMenu()"
      >
        <span class="home-mobile-nav__hamburger" aria-hidden="true"></span>
      </button>
      <div class="home-mobile-nav__tools">
        <button
          v-if="!auth.isLoggedIn"
          class="home-mobile-nav__login"
          type="button"
          @click="navigate('/login')"
        >
          {{ t('登录') }}
        </button>
        <div v-else ref="accountRef" class="home-mobile-nav__account">
          <button
            class="home-mobile-nav__account-trigger"
            type="button"
            :aria-expanded="accountMenuOpen"
            aria-controls="mobile-account-menu"
            @click.stop="toggleAccountMenu"
          >
            <strong>{{ auth.user?.username }}</strong>
            <span
              :class="{
                'is-highlighted': accountMetaHighlighted,
                'is-pending': accountMetaPending,
              }"
              >{{ t(accountMetaLabel) }}</span
            >
          </button>
          <Transition name="mobile-account-menu">
            <div
              v-if="accountMenuOpen"
              id="mobile-account-menu"
              class="home-mobile-nav__account-menu"
              @click.stop
            >
              <button class="is-danger" type="button" @click="requestLogout">
                {{ t('退出登录') }}
              </button>
            </div>
          </Transition>
        </div>
        <LanguageSwitcher @click="closeMenu" />
      </div>
    </header>

    <div v-if="menuOpen" class="menu-backdrop" aria-hidden="true" @click="closeMenu"></div>
    <Transition name="home-mobile-menu">
      <div
        v-if="menuOpen"
        id="global-mobile-menu"
        ref="overlayRef"
        class="home-mobile-nav__overlay"
        tabindex="-1"
      >
        <nav class="home-mobile-nav__menu" :aria-label="t('主要导航')">
          <button
            v-for="item in menuItems"
            :key="item.key"
            type="button"
            @click="selectMenuItem(item)"
          >
            {{ t(item.label) }}
          </button>
          <button class="home-mobile-nav__collapse" type="button" @click="closeMenu">
            <el-icon><ArrowUp /></el-icon>{{ t('收起') }}
          </button>
        </nav>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { t, useSiteLocale } from '@/locales'
import { ArrowUp } from '@element-plus/icons-vue'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'

import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import brandIconUrl from '@/assets/brand/acemock-icon.png'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'

interface MobileMenuItem {
  key: string
  label: string
  path: string | null
}

const props = withDefaults(
  defineProps<{
    currentExam?: ActiveExamType | null
    accountMetaLabel?: string
    accountMetaPending?: boolean
    accountMetaHighlighted?: boolean
  }>(),
  {
    currentExam: null,
    accountMetaLabel: '免费用户',
    accountMetaPending: false,
    accountMetaHighlighted: false,
  },
)

const emit = defineEmits<{
  home: []
  navigate: [path: string]
  logout: []
}>()

const auth = useAuthStore()
const { homePath } = useSiteLocale()
const menuOpen = ref(false)
const accountMenuOpen = ref(false)
const overlayRef = ref<HTMLElement | null>(null)
const accountRef = ref<HTMLElement | null>(null)

// 考试介绍默认跟随首页当前备考目标，目标缺失时使用 TMUA 公共介绍。
const examIntroPath = computed(() => `/exam-intro/${(props.currentExam || 'TMUA').toLowerCase()}`)

// 移动端主导航覆盖前台核心学习模块，账户设置统一从个人中心进入。
const menuItems = computed<MobileMenuItem[]>(() => [
  { key: 'home', label: '首页', path: null },
  { key: 'assessment', label: '诊断测试', path: '/assessment' },
  { key: 'question-bank', label: '学习平台', path: '/question-bank' },
  { key: 'mock-exams', label: '模考中心', path: '/mock-exams' },
  {
    key: 'mistake-notebook',
    label: '错题本',
    path: props.currentExam
      ? `/mistake-notebook?examType=${encodeURIComponent(props.currentExam)}`
      : '/mistake-notebook',
  },
  { key: 'exam-intro', label: '考试介绍', path: examIntroPath.value },
  ...(auth.isLoggedIn ? [{ key: 'profile', label: '个人中心', path: '/profile' }] : []),
])

// 展开菜单后把焦点放到第一个入口，便于键盘和读屏用户继续操作。
function openMenu(): void {
  accountMenuOpen.value = false
  menuOpen.value = true
  void nextTick(() => overlayRef.value?.focus())
}

// 收起菜单并恢复当前页面内容区域。
function closeMenu(): void {
  menuOpen.value = false
}

// 首页入口先关闭菜单，再由公共导航决定滚动定位或返回首页。
function goHome(): void {
  closeMenu()
  emit('home')
}

// 站内菜单只表达目标路径，认证和访问权限继续由全局路由守卫处理。
function navigate(path: string): void {
  accountMenuOpen.value = false
  closeMenu()
  emit(
    'navigate',
    path === '/login' ? `/login?redirect=${encodeURIComponent(homePath.value)}` : path,
  )
}

// 已登录用户点击右上角账户摘要时切换个人菜单。
function toggleAccountMenu(): void {
  closeMenu()
  accountMenuOpen.value = !accountMenuOpen.value
}

// 退出动作交由公共导航处理，移动组件只负责关闭本地菜单。
function requestLogout(): void {
  accountMenuOpen.value = false
  emit('logout')
}

// 点击账户区域外时收起下拉，避免菜单遮挡页面内容。
function handleDocumentPointerDown(event: PointerEvent): void {
  if (!accountRef.value?.contains(event.target as Node)) accountMenuOpen.value = false
}

// 菜单项区分首页入口和普通站内路由两种动作。
function selectMenuItem(item: MobileMenuItem): void {
  if (item.path) navigate(item.path)
  else goHome()
}

// 菜单打开时允许 Escape 快速收起。
function handleEscape(event: KeyboardEvent): void {
  if (event.key !== 'Escape') return
  closeMenu()
  accountMenuOpen.value = false
}

watch([menuOpen, accountMenuOpen], ([menu, account]) => {
  document.body.classList.toggle('home-mobile-nav-open', menu)
  if (menu || account) document.addEventListener('keydown', handleEscape)
  else document.removeEventListener('keydown', handleEscape)
  if (account) document.addEventListener('pointerdown', handleDocumentPointerDown)
  else document.removeEventListener('pointerdown', handleDocumentPointerDown)
})

onBeforeUnmount(() => {
  document.body.classList.remove('home-mobile-nav-open')
  document.removeEventListener('keydown', handleEscape)
  document.removeEventListener('pointerdown', handleDocumentPointerDown)
})
</script>

<style scoped>
:global(body.home-mobile-nav-open) {
  overflow: hidden;
}

.home-mobile-nav {
  display: none;
}

@media (max-width: 860px) {
  .home-mobile-nav {
    --mobile-header: 44px;
    --mobile-inset: clamp(16px, 4.5vw, 28px);
    --mobile-line: #dce8f5;
    --language-hover-text: #14252c;
    color: #101c26;

    position: sticky;
    top: 0;
    z-index: 220;
    display: block;
    flex: 0 0 auto;
    align-self: stretch;
    width: 100%;
    min-width: 0;
    max-width: 100vw;
  }

  .home-mobile-nav__bar {
    position: relative;
    z-index: 231;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr);
    align-items: center;
    height: var(--mobile-header);
    padding-inline: var(--mobile-inset);
    border-bottom: 1px solid var(--mobile-line);
    background: #fff;
  }

  .home-mobile-nav :where(button:not(.language-switcher)) {
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .home-mobile-nav__bar > button,
  .home-mobile-nav__tools > .home-mobile-nav__login {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
    font-size: 14px;
    font-weight: 600;
  }

  .home-mobile-nav .home-mobile-nav__brand-button {
    justify-self: start;
    gap: 7px;
    color: #0c1c3d;
    font-size: 17px;
    white-space: nowrap;
  }

  .home-mobile-nav__brand-button span {
    font-weight: 700;
  }

  .home-mobile-nav__brand-button img {
    width: 28px;
    height: 28px;
    transform: scale(1.5);
  }

  .home-mobile-nav__hamburger {
    width: 17px;
    height: 9px;
    border-block: 2px solid currentColor;
  }

  .home-mobile-nav__tools {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-right: -10px;
    min-width: 0;
  }

  .home-mobile-nav__tools .language-switcher {
    height: var(--mobile-header);
  }

  .home-mobile-nav__account {
    position: relative;
    min-width: 0;
  }

  .home-mobile-nav__account-trigger {
    grid-template-columns: minmax(0, 1fr);
    width: 100%;
    min-height: 44px;
    display: grid;
    align-content: center;
    justify-items: end;
    padding: 4px 0;
    line-height: 1.25;
  }

  .home-mobile-nav__account-trigger strong,
  .home-mobile-nav__account-trigger span {
    display: block;
    overflow: hidden;
    max-width: 100%;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .home-mobile-nav__account-trigger strong {
    font-size: 12px;
    font-weight: 700;
  }

  .home-mobile-nav__account-trigger span {
    color: #566980;
    font-size: 11px;
  }

  .home-mobile-nav__account-trigger span.is-highlighted {
    color: #955400;
    font-weight: 700;
  }

  .home-mobile-nav__account-menu {
    position: absolute;
    z-index: 240;
    top: calc(100% + 8px);
    right: 0;
    width: 96px;
    padding: 7px;
    border: 1px solid #e6e8ec;
    border-radius: 10px;
    background: #fff;
    box-shadow: 0 14px 34px rgb(15 23 42 / 20%);
    color: #252a32;
  }

  .home-mobile-nav__account-menu button {
    width: 100%;
    min-height: 40px;
    padding: 0 11px;
    border-radius: 7px;
    text-align: left;
    font-size: 13px;
  }

  .home-mobile-nav__account-menu button:hover {
    background: #f4f6f7;
  }

  .home-mobile-nav__account-menu button.is-danger {
    color: #dd4f4f;
  }

  .menu-backdrop {
    position: fixed;
    inset: var(--mobile-header) 0 0;
    z-index: 229;
    background: rgb(12 28 54 / 14%);
  }

  .home-mobile-nav__overlay {
    position: fixed;
    z-index: 230;
    inset: var(--mobile-header) 0 auto;
    display: grid;
    overflow-y: auto;
    background: #fff;
    height: calc(100dvh / 3 - var(--mobile-header));
    border-radius: 0 0 16px 16px;
    box-shadow: 0 8px 28px rgb(19 40 68 / 10%);
    overscroll-behavior: contain;
  }

  .home-mobile-nav__menu {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: minmax(34px, 1fr);
    align-items: stretch;
    gap: 0;
    padding: 4px var(--mobile-inset);
  }

  .home-mobile-nav__menu button {
    min-height: 0;
    padding: 0 4px;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: normal;
    border-radius: 8px;
  }

  .home-mobile-nav__menu button:active {
    background: #eff5fc;
  }

  .home-mobile-nav__menu .home-mobile-nav__collapse {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #566980;
    gap: 4px;
  }

  .home-mobile-nav__overlay:focus {
    outline: none;
  }

  .home-mobile-nav__menu button:focus-visible,
  .home-mobile-nav__trigger:focus-visible,
  .home-mobile-nav__login:focus-visible,
  .home-mobile-nav__account-trigger:focus-visible,
  .home-mobile-nav__account-menu button:focus-visible,
  .home-mobile-nav__brand-button:focus-visible {
    outline: 2px solid #2876df;
    outline-offset: 4px;
  }

  .home-mobile-menu-enter-active,
  .home-mobile-menu-leave-active {
    transition:
      opacity 180ms ease,
      transform 220ms ease;
  }

  .home-mobile-menu-enter-from,
  .home-mobile-menu-leave-to {
    opacity: 0;
    transform: translateY(-18px);
  }

  .mobile-account-menu-enter-active,
  .mobile-account-menu-leave-active {
    transition:
      opacity 150ms ease,
      transform 150ms ease;
  }

  .mobile-account-menu-enter-from,
  .mobile-account-menu-leave-to {
    opacity: 0;
    transform: translateY(-5px);
  }
}

@media (min-width: 520px) and (max-width: 860px) and (max-height: 600px) {
  .home-mobile-nav__menu {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-mobile-menu-enter-active,
  .home-mobile-menu-leave-active {
    transition-duration: 1ms;
  }
}
</style>
