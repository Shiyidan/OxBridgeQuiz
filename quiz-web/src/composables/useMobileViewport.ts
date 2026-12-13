// 前台页面共用的移动端布局判断，与公共导航的 860px 断点保持一致。
import { onScopeDispose, readonly, shallowRef } from 'vue'

export const MOBILE_VIEWPORT_QUERY = '(max-width: 860px)'

// 只在跨越布局断点时切换视图，保留当前路由、查询参数和登录上下文。
export function useMobileViewport() {
  const viewport = window.matchMedia(MOBILE_VIEWPORT_QUERY)
  const isMobile = shallowRef(viewport.matches)

  // 旋转屏幕和调整窗口时同步当前页面的布局。
  function syncViewport(event: MediaQueryListEvent) {
    isMobile.value = event.matches
  }

  viewport.addEventListener('change', syncViewport)
  onScopeDispose(() => viewport.removeEventListener('change', syncViewport))
  return readonly(isMobile)
}
