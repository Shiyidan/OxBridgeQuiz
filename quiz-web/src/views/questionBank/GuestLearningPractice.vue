<!-- 访客专项练习：展示数学 1 考纲与几何题量，练习和练习册沿用同一章节。 -->
<script setup lang="ts">
import { useRouter } from 'vue-router'
import { List, Right } from '@element-plus/icons-vue'
import type { QuestionDifficulty } from '@/api/questionBank'
import AppButton from '@/components/AppButton.vue'
import LearningScopeHeader from '@/components/knowledge/LearningScopeHeader.vue'
import { useMobileViewport } from '@/composables/useMobileViewport'
import { maths1GraphChapters } from '@/content/knowledgeGraph/maths1Nodes'
import { t, useSiteLocale } from '@/locales'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const { isEnglish } = useSiteLocale()
const compactViewport = useMobileViewport()
const geometryCode = '110500'
const geometryTopics = ['勾股定理', '圆定理', '坐标几何问题']

// 访客页展示几何的固定题量，进入题库后按实际练习范围获取题量。
const levels = [
  {
    id: 'easy',
    label: '简单',
    englishLabel: 'Easy',
    count: 40,
    description: '从基本概念和公式的直接应用开始。',
  },
  {
    id: 'medium',
    label: '中等',
    englishLabel: 'Medium',
    count: 77,
    description: '练习多步推导，串联不同知识点。',
  },
  {
    id: 'hard',
    label: '困难',
    englishLabel: 'Hard',
    count: 13,
    description: '在复杂情境中辨别条件，检验推理。',
  },
] as const
const total = levels.reduce((sum, level) => sum + level.count, 0)

// 从难度卡片进入正式题库时定位到数学 1 的几何章节。
function openPractice(difficulty: QuestionDifficulty) {
  auth.setActiveExamType('ESAT')
  void router.push({
    path: '/question-bank',
    query: { mode: 'practice', code: geometryCode, difficulty },
  })
}

// 练习册编辑器会将几何章节展开为对应的考点，组卷规则由用户设置。
function createNotebook() {
  void router.push({
    path: '/practice-notebook/new',
    query: {
      source: 'question-bank',
      examType: 'ESAT',
      name: t('几何') + ' · ' + t('专项练习'),
      knowledgePointCodes: geometryCode,
      returnTo: router.resolve({
        path: '/question-bank',
        query: { mode: 'practice', code: geometryCode },
      }).fullPath,
    },
  })
}
</script>

<template>
  <section class="practice wrap" aria-labelledby="practice-title">
    <slot name="practice" />
    <div class="practice-layout">
      <aside class="syllabus" :aria-label="t('考纲知识树')">
        <div class="tree-heading">
          <h3><List aria-hidden="true" />{{ t('考纲知识树') }}</h3>
          <span>ESAT</span>
        </div>
        <ul class="chapters">
          <li
            v-for="chapter in maths1GraphChapters"
            :key="chapter.code"
            :class="{ geometry: chapter.code === geometryCode }"
          >
            <span>{{ isEnglish ? chapter.titleEn : chapter.title }}</span>
            <ul v-if="chapter.code === geometryCode" class="topics">
              <li v-for="topic in geometryTopics" :key="topic">{{ t(topic) }}</li>
            </ul>
          </li>
        </ul>
      </aside>
      <div class="practice-panel">
        <p class="subject">ESAT &nbsp; / &nbsp; {{ t('数学 1') }}</p>
        <LearningScopeHeader
          :breadcrumbs="[]"
          :title="t('几何')"
          title-en="Geometry"
          variant="practice"
        />
        <div class="practice-heading">
          <h3>{{ t('选择练习难度') }}</h3>
          <span>{{ t('共 {p0} 题', { p0: total }) }}</span>
        </div>
        <div class="qb-difficulty-grid" :aria-label="t('选择练习难度')">
          <article
            v-for="diff in levels"
            :key="diff.id"
            class="qb-difficulty-card"
            :data-theme="diff.id"
          >
            <div class="qb-difficulty-card__visual">
              <span class="qb-difficulty-card__english">{{ diff.englishLabel }}</span>
              <h4 class="qb-difficulty-card__title">{{ t(diff.label + '难度') }}</h4>
              <AppButton
                class="qb-difficulty-card__cta"
                :aria-label="t('{p0}难度：立即练习', { p0: t(diff.label) })"
                :size="compactViewport ? 'mini' : 'medium'"
                @click="openPractice(diff.id)"
                >{{ t('立即练习') }}</AppButton
              >
            </div>
            <div class="qb-difficulty-card__body">
              <span class="qb-difficulty-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="m7.5 16.5 9-9M9 7.5h7.5V15" stroke="currentColor" stroke-width="1.8" />
                  <path
                    d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                </svg>
              </span>
              <div>
                <div class="qb-difficulty-card__heading">
                  <strong>{{ t(diff.label + '练习') }}</strong>
                  <span class="qb-difficulty-count">
                    {{ t('{p0} 题可练习', { p0: diff.count }) }}
                  </span>
                </div>
                <p class="qb-difficulty-card__desc">{{ t(diff.description) }}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
  <section class="notebooks" aria-labelledby="notebook-title">
    <div class="wrap closing">
      <div class="description">
        <slot name="notebook" />
        <AppButton class="create" :icon="Right" icon-position="right" @click="createNotebook">{{
          t('登录后创建练习册')
        }}</AppButton>
      </div>
      <div class="book">
        <svg viewBox="0 0 320 220" fill="none" aria-hidden="true">
          <ellipse
            v-for="n in 34"
            :key="n"
            cx="192"
            cy="170"
            rx="155"
            ry="63"
            :transform="'rotate(' + -n * 2.4 + ' 192 170)'"
            stroke="#96fffc"
            stroke-opacity=".55"
          />
        </svg>
        <span>ESAT &nbsp; / &nbsp; {{ t('专项练习') }}</span>
        <strong>{{ t('几何') }}</strong>
        <small>{{ t('数学 1') }}</small>
      </div>
    </div>
  </section>
