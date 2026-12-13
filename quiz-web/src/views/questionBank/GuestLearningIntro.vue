<!-- 未登录的学习平台：从考点关系进入图解讲义和专项训练。 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Bottom, EditPen, Notebook, Reading, Right, Share } from '@element-plus/icons-vue'
import NavBar from '@/components/NavBar.vue'
import AppButton from '@/components/AppButton.vue'
import { t, useSiteLocale } from '@/locales'
import { useAuthStore } from '@/stores/auth'
import { createLoginRequiredRouteLocation } from '@/utils/authRedirect'
import LearningTopicMap from './LearningTopicMap.vue'
import HomeVectorReasoning from '../home/HomeVectorReasoning.vue'
import HomeStaticLesson from '../home/HomeStaticLesson.vue'
import { homeLearningSubjects as subjects } from '../home/homeLearningSubjects'
import LearningGraphLab from './LearningGraphLab.vue'
import GuestLearningPractice from './GuestLearningPractice.vue'

const auth = useAuthStore()
const router = useRouter()
const { isEnglish } = useSiteLocale()
const map = ref<HTMLElement>()
const mapTabs = ref<HTMLElement>()
const lesson = ref<HTMLElement>()
const practice = ref<HTMLElement>()
const notebook = ref<HTMLElement>()
const subjectIndex = ref(1)
const lessonIndex = ref(subjectIndex.value)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let rotationTimer: number | undefined
let tabsVisible = false
const tmuaMethod = ref('')
const methods = [
  { id: 'tmua-math2', label: '复合函数' },
  { id: 'tmua-logic', label: '逻辑证明' },
]

// 自动轮播只更新图谱，避免切走正在阅读的讲义。
const subject = computed(() => subjects[subjectIndex.value]!)
// 手动选科或从图谱进入讲义时才同步精讲内容。
const lessonSubject = computed(() => subjects[lessonIndex.value]!)
const selection = ref(subject.value.topic.code)
// 右侧说明跟随图谱中选中的考点。
const point = computed(() => subject.value.points.find((item) => item.code === selection.value)!)
// 当前图谱下方的讲义按科目和方法切换。
const method = computed(() => methods.find((item) => item.id === tmuaMethod.value))

// 仅在图谱标签可见时轮播，手动浏览考点后重新计时。
function scheduleRotation() {
  window.clearTimeout(rotationTimer)
  if (!tabsVisible || document.hidden || reducedMotion.matches) return
  rotationTimer = window.setTimeout(
    () => showMapSubject((subjectIndex.value + 1) % subjects.length),
    5000,
  )
}

// 切科后图谱和右侧说明一起回到该科目的主题。
function showMapSubject(index: number) {
  subjectIndex.value = index
  selection.value = subject.value.topic.code
  scheduleRotation()
}

// 手动选择 ESAT 科目时保留图谱与讲义之间的联动。
function selectSubject(index: number) {
  showMapSubject(index)
  lessonIndex.value = index
  tmuaMethod.value = ''
}

// 页内跳转把键盘焦点移到对应章节，减少动态效果时直接定位。
function explore(target: HTMLElement | undefined) {
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({
    behavior: reducedMotion.matches ? 'instant' : 'smooth',
  })
}

// 从图谱进入讲义时始终承接当前图谱的科目。
function readLesson() {
  lessonIndex.value = subjectIndex.value
  tmuaMethod.value = ''
  explore(lesson.value)
}

// 主入口承接当前考试，ESAT 进入总览，TMUA 直接进入题库。
function openWorkspace() {
  void router.push(
    auth.activeExamType === 'ESAT' ? '/knowledge-graph' : '/question-bank?mode=practice',
  )
}

// 登录后回到当前图解对应的 ESAT 讲义，不受图谱轮播影响。
function openFullLesson() {
  auth.setActiveExamType('ESAT')
  const lessonPath = router.resolve({
    path: '/question-bank',
    query: { mode: 'learning', code: lessonSubject.value.topic.code },
  }).fullPath
  void router.push(createLoginRequiredRouteLocation(lessonPath))
}

