<!-- 桌面与移动首页共用的学习平台入口，沿用题库的考纲、图解和推导版式。 -->
<script setup lang="ts">
import { ArrowRight, Right } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import { t } from '@/locales'
import HomeStaticLesson from './HomeStaticLesson.vue'

const emit = defineEmits<{ navigate: [path: string] }>()
const topics = [
  '根式',
  '二次函数与方程',
  '代入法解联立方程',
  '一次与二次不等式',
  '多项式操作与定理',
  '函数与常见函数性质',
]
</script>

<template>
  <section
    id="home-learning-intro"
    class="study-preview learning-intro"
    aria-labelledby="learning-intro-title"
  >
    <div class="preview">
      <header class="copy">
        <div>
          <p class="eyebrow">02 / STUDY CENTRE</p>
          <h2 id="learning-intro-title">{{ t('看懂一道题，学会一类题。') }}</h2>
          <p class="summary">
            {{ t('从诊断中发现的薄弱点出发，跟着图解理清思路，再用不同难度的同类题检验自己。') }}
          </p>
        </div>
        <AppButton :icon="Right" icon-position="right" @click="emit('navigate', '/question-bank')">
          {{ t('探索学习平台') }}
        </AppButton>
      </header>
      <div class="lesson-workspace">
        <header class="workspace-heading">
          <span><i aria-hidden="true"></i>{{ t('试题库') }}</span>
          <div class="workspace-modes">
            <span class="current-mode">{{ t('学习') }}</span>
            <span class="workspace-practice-label">{{ t('做题') }}</span>
          </div>
        </header>
        <div class="lesson-body">
          <aside class="chapter-nav" :aria-label="t('考纲节选')">
            <span class="chapter-caption">{{ t('考纲节选') }}</span>
            <ul class="chapter-tree">
              <li>
                <span class="chapter-heading chapter-heading--open">
                  <ArrowRight class="chapter-chevron" aria-hidden="true" />{{ t('代数与函数') }}
                </span>
                <ul class="chapter-children">
                  <li v-for="topic in topics" :key="topic">
                    <span
                      class="chapter-label"
                      :class="{ 'selected-chapter': topic === '函数与常见函数性质' }"
                      >{{ t(topic) }}</span
                    >
                  </li>
                </ul>
              </li>
              <li v-for="chapter in ['数列与级数', '坐标几何', '三角']" :key="chapter">
                <span class="chapter-heading">
                  <ArrowRight class="chapter-chevron" aria-hidden="true" />{{ t(chapter) }}
                </span>
              </li>
            </ul>
          </aside>
          <HomeStaticLesson subject="tmua-math2" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped src="./home-study-preview.css"></style>