</template>
<style scoped>
.wrap {
  width: min(var(--fluid-shell-width), 92%);
  margin: auto;
}
.practice {
  padding-block: clamp(64px, 6vw, 100px);
}
.practice-layout {
  display: grid;
  grid-template-columns: clamp(238px, 17vw, 264px) minmax(0, 1fr);
  gap: 16px;
  margin-top: 30px;
  color: var(--color-ink);
}
.syllabus,
.practice-panel {
  min-width: 0;
  background: var(--color-surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: 0 12px 36px -16px #23468222;
}
.syllabus {
  display: flex;
  flex-direction: column;
  padding: 0 10px 12px;
}
.tree-heading,
.tree-heading h3,
.practice-heading {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tree-heading {
  padding: 18px 6px;
  margin: 0 6px 10px;
  border-bottom: 1px solid var(--color-line-soft);
}
.tree-heading h3,
.practice-heading h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
}
.tree-heading svg {
  width: 18px;
  color: var(--blue);
}
.tree-heading span,
.practice-heading span {
  margin-left: auto;
  font-size: 13px;
  color: var(--color-ink-muted);
}
.chapters,
.topics {
  list-style: none;
  margin: 0;
  padding: 0;
}
.chapters {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  color: var(--color-ink-soft);
  font-size: 15px;
}
.chapters span {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 14px;
}
.chapters span::before {
  content: '';
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: #b9c8dd;
}
.geometry span {
  border-radius: var(--radius-md);
  color: var(--color-learning-blue);
  background: var(--color-learning-blue-soft);
  font-weight: 600;
}
.geometry span::before {
  background: currentColor;
  box-shadow: 0 0 0 4px #2555ed16;
}
.topics {
  margin: 0 8px 0 17px;
  color: var(--color-ink-muted);
  font-size: 14px;
}
.topics li {
  position: relative;
  padding: 7px 0 7px 22px;
}
.topics li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 13px;
  height: 50%;
  border: solid #cedbf0;
  border-width: 0 0 1px 1px;
  border-bottom-left-radius: 5px;
}
.topics li:not(:last-child) {
  box-shadow: inset 1px 0 #cedbf0;
}
.subject {
  margin: 0 0 10px;
  font-size: 14px;
  color: var(--color-ink-muted);
}
.practice-panel {
  padding: 26px 28px;
}
.practice-heading {
  padding-top: 22px;
  margin-bottom: 18px;
  border-top: 1px solid var(--color-line);
}
.notebooks {
  background: linear-gradient(110deg, #e8f0ff, #f5faff 50%, #daecff);
  overflow: hidden;
}
.closing {
  display: grid;
  grid-template-columns: 60% 40%;
  align-items: center;
  padding: 76px 0;
}
.create.app-button.el-button {
  margin-top: 28px;
  min-height: 48px;
  border-radius: var(--radius-md);
  padding: 0 22px;
  font-size: 15px;
  --app-button-bg: var(--blue);
  --app-button-border: transparent;
}
.book {
  isolation: isolate;
  position: relative;
  justify-self: center;
  display: flex;
  flex-direction: column;
  width: min(75%, 310px);
  min-height: 280px;
  padding: 30px 22px 50px 40px;
  color: white;
  background: linear-gradient(150deg, #11255a 5%, #2644ca 64%, #2389e3);
  border-radius: 6px 18px 18px 6px;
  transform: rotate(8deg);
  box-shadow:
    inset 0 -6px #e0ebff,
    inset 0 -9px white,
    0 4px #193f8d,
    0 28px 45px -12px #133f9754;
  overflow: hidden;
}
.book::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 18px;
  background: #06194555;
  border-right: 1px solid #ffffff36;
}
.book svg {
  z-index: -1;
  position: absolute;
  width: 100%;
  bottom: -32%;
  right: -21%;
}
.book span {
  font-size: 14px;
  letter-spacing: 0.06em;
  color: #c8dbff;
}
.book strong {
  margin: 26px 0 6px;
  font-size: 32px;
  line-height: 1.2;
}
.book small {
  font-size: 15px;
}
@media (max-width: 860px) {
  .wrap {
    width: 91%;
  }
  .practice,
  .closing {
    padding-block: 52px;
  }
  .practice-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 20px;
  }
  .tree-heading {
    padding-block: 14px;
    margin-bottom: 6px;
  }
  .chapters > li:not(.geometry) {
    display: none;
  }
  .topics {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin: 10px 12px 0;
  }
  .topics li:not(:last-child) {
    box-shadow: none;
  }
  .topics li {
    padding: 0;
  }
  .topics li::before {
    display: none;
  }
  .practice-panel {
    padding: 18px 16px;
  }
  .practice-heading {
    flex-wrap: wrap;
    padding-top: 16px;
    margin-bottom: 14px;
  }
  .book {
    width: 85%;
  }
}
@media (max-width: 720px) {
  .closing {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }
  .book {
    min-height: 220px;
    width: min(76%, 275px);
    transform: rotate(5deg);
  }
  .book strong {
    margin-top: 17px;
    font-size: 26px;
  }
}
</style>

<style scoped src="./practice-difficulty.css"></style>
