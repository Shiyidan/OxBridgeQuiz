<!-- 首页与访客模块共用页脚，提供产品入口、考试介绍、协议及联系方式。 -->
<script setup lang="ts">
import { t } from '@/locales'
import { useAuthStore } from '@/stores/auth'

import brandIconUrl from '@/assets/brand/acemock-icon.png'
import contactQrUrl from '@/assets/home/contact-qr.png'
import wechatQrUrl from '@/assets/home/wechat-study-group-qr.jpg'

const emit = defineEmits<{
  'scroll-top': []
}>()
const auth = useAuthStore()

// 页脚链接由路由接管，切换模块时清除上一页底部的滚动位置。
function handleLinkClick(event: MouseEvent) {
  if (event.target instanceof HTMLAnchorElement) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }
}
</script>

<template>
  <footer class="home-marketing-footer" :aria-label="t('网站页脚')">
    <div class="home-footer-inner home-footer-layout">
      <div class="home-footer-brand">
        <button
          class="home-footer-brand-button"
          type="button"
          :aria-label="t('返回 AceMock 首页顶部')"
          @click="emit('scroll-top')"
        >
          <span class="home-footer-brand-mark" aria-hidden="true">
            <img :src="brandIconUrl" alt="" class="home-footer-brand-logo" />
          </span>
          <strong>{{ t('AceMock 云舟备考') }}</strong>
        </button>
        <p>{{ t('真题诊断，学练一体，让备考更有方向。') }}</p>
      </div>

      <nav class="home-footer-links" :aria-label="t('页脚链接')" @click.exact="handleLinkClick">
        <div class="home-footer-link-group home-footer-products">
          <h2 class="home-footer-group-title">{{ t('产品支持') }}</h2>
          <router-link to="/assessment">{{ t('诊断测试') }}</router-link>
          <router-link to="/question-bank">{{ t('学习平台') }}</router-link>
          <router-link to="/mock-exams">{{ t('模考中心') }}</router-link>
          <router-link
            :to="{
              path: '/mistake-notebook',
              query: auth.isLoggedIn ? { examType: auth.activeExamType } : undefined,
            }"
            >{{ t('错题本') }}</router-link
          >
          <router-link to="/profile">{{ t('个人中心') }}</router-link>
        </div>
        <div class="home-footer-link-group">
          <h2 class="home-footer-group-title">{{ t('考试介绍') }}</h2>
          <router-link to="/exam-intro/esat">{{ t('ESAT 考试') }}</router-link>
          <router-link to="/exam-intro/tmua">{{ t('TMUA 考试') }}</router-link>
        </div>
        <div class="home-footer-link-group">
          <h2 class="home-footer-group-title">{{ t('协议') }}</h2>
          <router-link to="/legal/user-agreement">{{ t('用户协议') }}</router-link>
          <router-link to="/legal/privacy-policy">{{ t('隐私政策') }}</router-link>
          <router-link to="/legal/membership-service-agreement">{{
            t('会员服务协议')
          }}</router-link>
        </div>
      </nav>

      <section class="home-footer-contact" aria-labelledby="home-footer-contact-title">
        <h2 id="home-footer-contact-title" class="home-footer-group-title">
          {{ t('联系我们') }}
        </h2>
        <div class="home-footer-contact-codes">
          <div class="home-footer-contact-code">
            <!-- 以视窗展示原图二维码区域并保留扫码所需的白边。 -->
            <svg
              viewBox="126 420 748 748"
              class="home-footer-contact-qr"
              role="img"
              :aria-label="t('AceMock 微信联系二维码')"
            >
              <image :href="wechatQrUrl" width="1000" height="1478" />
            </svg>
            <p>{{ t('微信') }}</p>
          </div>
          <div class="home-footer-contact-code">
            <img
              :src="contactQrUrl"
              :alt="t('AceMock 小红书二维码')"
              class="home-footer-contact-qr"
            />
            <p>{{ t('小红书') }}</p>
          </div>
        </div>
      </section>
    </div>

    <div class="home-footer-bottom">
      <div class="home-footer-inner home-footer-bottom-inner">
        <span>{{ t('© 2026 AceMock 云舟备考 · 上海解航云舟科技有限公司') }}</span>
        <a
          class="home-footer-registration"
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener noreferrer"
          >{{ t('沪ICP备2026034877号') }}</a
        >
      </div>
    </div>
  </footer>
</template>

