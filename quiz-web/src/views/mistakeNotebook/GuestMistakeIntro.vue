<!-- 访客错题本：用公开题面完成筛选、重做、核对和分类收藏，记录只在本页保留。 -->
<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Bottom,
  Check,
  Close,
  Document,
  FolderOpened,
  Lock,
  RefreshRight,
  Right,
  Search,
  Star,
  StarFilled,
} from '@element-plus/icons-vue'
import type { MistakeAttemptHistoryItem } from '@/api/exam'
import AppButton from '@/components/AppButton.vue'
import NavBar from '@/components/NavBar.vue'
import QuestionCard from '@/components/QuestionCard.vue'
import { useQuestionLanguage } from '@/composables/useQuestionLanguage'
import { i18n, t } from '@/locales'
import type { QuestionLanguage } from '@/types'
import { createAuthRouteLocation } from '@/utils/authRedirect'
import { mistakeSamples, trialQuestion } from '../assessment/diagnosticSamples'
import MistakeAttemptTimeline from './MistakeAttemptTimeline.vue'
import MistakeListItem from './MistakeListItem.vue'
import { notebookLabel } from './notebookLabel'
import MistakeReviewCover from './MistakeReviewCover.vue'

const router = useRouter()
const route = useRoute()
const list = ref<HTMLElement>()
const review = ref<HTMLElement>()
const favorites = ref<HTMLElement>()
const categories = ['易错公式', '审题细节', '未分类']
const filter = ref('')
const keyword = ref('')
const folder = ref('')
const current = ref(0)
const retrying = ref(false)
const choice = ref('')
let startedAt = 0

// 题干、图形和标准答案来自公开诊断卷，错选和用时为本页固定的初始记录。
const entries = ref(
  [
    {
      title: '求梯形 PQRS 的底边 PS',
      topic: '直角三角形三角比',
      tip: '斜边不是要求的底边。过 Q 作垂线后，先找出 30° 的对边和邻边，再决定是乘还是除。',
      difficulty: 'medium',
      wrong: 'C',
      seconds: 96,
      category: '易错公式',
    },
    {
      title: '根据两只电流表的读数求电阻 R',
      topic: '并联电路',
      tip: '并联支路两端的电压相同，电流不一定相同。先用总电流减去另一支路的电流。',
      difficulty: 'easy',
      wrong: 'C',
      seconds: 52,
      category: '',
    },
    {
      title: '计算子代患隐性遗传病的概率',
      topic: '单基因杂交与家系图',
      tip: '女儿没有患病，要先排除患病的组合，再从剩余的三种组合里计算携带者的比例。',
      difficulty: 'hard',
      wrong: 'B',
      seconds: 82,
      category: '审题细节',
    },
    {
      title: '元素 X 的相对原子质量是多少？',
      topic: '相对原子质量',
      tip: '较重的同位素占 80%，所以平均值应更接近 11。若算出 10.2，检查是否把两种丰度对调了。',
      difficulty: 'medium',
      wrong: 'C',
      seconds: 74,
      category: '',
    },
  ].map((item, index) => {
    const sample = mistakeSamples[index]!
    const attempts: MistakeAttemptHistoryItem[] = [
      {
        id: 'original',
        examRecordId: 'visitor-ESAT-2022',
        sourceType: 'diagnostic',
        sourceLabel: '诊断测试',
        sourceTitle: 'ESAT 2022',
        submittedAt: '2026-10-12T19:42:00+08:00',
        answeredAt: null,
        answerState: 'answered',
        selectedAnswer: item.wrong,
        isCorrect: false,
        durationSeconds: item.seconds,
      },
    ]
    // 数学题有两次不同的错选，方便对照两次用时与解法。
    if (index === 0) {
      attempts.unshift({
        ...attempts[0]!,
        id: 'retry',
        sourceType: 'redo',
        sourceLabel: '错题重做',
        submittedAt: '2026-10-14T18:31:00+08:00',
        selectedAnswer: 'D',
        durationSeconds: 63,
      })
    }
    return { ...item, index, sample, attempts }
  }),
)