<style scoped>
.learning-intro {
  --accent: #236971;
  background: linear-gradient(112deg, #f2fbfc, #e0f4f6);
}
.workspace-practice-label {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 5px;
  color: #17252e;
  font-size: 12px;
  font-weight: 600;
}
.lesson-workspace {
  overflow: hidden;
  border: 1px solid #e0e8f0;
  border-radius: 17px;
  background: #fff;
  box-shadow: 0 5px 26px #284f7510;
}
.workspace-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 43px;
  border-bottom: 1px solid #eef2f6;
  padding: 0 24px;
  font-size: 12px;
  color: #8797a7;
}
.workspace-heading i {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #7ab6fc;
  margin-right: 8px;
}
.workspace-modes {
  display: flex;
  align-items: stretch;
  height: 100%;
  gap: 35px;
}
.current-mode {
  display: flex;
  align-items: center;
  padding: 0 28px;
  border-bottom: 2px solid #d1f353;
  color: #17252e;
  font-weight: 650;
}
.lesson-body {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  min-height: 270px;
  padding: 12px 0;
}
.chapter-nav {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  gap: 12px;
  padding: 12px 16px;
  border-right: 1px solid #edf1f5;
}
.chapter-caption {
  padding-left: 5px;
  font-size: 10px;
  letter-spacing: 0.1em;
  color: #8b9aaa;
}
.chapter-tree,
.chapter-children {
  list-style: none;
  padding: 0;
  margin: 0;
}
.chapter-heading {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 3px;
  font-size: 12px;
  line-height: 1.6;
  color: #718397;
}
.chapter-heading--open {
  color: #243646;
  font-weight: 650;
}
.chapter-chevron {
  width: 10px;
  height: 10px;
  margin-top: 4px;
  flex-shrink: 0;
  color: #a3b2c2;
}
.chapter-heading--open .chapter-chevron {
  transform: rotate(90deg);
  color: #718397;
}
.chapter-children {
  margin: 1px 0 5px 8px;
  border-left: 1px solid #e5edf4;
}
.chapter-label {
  display: block;
  padding: 6px 10px 6px 16px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.8;
  color: #718397;
}
.selected-chapter {
  padding-left: 15px;
  margin-left: -1px;
  border-left: 2px solid #c8ef39;
  color: #32472a;
  font-weight: 700;
  background: linear-gradient(90deg, #f5fbe8, transparent);
}

.static-lesson {
  min-width: 0;
  align-self: center;
}
@media (max-width: 1200px) {
  .lesson-body {
    grid-template-columns: 180px minmax(0, 1fr);
  }
  .chapter-nav {
    padding: 12px 10px;
  }
}
@media (max-width: 1050px) {
  .lesson-body {
    display: block;
  }
  .chapter-nav {
    display: none;
  }
}
@media (max-height: 850px) {
  .lesson-body {
    padding-block: 6px;
  }
  .chapter-nav {
    padding-block: 6px;
    gap: 6px;
  }
  .chapter-label,
  .chapter-heading {
    padding-block: 4px;
    line-height: 1.5;
  }
  .static-lesson {
    padding-block: 12px;
  }
  .static-lesson :deep(.lesson-spread) {
    margin-top: 12px;
  }
  .static-lesson :deep(.reasoning-step) {
    gap: 3px;
    margin-bottom: 8px;
  }
  .static-lesson :deep(svg) {
    height: clamp(180px, 30svh, 240px);
  }
  .static-lesson :deep(.boundary) {
    line-height: 1.5;
    margin-top: 8px;
  }
}
@media (max-width: 860px) {
  .workspace-heading {
    height: 36px;
    padding: 0 14px;
  }
  .workspace-modes {
    gap: 12px;
  }
  .current-mode {
    padding-inline: 16px;
  }
  .lesson-body {
    padding: 0;
  }
  .static-lesson {
    padding: 12px;
  }
  .static-lesson :deep(h3) {
    font-size: 17px;
  }
  .static-lesson :deep(.given),
  .static-lesson :deep(.caption),
  .static-lesson :deep(.reasoning-step) {
    font-size: 13px;
    line-height: 1.5;
  }
  .static-lesson :deep(.lesson-spread) {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    margin-top: 8px;
  }
  .static-lesson :deep(svg) {
    height: auto;
    max-height: 19svh;
    margin: 0;
  }
  .static-lesson :deep(.reasoning-column) {
    padding-top: 8px;
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid #e5edf4;
  }
  .static-lesson :deep(.reasoning-step) {
    gap: 2px;
    margin-bottom: 6px;
  }
  .static-lesson :deep(.conclusion) {
    padding: 8px 10px;
  }
  .static-lesson :deep(.boundary) {
    margin-top: 6px;
    line-height: 1.5;
  }
}
@media (max-width: 860px) and (max-height: 820px) {
  .static-lesson:lang(en) :deep(.caption),
  .static-lesson:lang(en) :deep(header p) {
    display: none;
  }
}
@media (max-width: 860px) and (max-height: 700px) {
  .static-lesson :deep(header),
  .static-lesson :deep(.caption),
  .static-lesson :deep(.boundary) {
    display: none;
  }
  .static-lesson :deep(.lesson-spread) {
    margin-top: 0;
  }
}
</style>