// 只观察第一组科目标签，滚动到讲义后停止轮播。
const tabsObserver = new IntersectionObserver(([entry]) => {
  tabsVisible = Boolean(entry?.isIntersecting)
  scheduleRotation()
})

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  if (mapTabs.value) tabsObserver.observe(mapTabs.value)
  document.addEventListener('visibilitychange', scheduleRotation)
  reducedMotion.addEventListener('change', scheduleRotation)
})

onBeforeUnmount(() => {
  window.clearTimeout(rotationTimer)
  tabsObserver.disconnect()
  document.removeEventListener('visibilitychange', scheduleRotation)
  reducedMotion.removeEventListener('change', scheduleRotation)
})
</script>

<template>
  <NavBar />
  <main class="study">
    <header class="hero">
      <svg class="field" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true">
        <path
          v-for="i in 28"
          :key="i"
          :d="'M-50 ' + (300 + i * 9) + ' Q 710 ' + (655 - i * 4) + ' 1490 ' + (-150 + i * 16)"
        />
      </svg>
      <div class="wrap hero-layout">
        <div class="intro">
          <p class="eyebrow">ESAT <span>/</span> TMUA {{ t('学习平台') }}</p>
          <h1>
            {{ t('看懂一道题，') }}<br /><em>{{ t('学会一类题。') }}</em>
          </h1>
          <p class="summary">
            {{
              t(
                '换个问法就没思路？从一道错题追到背后的知识点，跟着图解看懂关键一步，再换一道同类题试试。',
              )
            }}
          </p>
          <div class="actions">
            <AppButton class="primary" :icon="Right" icon-position="right" @click="openWorkspace">{{
              t('进入学习平台')
            }}</AppButton>
            <AppButton
              type="secondary"
              :icon="Bottom"
              icon-position="right"
              @click="explore(practice)"
              >{{ t('查看专项练习') }}</AppButton
            >
          </div>
        </div>
        <LearningGraphLab />
        <nav class="journey" :aria-label="t('学习流程')">
          <button type="button" @click="explore(map)"><Share />{{ t('知识图谱') }}</button>
          <button type="button" @click="explore(lesson)"><Reading />{{ t('图解精讲') }}</button>
          <button type="button" @click="explore(practice)"><EditPen />{{ t('专项练习') }}</button>
          <button type="button" @click="explore(notebook)"><Notebook />{{ t('练习册') }}</button>
        </nav>
      </div>
    </header>

    <section ref="map" class="wrap stage" tabindex="-1" aria-labelledby="map-title">
      <p class="eyebrow">01 <span>/</span> {{ t('知识图谱') }}</p>
      <h2 id="map-title">
        {{ t('卡在这道题，') }}<em>{{ t('先补哪一步？') }}</em>
      </h2>
      <p class="summary">
        {{
          t(
            '一道题常常用到好几个章节。选一门 ESAT 科目，点开图中的关联考点，看它在解题时能帮上什么忙。',
          )
        }}
      </p>
      <div ref="mapTabs" class="tabs" role="group" :aria-label="t('选择图谱科目')">
        <strong>ESAT</strong>
        <button
          v-for="(item, i) in subjects"
          :key="item.id"
          type="button"
          :aria-pressed="subjectIndex === i"
          @click="selectSubject(i)"
        >
          {{ t(item.label) }}
        </button>
      </div>
      <div class="connections">
        <LearningTopicMap
          v-model="selection"
          :subject="subject"
          @update:model-value="scheduleRotation"
        />
        <div class="insight">
          <div aria-live="polite" aria-atomic="true">
            <div :key="point.code" class="reveal">
              <span
                ><Share aria-hidden="true" />{{
                  point.parent
                    ? isEnglish
                      ? point.parent.titleEn
                      : point.parent.title
                    : t('解题时怎么用')
                }}</span
              >
              <h3>{{ isEnglish ? point.titleEn : point.title }}</h3>
              <p>{{ t(point.reason) }}</p>
            </div>
          </div>
          <div class="actions">
            <AppButton type="text" :icon="Bottom" icon-position="right" @click="readLesson">{{
              t('看本节图解')
            }}</AppButton>
          </div>
        </div>
      </div>
    </section>

    <section ref="lesson" class="lessons stage" tabindex="-1" aria-labelledby="lesson-title">
      <div class="wrap">
        <p class="eyebrow">02 <span>/</span> {{ t('图解精讲') }}</p>
        <h2 id="lesson-title">
          {{ t('公式里的每一步，') }}<em>{{ t('在图上找得到。') }}</em>
        </h2>
        <p class="summary">
          {{
            t(
              '先看图里的条件，再对照推导。最后检查解法在什么条件下成立，下次题目变了也知道从哪里入手。',
            )
          }}
        </p>
        <div class="tabs" role="group" :aria-label="t('选择图解内容')">
          <div class="subject-group">
            <strong>ESAT</strong>
            <button
              v-for="(item, i) in subjects"
              :key="item.id"
              type="button"
              :aria-pressed="!method && lessonIndex === i"
              @click="selectSubject(i)"
            >
              {{ t(item.label) }}
            </button>
          </div>
          <div class="subject-group">
            <strong>TMUA</strong>
            <button
              v-for="item in methods"
              :key="item.id"
              type="button"
              :aria-pressed="tmuaMethod === item.id"
              @click="tmuaMethod = item.id"
            >
              {{ t(item.label) }}
            </button>
          </div>
        </div>
        <div class="paper">
          <div :key="method?.id || lessonSubject.id" class="reveal">
            <HomeVectorReasoning v-if="!method && lessonSubject.id === 'mathematics1'" />
            <HomeStaticLesson v-else :subject="method?.id || lessonSubject.id" />
          </div>
          <div class="actions">
            <AppButton v-if="!method" type="secondary" :icon="Reading" @click="openFullLesson">{{
              t('查看完整讲义')
            }}</AppButton>
            <AppButton
              class="primary"
              :icon="Right"
              icon-position="right"
              @click="explore(practice)"
              >{{ t('练习这个考点') }}</AppButton
            >
          </div>
        </div>
      </div>
    </section>

    <GuestLearningPractice>
      <template #practice>
        <div ref="practice" tabindex="-1" class="anchor">
          <p class="eyebrow">03 <span>/</span> {{ t('专项练习') }}</p>
          <h2 id="practice-title">
            {{ t('从会用公式，') }}<em>{{ t('到独立推理。') }}</em>
          </h2>
          <p class="summary">
            {{
              t(
                '先练角度和面积计算，再用全等与相似推理。每次最多 5 题，交卷后对照解析，找到卡住的那一步。',
              )
            }}
          </p>
        </div>
      </template>
      <template #notebook>
        <div ref="notebook" tabindex="-1" class="anchor">
          <p class="eyebrow">04 <span>/</span> {{ t('我的练习册') }}</p>
          <h2 id="notebook-title">{{ t('把薄弱点，练成拿手题。') }}</h2>
          <p class="summary">
            {{
              t(
                '把常练的考点存进练习册，自己安排题量、难度和限时。下次直接开练，还能对比历次成绩。',
              )
            }}
          </p>
        </div>
      </template>
    </GuestLearningPractice>
  </main>