// 错题标题默认用英文，题卡中的知识点和提示跟随单题语言，界面文案仍由导航栏控制。
function questionText(text: string, language: QuestionLanguage = 'en') {
  return language === 'en' ? i18n.global.t(text, {}, { locale: 'en' }) : text
}

// 中文和英文题名都可搜索，筛选不影响正在作答的题目。
const visible = computed(() => {
  const term = keyword.value.trim().toLowerCase()
  return entries.value
    .filter(
      (item) =>
        (!filter.value || item.sample.code === filter.value) &&
        [
          item.sample.en.title,
          item.sample.cn.title,
          item.title,
          questionText(item.title),
          item.topic,
          questionText(item.topic),
          item.sample.knowledgeLabel,
        ].some((label) => label.toLowerCase().includes(term)),
    )
    .map((item) => {
      // 时间轴最近一次在前，列表按首次错选的顺序去重，答对的重做不计入错题次数。
      const wrong = item.attempts.filter((attempt) => !attempt.isCorrect)
      const answers = new Set(wrong.reverse().map((attempt) => attempt.selectedAnswer))
      return {
        ...item,
        subject: `${questionText(item.sample.label)} (${item.sample.label})`,
        knowledge: notebookLabel(`${questionText(item.topic)} (${item.topic})`),
        wrongCount: wrong.length,
        selectedAnswers: [...answers].join(i18n.global.locale.value === 'en' ? ', ' : '、'),
      }
    })
})
// 列表、解析和收藏共用同一题的记录。
const active = computed(() => entries.value[current.value]!)
// 使用与在线答题一致的双语题卡和题面切换。
const question = computed(() => trialQuestion(active.value.sample, current.value))
const language = useQuestionLanguage(
  () => question.value.id,
  () => 'visitor-mistakes',
)
// 解析页对照最近一次作答，时间轴保留更早的选择。
const latest = computed(() => active.value.attempts[0]!)
// 仅显示已收藏且符合当前分类的题目。
const saved = computed(() =>
  entries.value.filter(
    (item) => item.category && (!folder.value || item.category === folder.value),
  ),
)

// 登录后回到用户选择的错题或收藏列表，保留原入口的考试类型。
function signIn(tab: 'mistakes' | 'favorites') {
  const target = router.resolve({
    path: route.path,
    query: { ...route.query, tab: tab === 'favorites' ? tab : undefined },
  })
  void router.push(createAuthRouteLocation('login', target.fullPath))
}