<style scoped>
.home-marketing-footer {
  --footer-muted: #536780;
  --footer-line: #dbe5f1;
  position: relative;
  border-top: 1px solid var(--footer-line);
  background: #f6f9fd;
  color: #172032;
}

.home-footer-inner {
  width: min(var(--fluid-shell-width), calc(100% - 82px));
  margin-inline: auto;
}

.home-footer-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(max-content, 1.6fr) auto;
  align-items: start;
  column-gap: clamp(32px, 16vw - 128px, 96px);
  padding-block: 44px 36px;
}

.home-footer-brand-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 12px;
  overflow: hidden;
}

.home-footer-brand-logo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: scale(1.45);
}
.home-footer-brand-button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  border: 0;
  color: inherit;
  background: transparent;
  cursor: pointer;
}

.home-footer-brand-button strong {
  font-size: 18px;
  font-weight: 650;
  line-height: 1.4;
}

.home-footer-brand p {
  margin: 14px 0 0;
  color: var(--footer-muted);
  font-size: 13px;
  line-height: 1.8;
  text-wrap: balance;
}

.home-footer-links {
  display: grid;
  grid-template-columns: repeat(3, max-content);
  justify-content: space-between;
  column-gap: 24px;
}

.home-footer-link-group {
  display: grid;
  align-content: start;
  justify-items: start;
  row-gap: 8px;
}

.home-footer-group-title {
  grid-column: 1 / -1;
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 650;
  line-height: 22px;
}

.home-footer-link-group a {
  color: var(--footer-muted);
  font-size: 13px;
  line-height: 22px;
  text-decoration: none;
  transition: color 160ms ease;
}

.home-footer-link-group a:hover,
.home-footer-registration:hover {
  color: #2855e8;
}

.home-footer-contact .home-footer-group-title {
  margin-bottom: 14px;
  text-align: center;
}

.home-footer-contact-codes {
  display: flex;
  justify-content: center;
  gap: 18px;
}

.home-footer-contact-qr {
  display: block;
  width: 88px;
  height: 88px;
  border: 1px solid var(--footer-line);
  border-radius: 8px;
  background: #fff;
  object-fit: contain;
}

.home-footer-contact-code p {
  margin: 6px 0 0;
  color: var(--footer-muted);
  font-size: 12px;
  line-height: 18px;
  text-align: center;
}

.home-footer-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 24px;
  padding-block: 18px;
  border-top: 1px solid var(--footer-line);
  color: #63758a;
  font-size: 12px;
  line-height: 20px;
  text-wrap: balance;
  word-break: keep-all;
}

.home-footer-registration {
  color: inherit;
  text-decoration: none;
  transition: color 160ms ease;
}

@media (max-width: 1180px) {
  .home-footer-inner {
    width: calc(100% - 52px);
  }
}

@media (max-width: 1000px) {
  .home-footer-layout {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 26px 6vw;
    padding-block: 32px;
  }

  .home-footer-contact {
    grid-area: 1 / 2 / 3 / 3;
    align-self: center;
  }

  .home-footer-links {
    grid-column: 1;
    column-gap: 16px;
  }
}

@media (max-width: 860px) {
  .home-footer-inner {
    width: calc(100% - 36px);
  }
}

@media (max-width: 740px) {
  .home-footer-layout {
    grid-template-columns: minmax(0, 1fr);
    padding-block: 28px 24px;
  }

  .home-footer-brand p {
    margin-top: 10px;
  }

  .home-footer-contact {
    grid-area: auto;
    padding-top: 22px;
    border-top: 1px solid var(--footer-line);
  }

  .home-footer-contact-codes {
    gap: 12px;
  }

  .home-footer-contact-qr {
    width: 80px;
    height: 80px;
  }

  .home-footer-bottom-inner {
    flex-direction: column;
    align-items: flex-start;
    padding-block: 14px;
  }
}

@media (max-width: 560px) {
  .home-footer-brand-mark {
    width: 38px;
    height: 38px;
  }
}

@media (max-width: 520px) {
  .home-footer-links {
    column-gap: 10px;
  }

  .home-footer-link-group {
    row-gap: 4px;
  }

  .home-footer-link-group a {
    padding-block: 4px;
  }

  .home-footer-links:lang(en) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 18px;
  }

  .home-footer-products:lang(en) {
    grid-row: 1 / 3;
  }
}

@media (max-width: 359px) {
  .home-footer-link-group a {
    font-size: 12px;
  }
}
</style>