</template>

<style scoped>
.study {
  --ink: #101d38;
  --blue: #2855e8;
  --muted: #475b78;
  --line: #dce6f0;
  color: var(--ink);
  background: white;
}
.wrap {
  width: min(var(--fluid-shell-width), 92%);
  margin: auto;
}
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse 50% 100% at 42% 87%, #fff 5%, transparent 90%),
    radial-gradient(ellipse 40% 78% at 90% 94%, #97e0f6, transparent),
    linear-gradient(118deg, #e6efff, #f3f8ff 39%, #c1d5ff 88%);
}
.field {
  position: absolute;
  width: 100%;
  height: 72%;
  bottom: -8%;
  z-index: -1;
  fill: none;
  stroke: #ffffff70;
  stroke-width: 1.3;
}
.hero-layout {
  display: grid;
  grid-template-columns: 49% 51%;
  align-content: center;
  align-items: center;
  min-height: clamp(560px, 74svh, 700px);
  padding-block: 60px 72px;
}
.intro {
  align-self: end;
  padding-right: 20px;
}
.lab {
  grid-area: 1 / 2 / span 2 / 3;
}
h1,
h2,
h3,
p {
  margin: 0;
}
.eyebrow,
.tabs strong {
  color: var(--blue);
  font-size: 18px;
  font-weight: 650;
}
.eyebrow span {
  opacity: 0.45;
  padding-inline: 3px;
}
h1 {
  font-size: clamp(40px, 3.2vw, 48px);
  font-weight: 800;
  line-height: 1.23;
  letter-spacing: -0.048em;
  margin: 18px 0;
}
em {
  font-weight: inherit;
  font-style: normal;
  background: linear-gradient(108deg, #213cd2, #2d66ff 70%, #4186fe);
  background-clip: text;
  color: transparent;
}
.summary,
.insight p {
  max-width: 790px;
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
  line-height: 1.9;
}
.intro .summary {
  max-width: 430px;
  font-size: 15px;
}
.actions,
.journey,
.tabs,
button {
  display: flex;
  align-items: center;
}
.actions {
  gap: 14px;
  flex-wrap: wrap;
}
.intro .actions {
  margin-top: 32px;
}
.actions .app-button.el-button {
  min-height: 46px;
  border-radius: var(--radius-md);
  padding: 0 22px;
  font-size: 15px;
}
.intro .actions .app-button.el-button {
  min-height: 50px;
  font-size: 14px;
}
.actions .app-button--secondary.el-button {
  --app-button-border: var(--line);
  color: var(--ink);
  background: #ffffffeb;
  box-shadow: 0 4px 14px #2948800d;
}
.actions .primary.app-button.el-button {
  --app-button-border: transparent;
  background: linear-gradient(110deg, #304af0, #246bfa);
  box-shadow: 0 9px 22px -6px #2f5bff72;
}
.actions .primary.app-button.el-button:hover {
  background: #223fdb;
}
.journey {
  align-self: start;
  margin-top: 32px;
  flex-wrap: wrap;
  row-gap: 8px;
}
button {
  color: inherit;
  cursor: pointer;
  font: inherit;
  border: 0;
  background: none;
}
.journey button {
  gap: 6px;
  padding: 0 clamp(8px, 1vw, 16px);
  font-size: 13px;
  font-weight: 600;
  min-height: 40px;
}
.journey button:first-child {
  padding-left: 0;
}
.journey button + button {
  position: relative;
}
.journey button + button::before {
  content: '';
  height: 20px;
  width: 1px;
  position: absolute;
  left: 0;
  background: #afc5eb;
}
.journey svg {
  width: 19px;
  color: var(--blue);
}
button:hover {
  color: var(--blue);
}
.study :deep(:focus-visible) {
  outline: 3px solid #4986ff;
  outline-offset: 3px;
}
.stage,
.anchor {
  scroll-margin-top: var(--nav-height);
}
.study .stage:focus,
.study .anchor:focus {
  outline: 0;
}
.stage {
  padding-block: clamp(64px, 6vw, 100px);
}
.anchor {
  scroll-margin-top: calc(var(--nav-height) + 42px);
}
h2 {
  text-wrap: balance;
  margin-top: 14px;
  font-size: clamp(36px, 3vw, 46px);
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.34;
}
.tabs {
  flex-wrap: wrap;
  gap: 6px;
  margin: 30px 0 18px;
}
.tabs strong {
  font-size: 15px;
  margin-right: 14px;
}
.subject-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.lessons .tabs {
  column-gap: 20px;
}
.tabs button {
  border-radius: 24px;
  padding: 7px 18px;
  min-height: 40px;
  font-size: 15px;
  font-weight: 600;
}
.tabs button:hover {
  background: #e6edff;
}
.tabs button[aria-pressed='true'] {
  background: var(--ink);
  color: #fff;
}
.connections,
.paper {
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 20px 56px -28px #23468233;
  background: white;
  overflow: hidden;
}
.connections {
  display: grid;
  grid-template-columns: 64% 36%;
  align-items: stretch;
}
.insight {
  min-width: 0;
  padding: 40px clamp(24px, 3vw, 52px);
  align-content: center;
}
.insight svg {
  width: 16px;
  flex: none;
}
.insight span {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--blue);
  font-size: 14px;
  font-weight: 650;
}
h3 {
  margin-top: 10px;
  font-size: clamp(21px, 1.8vw, 28px);
  line-height: 1.35;
}
.insight p {
  font-size: 16px;
}
.insight .actions {
  margin-top: 16px;
}
.insight .actions .app-button.el-button {
  padding: 0;
  --app-button-color: var(--blue);
}
.lessons {
  background: #f3f7fe;
}
.paper {
  padding: 14px 14px 0;
}
.paper .actions {
  margin: 6px 26px 0;
  justify-content: flex-end;
  border-top: 1px solid var(--line);
  padding: 18px 0;
}
@media (prefers-reduced-motion: no-preference) {
  .reveal,
  .lab {
    animation: enter 0.42s ease-out;
  }
  @keyframes enter {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }
}
@media (min-width: 861px) {
  .journey:lang(en) button {
    padding-inline: 10px;
  }
  .journey:lang(en) button:first-child {
    padding-left: 0;
  }
}
@media (min-width: 861px) and (max-width: 1120px) {
  .journey:lang(en) {
    grid-column: 1/-1;
    justify-content: center;
    margin-top: 22px;
  }
}
@media (max-width: 1100px) {
  .journey button {
    padding-inline: 9px;
  }
  .connections {
    grid-template-columns: 60% 40%;
  }
  .intro .actions .app-button.el-button {
    padding: 0 16px;
  }
  .tabs button {
    font-size: 14px;
    padding-inline: 12px;
  }
}
@media (max-width: 860px) {
  .wrap {
    width: 91%;
  }
  .stage {
    padding-block: 52px;
    scroll-margin-top: 44px;
  }
  .anchor {
    scroll-margin-top: 78px;
  }
  .hero-layout {
    padding-block: 48px;
    min-height: 0;
  }
  .intro {
    padding-right: 12px;
  }
  h1 {
    font-size: clamp(30px, 4.3vw, 36px);
    margin: 16px 0;
  }
  h2 {
    font-size: 30px;
    margin-top: 10px;
  }
  .hero .eyebrow,
  .intro .summary {
    font-size: 14px;
  }
  .eyebrow {
    font-size: 16px;
  }
  .summary,
  .insight p {
    font-size: 15px;
    line-height: 1.8;
  }
  .actions {
    gap: 8px;
  }
  .intro .actions {
    margin-top: 22px;
  }
  .actions .app-button.el-button,
  .intro .actions .app-button.el-button {
    min-height: 44px;
    font-size: 14px;
    padding-inline: 14px;
  }
  .journey {
    grid-column: 1/-1;
    justify-content: center;
    margin-top: 24px;
  }
  .journey button {
    padding-inline: 16px;
  }
  .connections {
    grid-template-columns: 1fr;
  }
  .insight {
    padding: 25px;
  }
  .insight .actions {
    margin-top: 10px;
  }
  .paper {
    padding: 0;
  }
  .paper .actions {
    margin-inline: 16px;
  }
}
@media (max-width: 720px) {
  h2 {
    text-wrap: wrap;
  }
  h2 em {
    display: inline-block;
  }
  #notebook-title {
    text-wrap: balance;
  }
  .hero-layout {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 34px 0 24px;
  }
  .intro {
    align-self: stretch;
    padding: 0;
  }
  .hero .summary {
    max-width: none;
  }
  .lab {
    margin-top: 28px;
  }
  .journey {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-items: start;
    align-self: stretch;
  }
  .journey button,
  .journey button:first-child {
    justify-content: flex-start;
    flex-direction: column;
    padding: 0 3px;
    font-size: 12px;
  }
  .tabs {
    gap: 4px;
    margin-top: 20px;
  }
  .tabs strong {
    font-size: 12px;
    margin-right: 2px;
  }
  .lessons .tabs {
    flex-direction: column;
    align-items: flex-start;
  }
  .subject-group {
    gap: 4px;
  }
  .tabs button {
    padding-inline: 7px;
    font-size: 13px;
  }
  .connections,
  .paper {
    border-radius: 16px;
  }
  .insight {
    padding: 20px 16px 12px;
  }
  .paper .actions {
    justify-content: flex-start;
  }
}
@media (max-width: 375px) {
  .actions .app-button.el-button,
  .intro .actions .app-button.el-button {
    font-size: 13px;
    padding-inline: 10px;
  }
}
</style>