// 按新内容渲染后的布局定位，避免筛选和切题时遮挡章节标题。
async function explore(target: HTMLElement | undefined) {
  await nextTick()
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

// 重做时先隐藏答案和历次选择，查看解析则恢复最近的答卷。
function openQuestion(index: number, retry: boolean) {
  current.value = index
  retrying.value = retry
  choice.value = ''
  startedAt = performance.now()
  void explore(review.value)
}

// 公开页的重做只更新内存中的答题轨迹，不调用个人错题接口。
function submitAnswer() {
  const now = new Date().toISOString()
  active.value.attempts.unshift({
    id: now,
    examRecordId: question.value.id,
    sourceType: 'redo',
    sourceLabel: '错题重做',
    sourceTitle: 'ESAT 2022',
    submittedAt: now,
    answeredAt: now,
    answerState: 'answered',
    selectedAnswer: choice.value,
    isCorrect: choice.value === active.value.sample.answer,
    durationSeconds: Math.max(1, Math.round((performance.now() - startedAt) / 1000)),
  })
  retrying.value = false
}

// 星标收藏先进入未分类，打开收藏区时可继续整理。
function toggleFavorite(index: number) {
  const entry = entries.value[index]!
  entry.category = entry.category ? '' : '未分类'
  folder.value = ''
}

// 从首页预览进入时从错题本首屏开始阅读。
onMounted(() => window.scrollTo({ top: 0, behavior: 'instant' }))
</script>

<template>
  <NavBar />
  <main class="mistakes">
    <header class="hero">
      <svg class="field" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true">
        <path
          v-for="i in 26"
          :key="i"
          :d="'M-50 ' + (280 + i * 10) + ' Q 750 ' + (690 - i * 4) + ' 1490 ' + (-100 + i * 14)"
        />
      </svg>
      <div class="wrap hero-layout">
        <div class="intro">
          <p class="eyebrow">ESAT <span>/</span> TMUA {{ t('错题本') }}</p>
          <h1>
            {{ t('上次做错，') }}<br /><em>{{ t('这次能做对吗？') }}</em>
          </h1>
          <p class="summary">
            {{
              t(
                '把诊断、模考和练习中做错的题收在一起。遮住答案再做一遍，对比每次的选择和用时，找出反复出错的那一步。',
              )
            }}
          </p>
          <div class="actions">
            <AppButton
              class="primary"
              :icon="Right"
              icon-position="right"
              @click="signIn('mistakes')"
              >{{ t('登录查看我的错题') }}</AppButton
            >
            <AppButton
              type="secondary"
              :icon="Bottom"
              icon-position="right"
              @click="openQuestion(current, true)"
              >{{ t('重做一道题') }}</AppButton
            >
          </div>
        </div>
        <MistakeReviewCover class="art" />
        <nav class="journey" :aria-label="t('复习内容')">
          <button type="button" @click="explore(list)"><Document />{{ t('我的错题') }}</button>
          <button type="button" @click="explore(review)">
            <RefreshRight />{{ t('重做与解析') }}
          </button>
          <button type="button" @click="explore(favorites)">
            <FolderOpened />{{ t('我的收藏') }}
          </button>
        </nav>
      </div>
    </header>

    <section ref="list" class="wrap stage" tabindex="-1" aria-labelledby="list-title">
      <p class="eyebrow">01 <span>/</span> {{ t('我的错题') }}</p>
      <h2 id="list-title">
        {{ t('记得考点，') }}<em>{{ t('就能找回原题。') }}</em>
      </h2>
      <p class="summary">
        {{
          t(
            '错题自动收录，原题和错选一起保留。按来源、科目、难度或知识点筛选，先练那些反复出错的题。',
          )
        }}
      </p>
      <div class="tabs" role="group" :aria-label="t('错题筛选')">
        <strong>ESAT</strong>
        <button type="button" :aria-pressed="!filter" @click="filter = ''">
          {{ t('全部科目') }}
        </button>
        <button
          v-for="item in entries"
          :key="item.index"
          type="button"
          :aria-pressed="filter === item.sample.code"
          @click="filter = item.sample.code"
        >
          {{ t(item.sample.label) }}
        </button>
        <el-input
          v-model="keyword"
          clearable
          :prefix-icon="Search"
          :placeholder="t('搜索题目或知识点')"
          :aria-label="t('搜索题目或知识点')"
        />
      </div>
      <div class="wrong-list">
        <p v-if="!visible.length" role="status" class="empty">
          {{ t('没有匹配的错题，试试其他关键词或科目。') }}
        </p>
        <MistakeListItem
          v-for="item in visible"
          :key="item.index"
          :title="item.sample.en.title"
          :subject="item.subject"
          :knowledge="item.knowledge"
          :difficulty="item.difficulty"
          :wrong-count="item.wrongCount"
          :selected-answers="item.selectedAnswers"
          review-target="mistake-review"
          @open="openQuestion(item.index, $event === 'redo')"
        >
          <template #favorite>
            <AppButton
              type="text"
              size="small"
              class="favorite-button"
              :icon="item.category ? StarFilled : Star"
              icon-only
              :aria-pressed="!!item.category"
              :aria-label="t('收藏题目：{p0}', { p0: questionText(item.title) })"
              @click="toggleFavorite(item.index)"
            />
          </template>
          <template v-if="item.attempts[0]?.isCorrect" #status>
            <span class="success">{{ t('本次重做正确') }}</span>
          </template>
        </MistakeListItem>
      </div>
      <p class="note">{{ t('本页的重做和收藏仅在本次浏览中保留。') }}</p>
    </section>

    <section
      id="mistake-review"
      ref="review"
      class="stage review"
      tabindex="-1"
      aria-labelledby="review-title"
    >
      <div class="wrap">
        <p class="eyebrow">02 <span>/</span> {{ t('重做与解析') }}</p>
        <h2 id="review-title">
          {{ t('先独立做一遍，') }}<em>{{ t('再看错在哪。') }}</em>
        </h2>
        <p class="summary">
          {{
            t('重做时先隐藏历史答案。提交后，对照正确解法和历次作答，看看这次的思路有没有变化。')
          }}
        </p>
        <div class="tabs" role="group" :aria-label="t('选择复习题目')">
          <strong>ESAT</strong>
          <button
            v-for="item in entries"
            :key="item.index"
            type="button"
            :aria-pressed="current === item.index"
            @click="current !== item.index && openQuestion(item.index, retrying)"
          >
            {{ t(item.sample.label) }}
          </button>
        </div>
        <div class="workspace">
          <article class="sheet">
            <QuestionCard
              :key="question.id"
              v-model:language="language"
              variant="exam"
              show-language-switcher
              :question="question"
              :index="current"
              :meta-tags="[questionText(active.topic, language)]"
              :selected-answer="retrying ? choice : latest.selectedAnswer!"
              :disabled="!retrying"
              :show-answer="!retrying"
              @select="choice = $event"
            />
            <div v-if="!retrying" class="solution" aria-live="polite">
              <div class="verdict" :class="{ success: latest.isCorrect }">
                <Check v-if="latest.isCorrect" /><Close v-else /> {{ t('你的选择') }}
                {{ latest.selectedAnswer }}
                <span>{{ t('正确答案') }} {{ active.sample.answer }}</span>
              </div>
              <p>{{ active.sample.reason[language] }}</p>
            </div>
            <div class="tools controls">
              <template v-if="retrying">
                <AppButton type="secondary" @click="openQuestion(current, false)">{{
                  t('退出重做')
                }}</AppButton>
                <AppButton :disabled="!choice" @click="submitAnswer">{{ t('提交答案') }}</AppButton>
              </template>
              <template v-else>
                <AppButton
                  type="secondary"
                  :icon="RefreshRight"
                  @click="openQuestion(current, true)"
                  >{{ t('重新作答') }}</AppButton
                >
                <AppButton
                  :icon="Right"
                  icon-position="right"
                  @click="openQuestion((current + 1) % entries.length, false)"
                  >{{ t('下一道错题') }}</AppButton
                >
              </template>
            </div>
          </article>
          <aside v-if="retrying" class="hidden-answers">
            <Lock />
            <h3>{{ t('历史答案已隐藏') }}</h3>
            <p>{{ t('选好答案再提交，就能查看解析和本次用时。') }}</p>
          </aside>
          <div v-else class="review-notes">
            <div class="tip">
              <h3>{{ t('再看这一步') }}</h3>
              <p>{{ questionText(active.tip, language) }}</p>
            </div>
            <MistakeAttemptTimeline
              :key="active.index"
              class="history"
              :items="active.attempts"
              :total="active.attempts.length"
              :module-label="active.sample.label"
              :loading="false"
              error=""
            />
          </div>
        </div>
      </div>
    </section>

    <section
      ref="favorites"
      class="wrap stage collections"
      tabindex="-1"
      aria-labelledby="saved-title"
    >
      <div class="closing">
        <p class="eyebrow">03 <span>/</span> {{ t('我的收藏') }}</p>
        <h2 id="saved-title">
          {{ t('值得再看的题，') }}<br /><em>{{ t('按自己的方式整理。') }}</em>
        </h2>
        <p class="summary">
          {{
            t('做对了也可以收藏。给容易混淆的公式、容易漏掉的条件各建一个分类，考前就能集中回看。')
          }}
        </p>
        <div class="actions">
          <AppButton
            class="primary"
            :icon="Right"
            icon-position="right"
            @click="signIn('favorites')"
            >{{ t('登录查看我的收藏') }}</AppButton
          >
        </div>
      </div>
      <div class="folder">
        <div class="folder-title"><FolderOpened />{{ t('我的收藏') }}</div>
        <div class="contents">
          <div class="tabs" role="group" :aria-label="t('收藏分类')">
            <button type="button" :aria-pressed="!folder" @click="folder = ''">
              {{ t('全部收藏') }}
            </button>
            <button
              v-for="category in categories"
              :key="category"
              type="button"
              :aria-pressed="folder === category"
              @click="folder = category"
            >
              {{ t(category) }}
            </button>
          </div>
          <div v-for="item in saved" :key="item.index" class="saved">
            <StarFilled />
            <button type="button" class="saved-title" @click="openQuestion(item.index, false)">
              {{ t(item.title) }}
            </button>
            <el-select v-model="item.category" :aria-label="t('题目分类')">
              <el-option
                v-for="category in categories"
                :key="category"
                :label="t(category)"
                :value="category"
              />
            </el-select>
          </div>
          <p v-if="!saved.length" class="empty">
            {{ t('这里还没有题目。试试给错题加星标，或在全部收藏中调整分类。') }}
          </p>
          <button type="button" class="more" @click="explore(list)">
            {{ t('回到错题列表') }}<Right />
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.mistakes {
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
    radial-gradient(ellipse 54% 95% at 44% 85%, white 4%, transparent 99%),
    radial-gradient(ellipse 45% 70% at 93% 95%, #a2e6fb, transparent),
    linear-gradient(118deg, #e6efff, #f3f8ff 39%, #c0d7ff 88%);
}
.field {
  position: absolute;
  z-index: -1;
  width: 100%;
  height: 75%;
  bottom: -8%;
  fill: none;
  stroke: #ffffff78;
  stroke-width: 1.3;
}
.hero-layout {
  display: grid;
  grid-template-columns: 50% 50%;
  align-content: center;
  align-items: center;
  min-height: clamp(560px, 74svh, 700px);
  padding-block: 60px 72px;
}
.intro {
  align-self: end;
  padding-right: 22px;
}
.art {
  grid-area: 1 / 2 / 3 / 3;
}
h1,
h2,
h3,
p {
  margin: 0;
}
.eyebrow {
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
  font-style: normal;
  font-weight: inherit;
  background: linear-gradient(108deg, #213cd2, #2d66ff 70%, #4186fe);
  background-clip: text;
  color: transparent;
}
.summary {
  max-width: 795px;
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
  line-height: 1.9;
}
.intro .summary {
  font-size: 15px;
  max-width: 430px;
}
.closing .summary {
  max-width: 470px;
}
button {
  border: 0;
  padding: 0;
  font: inherit;
  cursor: pointer;
  background: none;
  color: inherit;
}
button:hover {
  color: var(--blue);
}
.mistakes :deep(:focus-visible) {
  outline: 3px solid #4986ff;
  outline-offset: 3px;
}
.actions,
.tools,
.journey,
.journey button,
.tabs,
.verdict,
.more,
.folder-title {
  display: flex;
  align-items: center;
}
.actions,
.tools,
.tabs {
  flex-wrap: wrap;
}
.actions {
  gap: 14px;
  margin-top: 32px;
}
.actions .app-button.el-button {
  min-height: 50px;
  padding: 0 22px;
  border-radius: var(--radius-md);
  font-size: 16px;
}
.intro .actions .app-button.el-button {
  font-size: 14px;
}
.actions .primary.app-button.el-button {
  --app-button-bg: linear-gradient(110deg, #304af0, #246bfa);
  --app-button-border: transparent;
  --app-button-hover-bg: #223fdb;
  --app-button-hover-border: transparent;
  box-shadow: 0 9px 22px -6px #2f5bff72;
}
.actions .app-button--secondary.el-button {
  background: #ffffffeb;
  border-color: var(--line);
  color: var(--ink);
  box-shadow: 0 4px 14px #2948800d;
}
.actions .app-button--secondary.el-button:hover {
  color: var(--blue);
  border-color: var(--blue);
}
.journey {
  align-self: start;
  margin-top: 32px;
  flex-wrap: wrap;
}
.journey button {
  gap: 7px;
  min-height: 40px;
  padding-right: clamp(10px, 1.2vw, 20px);
  font-size: 13px;
  font-weight: 600;
}
.journey button + button::before {
  content: '';
  height: 20px;
  width: 1px;
  background: #afc5eb;
  margin-right: 10px;
}
.journey svg,
.more svg,
.verdict svg {
  width: 18px;
  flex: none;
}
.journey svg {
  color: var(--blue);
}
.stage {
  padding-block: clamp(64px, 6vw, 100px);
  scroll-margin-top: var(--nav-height);
}
.mistakes .stage:focus {
  outline: 0;
}
h2 {
  margin-top: 14px;
  font-size: clamp(36px, 3vw, 46px);
  font-weight: 750;
  line-height: 1.34;
  letter-spacing: -0.035em;
}
.tabs {
  gap: 6px;
  margin: 30px 0 18px;
}
.tabs strong {
  color: var(--blue);
  margin-right: 14px;
  font-size: 15px;
}
.tabs button {
  min-height: 40px;
  padding: 7px 18px;
  font-size: 15px;
  font-weight: 600;
  border-radius: 24px;
}
.tabs button:hover {
  background: #e6edff;
}
.tabs button[aria-pressed='true'] {
  background: var(--ink);
  color: white;
}
.sheet,
.hidden-answers,
.contents {
  border: 1px solid var(--line);
  background: white;
  border-radius: 18px;
  box-shadow: 0 20px 56px -28px #23468233;
}
.tabs .el-input {
  margin-left: auto;
  width: 260px;
  max-width: 100%;
  height: 40px;
}
.tabs :deep(.el-input__wrapper) {
  border-radius: var(--radius-md);
}
.wrong-list {
  --color-ink: #17252e;
  --color-ink-muted: #718397;
  --color-line-soft: #e9f0f7;
  --color-hover: #edf4fc;
  --color-success: #16847b;
  --color-success-bg: #e6f7f3;
  overflow: clip;
  border: 1px solid #d4e3f4;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 16px #264f7a08;
}
.wrong-list .empty {
  margin: 0;
  padding-block: 36px;
  text-align: center;
}
.favorite-button.app-button.el-button.app-button--text {
  --app-button-color: var(--color-ink-muted);
}
.favorite-button.app-button.el-button.app-button--text[aria-pressed='true'] {
  --app-button-color: var(--color-favorite);
  --app-button-bg: var(--color-favorite-bg);
  --app-button-hover-bg: var(--color-warning-bg);
  --app-button-active-bg: var(--color-warning-bg);
}
.favorite-button :deep(.el-icon) {
  font-size: 21px;
}
.saved + .saved {
  border-top: 1px solid var(--line);
}

h3 {
  font-size: 18px;
  line-height: 1.5;
  font-weight: 650;
}
.tools {
  gap: 10px;
}
.tools .app-button--secondary.el-button {
  --app-button-border: #c8d6ea;
  --app-button-color: #264269;
}
.tools .app-button--primary.el-button {
  --app-button-bg: var(--blue);
  --app-button-border: var(--blue);
  --app-button-hover-bg: #183fb8;
  --app-button-hover-border: #183fb8;
}
.saved svg {
  color: #f4a617;
}
.note {
  font-size: 14px;
  color: #60748f;
  margin-top: 16px;
}
.review {
  background: linear-gradient(135deg, #f0f6ff, #f7fbff 65%, #e7f1ff);
}
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(282px, 26%);
  align-items: start;
  gap: 20px;
}
.sheet {
  min-width: 0;
  padding: 24px 28px;
}
.sheet :deep(.question-card__meta-tags) {
  order: 1;
  flex-basis: 100%;
  max-width: 100%;
  justify-content: flex-start;
}
.sheet :deep(.question-card--exam .question-card__svg) {
  width: 100%;
  height: auto;
}
/* 核对答案时保留题卡的对错配色，避免只读状态把选项淡化。 */
.sheet :deep(.opt-card:disabled) {
  cursor: default;
  opacity: 1;
}
.sheet :deep(.opt-card.opt-card--correct:disabled) {
  background: var(--color-success-bg);
  border-color: var(--color-success);
}
.sheet :deep(.opt-card.opt-card--wrong:disabled) {
  background: var(--color-danger-bg);
  border-color: var(--color-danger);
}
.solution {
  margin-top: 20px;
  background: #f3f7fe;
  padding: 18px 20px;
  border-radius: 10px;
  line-height: 1.85;
  font-size: 15px;
}
.verdict {
  gap: 6px;
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 650;
  color: #c4423e;
  flex-wrap: wrap;
}
.success,
.verdict span {
  color: #067862;
}
.verdict span {
  margin-left: 12px;
}
.verdict svg {
  stroke: currentColor;
  stroke-width: 48;
}
.controls {
  justify-content: flex-end;
  margin-top: 18px;
}
.review-notes {
  position: sticky;
  top: calc(var(--nav-height) + 18px);
  min-width: 0;
}
.tip {
  padding: 20px 22px;
  margin-bottom: 16px;
  background: linear-gradient(125deg, #193479, #2955c5);
  border-radius: 18px;
  color: white;
}
.tip h3 {
  font-size: 16px;
}
.tip p {
  margin-top: 8px;
  color: #eff5ff;
  font-size: 15px;
  line-height: 1.85;
}
.history {
  position: static;
  border-radius: 18px;
  max-height: clamp(260px, 100vh - 340px, 600px);
  overflow-y: auto;
  scrollbar-width: thin;
}
.hidden-answers {
  padding: 32px 24px;
  text-align: center;
}
.hidden-answers svg {
  width: 32px;
  color: var(--blue);
  margin-bottom: 12px;
}
.hidden-answers p,
.empty {
  font-size: 15px;
  line-height: 1.8;
  color: var(--muted);
  margin-top: 12px;
}
.collections {
  display: grid;
  grid-template-columns: 42% 55%;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}
.folder {
  min-width: 0;
}
.folder-title {
  border-radius: 14px 14px 0 0;
  background: var(--blue);
  color: white;
  gap: 8px;
  width: max-content;
  padding: 12px 25px 11px;
  font-size: 16px;
  font-weight: 600;
  position: relative;
}
.folder-title::after {
  content: '';
  position: absolute;
  inset: 0 -20px 0 auto;
  width: 34px;
  background: var(--blue);
  transform: skewX(25deg);
  transform-origin: bottom;
  border-radius: 0 10px 0 0;
}
.folder-title svg {
  width: 20px;
}
.contents {
  border-radius: 0 18px 18px 18px;
  padding: 24px 26px;
  background: linear-gradient(170deg, #eff5ff, white 65%);
  border-top: 4px solid var(--blue);
}
.contents .tabs {
  margin: 0 0 14px;
}
.contents .tabs button {
  font-size: 14px;
  padding: 6px 12px;
}
.saved {
  display: grid;
  align-items: center;
  grid-template-columns: 24px 1fr 128px;
  gap: 10px;
  padding-block: 20px;
}
.saved svg {
  width: 24px;
}
.saved-title {
  text-align: left;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
}
.more {
  margin-top: 18px;
  color: var(--blue);
  font-size: 15px;
  gap: 6px;
  font-weight: 600;
}
@media (max-width: 1100px) {
  .actions .app-button.el-button {
    padding-inline: 15px;
    font-size: 15px;
  }
  .sheet {
    padding: 18px;
  }
  .collections {
    grid-template-columns: 40% 56%;
  }
}
@media (max-width: 860px) {
  .wrap {
    width: 91%;
  }
  .hero-layout {
    min-height: 0;
    padding-block: 46px;
  }
  .intro {
    padding-right: 8px;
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
  .summary {
    font-size: 15px;
    line-height: 1.8;
  }
  .actions {
    gap: 8px;
    margin-top: 22px;
  }
  .actions .app-button.el-button {
    min-height: 44px;
    font-size: 14px;
    padding-inline: 14px;
  }
  .journey {
    grid-column: 1/-1;
    justify-content: center;
    margin-top: 20px;
  }
  .stage {
    padding-block: 52px;
    scroll-margin-top: 44px;
  }
  .workspace,
  .collections {
    grid-template-columns: 1fr;
  }
  .review-notes {
    position: static;
  }
  .history {
    max-height: 440px;
  }
  .hidden-answers {
    grid-row: 1;
    padding: 12px 16px;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .hidden-answers svg {
    width: 22px;
    margin: 0;
  }
  .hidden-answers p {
    display: none;
  }
  .hidden-answers h3 {
    font-size: 15px;
  }
  .closing .summary {
    max-width: none;
  }
  .closing br {
    display: none;
  }
  .tabs {
    margin-top: 22px;
    gap: 4px;
  }
  .tabs .el-input {
    width: 100%;
    margin-top: 6px;
  }
  .tabs strong {
    margin-right: 4px;
    font-size: 14px;
  }
  .tabs button {
    padding: 6px 12px;
    font-size: 14px;
  }
}
@media (max-width: 720px) {
  .hero-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
  .art {
    grid-area: 2 / 1;
  }
  .intro {
    padding: 0;
  }
  .journey {
    margin-top: 0;
  }
  .journey button {
    font-size: 13px;
    padding: 0 7px 0 0;
    gap: 4px;
  }
  .journey button + button::before {
    margin-right: 3px;
  }
  .journey svg {
    width: 16px;
  }
  h3 {
    font-size: 16px;
  }
  .sheet {
    padding: 16px 12px;
  }
  .solution {
    font-size: 14px;
    padding: 12px;
  }
  .workspace {
    gap: 12px;
  }
  .contents {
    padding: 16px;
  }
  .saved {
    grid-template-columns: 24px 1fr;
    gap: 8px;
  }
  .saved .el-select {
    grid-column: 2;
    width: min(100%, 165px);
  }
  .tabs button,
  .contents .tabs button {
    padding-inline: 9px;
    font-size: 13px;
  }
}
@media (max-width: 520px) {
  h2 em:lang(zh) {
    display: block;
  }
  h2:lang(en) {
    text-wrap: balance;
  }
  .intro .actions:lang(en) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .intro .actions:lang(en) .app-button.el-button {
    width: 100%;
  }
  .journey:lang(en) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-items: start;
  }
  .journey button:lang(en) {
    flex-direction: column;
    padding: 0;
    font-size: 12px;
  }
  .journey button:lang(en)::before {
    display: none;
  }
}
@media (max-width: 374px) {
  .actions .app-button.el-button,
  .intro .actions .app-button.el-button {
    font-size: 13px;
    padding-inline: 8px;
  }
  .journey button {
    font-size: 12px;
  }
}
</style>
