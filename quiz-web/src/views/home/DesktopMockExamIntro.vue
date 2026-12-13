<!-- 桌面首页模考介绍与试卷目录。 -->
<script setup lang="ts">
import { Clock, Document, Right, CircleCheck } from '@element-plus/icons-vue'
import { t } from '@/locales'
import MockPaperCatalog from './MockPaperCatalog.vue'

const emit = defineEmits<{ navigate: [path: string] }>()
</script>

<template>
  <section id="home-mock-intro" class="mock-intro" aria-labelledby="mock-intro-title">
    <div class="mock-layout">
      <div class="mock-copy">
        <span class="section-eyebrow">MOCK EXAM</span>
        <h2 id="mock-intro-title">{{ t('提前进入，') }}<br />{{ t('考试的节奏。') }}</h2>
        <p>{{ t('完整模拟试卷，限时作答，') }}<br />{{ t('真实体验考试流程。') }}</p>
        <div class="mock-flow" :aria-label="t('模考流程')">
          <span><Document />{{ t('选卷') }}</span
          ><Right /><span><Clock />{{ t('限时作答') }}</span
          ><Right /><span><CircleCheck />{{ t('复盘') }}</span>
        </div>
      </div>
      <MockPaperCatalog @navigate="emit('navigate', $event)" />
    </div>
  </section>
</template>

<style scoped>
.mock-intro {
  padding: 58px 48px;
  background: linear-gradient(110deg, #eaf4ff, #e3efff 65%, #eff6ff);
  color: #17252e;
}
.mock-layout {
  max-width: 1250px;
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
  gap: 90px;
}
.section-eyebrow {
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.12em;
  color: #607d98;
}
.mock-copy h2 {
  font-size: clamp(30px, 3vw, 44px);
  line-height: 1.35;
  font-weight: 750;
  letter-spacing: -0.03em;
  margin: 13px 0 16px;
}
.mock-copy p {
  font-size: 15px;
  line-height: 1.9;
  color: #6a8196;
}
.mock-flow {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 28px;
  color: #7890a7;
  font-size: 12px;
}
.mock-flow span {
  display: flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.mock-flow svg {
  height: 15px;
  width: 15px;
}
.mock-flow > svg {
  width: 13px;
  color: #9db2c9;
}
@media (max-width: 1100px) {
  .mock-intro {
    padding: 44px 32px;
  }
  .mock-layout {
    gap: 40px;
  }
  .mock-flow {
    gap: 12px;
  }
}
</style>
