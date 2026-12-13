<!-- 登录后桌面首页：展示当前任务、功能入口和学习详情。 -->
<script setup lang="ts">
import { computed } from 'vue'
import { t, useSiteLocale } from '@/locales'
import type { HomeTrendScore } from './useHomeDashboard'
import {
  formatScore,
  useStudentOverview,
  type StudentHomeProps,
  type StudentHomeEvents,
} from './useStudentOverview'
import './student-home-desktop.css'

interface HomeEntry {
  index: string
  title: string
  description: string
  actionLabel: string
  mark: string
  path: string | null
}

const props = defineProps<StudentHomeProps>()
const emit = defineEmits<StudentHomeEvents>()
const {
  heroContent,
  reportPath,
  diagnosticResumePath,
  practiceResumePath,
  mistakeNotebookPath,
  handlePrimaryAction,
  handleSecondaryAction,
} = useStudentOverview(props, (path) => emit('navigate', path), 'desktop')
const { isEnglish } = useSiteLocale()

// 四个固定入口覆盖诊断、练习、模考与复习；有真实进度的模块继续优先展示服务端状态。
const homeEntries = computed<HomeEntry[]>(() => {
  if (props.state === 'no-goal') {
    return [
      ['01', '诊断测试'],
      ['02', '专项练习'],
      ['03', '模考卷'],
      ['04', '错题本'],
    ].map(([index, title]) => ({
      index: index!,
      title: title!,
      description: '先选择备考目标',
      actionLabel: '选择目标后可用',
      mark: '—',
      path: null,
    }))
  }

  const diagnosticEntry: HomeEntry =
    props.state === 'progress' && props.progress
      ? {
          index: '01',
          title: '诊断测试',
          description: t('{p0} · 已答 {p1}/{p2} 题', {
            p0: t(props.progress.paperTitle),
            p1: t(props.progress.answeredCount),
            p2: t(props.progress.totalQuestions),
          }),
          actionLabel: '继续诊断测试',
          mark: props.progress.totalModuleCount
            ? `${props.progress.completedModuleCount}/${props.progress.totalModuleCount}`
            : `${props.progress.completionPercent}%`,
          path: diagnosticResumePath.value,
        }
      : props.state === 'report' && reportPath.value
        ? {
            index: '01',
            title: '诊断测试',
            description: '最新一次诊断报告已经生成',
            actionLabel: '查看新报告',
            mark: 'NEW',
            path: reportPath.value,
          }
        : {
            index: '01',
            title: '诊断测试',
            description: props.completedAttemptCount
              ? t('已完成 {p0} 次诊断', { p0: t(props.completedAttemptCount) })
              : '完成第一次诊断后查看真实结果',
            actionLabel: props.completedAttemptCount ? '查看诊断记录' : '开始第一次诊断',
            mark: props.completedAttemptCount ? String(props.completedAttemptCount) : 'GO',
            path: '/assessment',
          }

  const mockExamEntry: HomeEntry = {
    index: '03',
    title: '模考卷',
    description: '按正式考试节奏完成整套模拟卷',
    actionLabel: '选择模考卷',
    mark: '模',
    path: '/mock-exams',
  }

  const practiceRemaining = props.practice
    ? Math.max(0, props.practice.totalQuestions - props.practice.answeredCount)
    : null
  const practiceEntry: HomeEntry = props.practice
    ? {
        index: '02',
        title: '专项练习',
        description: t('当前练习已答 {p0}/{p1} 题', {
          p0: t(props.practice.answeredCount),
          p1: t(props.practice.totalQuestions),
        }),
        actionLabel: '继续当前练习',
        mark: practiceRemaining ? String(practiceRemaining) : '练',
        path: practiceResumePath.value,
      }
    : {
        index: '02',
        title: '专项练习',
        description: '按考试、知识点和难度选择练习',
        actionLabel: '选择知识点',
        mark: '练',
        path: '/question-bank',
      }

  const mistakeEntry: HomeEntry =
    props.mistakeTotal && props.mistakeTotal > 0
      ? {
          index: '04',
          title: '错题本',
          description: t('{p0} 道错题可继续复习', { p0: t(props.mistakeTotal) }),
          actionLabel: '查看错题',
          mark: String(props.mistakeTotal),
          path: mistakeNotebookPath.value,
        }
      : {
          index: '04',
          title: '错题本',
          description: props.mistakeTotal === null ? '错题数量暂未载入' : '做题后会自动收录错题',
          actionLabel: '进入错题本',
          mark: props.mistakeTotal === null ? '…' : '0',
          path: mistakeNotebookPath.value,
        }

  return [diagnosticEntry, practiceEntry, mockExamEntry, mistakeEntry]
})

// 变化文案仅在存在同评分项历史数据时出现，避免把单次成绩解释成趋势。
function formatTrend(score: HomeTrendScore): string {
  if (score.delta === null) return '暂无可比历史'
  if (score.delta === 0) return '与上次持平'
  return t('{p0} {p1}', {
    p0: t(score.delta > 0 ? '比上次高' : '比上次低'),
    p1: t(formatScore(Math.abs(score.delta))),
  })
}

// 固定入口只上报已有目标下的有效路径，no-goal 状态不会误入功能页。
function handleEntrySelection(entry: HomeEntry): void {
  if (entry.path) emit('navigate', entry.path)
}

// 状态面板的范围操作按当前任务进入最相关页面，目标管理仍由父级统一处理。
function handleScopeAction(): void {
  if (props.state === 'report') emit('navigate', reportPath.value || '/assessment')
  else if (props.state === 'active') emit('navigate', '/question-bank')
  else if (props.state === 'new' && props.currentExam === 'TMUA') {
    emit('navigate', '/exam-intro/tmua')
  } else emit('manage-goals')
}

// 进行中诊断的目标调整统一进入个人中心，避免首页直接切换考试打断当前进度语义。
function handleGoalSettingsNavigation(): void {
  emit('navigate', '/profile')
}
</script>

<template>
  <div class="home-student">
    <section v-if="loading" class="home-student-feedback" aria-live="polite" aria-busy="true">
      <span class="home-feedback-index">MY HOME</span>
      <h1>{{ t('正在读取你的备考记录') }}</h1>
      <p>{{ t('诊断、模考、练习、错题与会员状态都以服务端最新记录为准。') }}</p>
      <div class="home-student-skeleton" aria-hidden="true">
        <el-skeleton animated :rows="2" />
        <div class="home-student-skeleton-cards">
          <el-skeleton v-for="card in 3" :key="card" animated :rows="3" />
        </div>
      </div>
    </section>

    <section
      v-else-if="error"
      class="home-student-feedback home-student-feedback--error"
      role="alert"
    >
      <span class="home-feedback-index">LOAD FAILED</span>
      <h1>{{ t('首页记录暂时无法载入') }}</h1>
      <p>{{ isEnglish ? t('首页数据加载失败，请稍后重新加载。') : error }}</p>
      <button class="home-btn home-btn--primary" type="button" @click="emit('retry')">
        {{ t('重新加载') }}<span aria-hidden="true">→</span>
      </button>
    </section>

    <template v-else>
      <section
        id="home-overview"
        class="home-student-overview"
        aria-labelledby="home-student-title"
      >
        <div class="home-page home-student-overview-inner">
          <div class="home-student-hero">
            <div class="home-student-hero-copy">
              <p class="home-hello">{{ t('欢迎回来，') }}{{ username }}</p>
              <p v-if="heroContent.kicker" class="home-hero-kicker">
                {{ t(heroContent.kicker) }}
              </p>
              <h1 id="home-student-title">
                {{ t(heroContent.title) }}
              </h1>
              <p v-if="heroContent.description" class="home-student-hero-description">
                {{ t(heroContent.description) }}
              </p>

              <div v-if="state === 'no-goal'" class="home-hero-actions home-goal-actions">
                <button
                  class="home-btn home-btn--primary"
                  type="button"
                  @click="emit('select-exam', 'ESAT')"
                >
                  {{ t('选择 ESAT') }}<span aria-hidden="true">→</span>
                </button>
                <button
                  class="home-btn home-btn--secondary"
                  type="button"
                  @click="emit('select-exam', 'TMUA')"
                >
                  {{ t('选择 TMUA') }}
                </button>
              </div>
              <div v-else class="home-hero-actions">
                <button
                  class="home-btn home-btn--primary"
                  type="button"
                  @click="handlePrimaryAction"
                >
                  {{ t(heroContent.primary) }} <span aria-hidden="true">→</span>
                </button>
                <button
                  v-if="state !== 'progress' && heroContent.secondary"
                  class="home-btn home-btn--secondary"
                  type="button"
                  @click="handleSecondaryAction"
                >
                  {{ t(heroContent.secondary) }}
                </button>
              </div>
            </div>

            <aside class="home-context-panel" :aria-label="t('当前备考状态')">
              <div class="home-context-head">
                <span>{{ t(heroContent.scopeTitle) }}</span>
                <b>{{ t(heroContent.scopeText) }}</b>
              </div>
              <div class="home-context-signal home-context-signal--good">
                <span>{{ t('已经准备好') }}</span>
                <strong>{{ t(heroContent.goodTitle) }}</strong>
                <p>{{ t(heroContent.goodDetail) }}</p>
              </div>
              <div class="home-context-signal home-context-signal--focus">
                <span>{{ t('接下来') }}</span>
                <strong>{{ t(heroContent.focusTitle) }}</strong>
                <p>{{ t(heroContent.focusDetail) }}</p>
              </div>
              <div v-if="heroContent.scopeAction" class="home-context-scope">
                <button type="button" @click="handleScopeAction">
                  {{ t(heroContent.scopeAction) }}
                </button>
              </div>
              <div v-if="state === 'progress'" class="home-context-goal-link">
                <button type="button" @click="handleGoalSettingsNavigation">
                  {{ t('调整备考目标') }}<span aria-hidden="true">→</span>
                </button>
              </div>
            </aside>
          </div>

          <div class="home-entry-grid" :aria-label="t('备考功能入口')">
            <button
              v-for="entry in homeEntries"
              :key="entry.index"
              class="home-entry"
              :class="{ 'home-entry--disabled': !entry.path }"
              type="button"
              :disabled="!entry.path"
              @click="handleEntrySelection(entry)"
            >
              <span class="home-entry-index" aria-hidden="true">{{ t(entry.index) }}</span>
              <strong>{{ t(entry.title) }}</strong>
              <p>{{ t(entry.description) }}</p>
              <span class="home-entry-action"
                >{{ t(entry.actionLabel) }} <i aria-hidden="true">→</i></span
              >
              <span class="home-entry-mark" aria-hidden="true">{{ t(entry.mark) }}</span>
            </button>
          </div>

          <section
            v-if="state !== 'progress' && state !== 'new' && state !== 'idle'"
            class="home-state-detail"
            :data-state="state"
            aria-labelledby="home-detail-title"
          >
            <template v-if="state === 'no-goal'">
              <div class="home-detail-title-row">
                <div>
                  <span class="home-detail-eyebrow">CURRENT GOAL</span>
                  <h2 id="home-detail-title">{{ t('选择当前查看的备考目标') }}</h2>
                </div>
                <p>{{ t('选择不会限制以后备考另一项考试。') }}</p>
              </div>
              <div class="home-goal-card-grid">
                <button class="home-goal-card" type="button" @click="emit('select-exam', 'ESAT')">
                  <span>ESAT</span>
                  <strong>{{ t('按所选三科完成诊断') }}</strong>
                  <p>{{ t('Mathematics 1 必选，再选择另外两门科目；三科独立评分。') }}</p>
                  <i>{{ t('选择 ESAT →') }}</i>
                </button>
                <button class="home-goal-card" type="button" @click="emit('select-exam', 'TMUA')">
                  <span>TMUA</span>
                  <strong>{{ t('完成 Paper 1 与 Paper 2') }}</strong>
                  <p>{{ t('两卷记录分别保存，共同换算一个 TMUA 综合分。') }}</p>
                  <i>{{ t('选择 TMUA →') }}</i>
                </button>
              </div>
            </template>

            <template v-else-if="state === 'report'">
              <div class="home-detail-title-row">
                <div>
                  <span class="home-detail-eyebrow">LATEST REPORT</span>
                  <h2 id="home-detail-title">{{ t('最近一次诊断') }}</h2>
                </div>
                <p>{{ t(trendScores[0]?.paperTitle || '完整结果请进入诊断报告查看') }}</p>
              </div>
              <div class="home-report-detail-grid">
                <div class="home-score-list">
                  <article v-for="score in trendScores" :key="score.key" class="home-score-row">
                    <span>{{ t(score.label) }}</span>
                    <strong>{{ t(formatScore(score.score)) }}</strong>
                    <small
                      :data-trend="score.delta === null ? 'none' : score.delta >= 0 ? 'up' : 'down'"
                    >
                      {{ t(formatTrend(score)) }}
                    </small>
                  </article>
                  <p v-if="!trendScores.length" class="home-score-empty">
                    {{ t('首页未取得可展示的分数明细，请打开完整报告查看。') }}
                  </p>
                  <p class="home-score-note">
                    {{
                      t(
                        currentExam === 'ESAT'
                          ? 'ESAT 各科独立评分，不合计总分。'
                          : 'TMUA 正式结果使用 Paper 1 与 Paper 2 共同换算的综合分。',
                      )
                    }}
                  </p>
                </div>
                <article class="home-report-guide">
                  <span>{{ t('报告里先看这里') }}</span>
                  <strong>{{ t('从本次真实结果决定下一步') }}</strong>
                  <p>
                    {{
                      t('知识点、难度、单题用时与练习建议以该次完整报告为准，首页不补写缺失洞察。')
                    }}
                  </p>
                  <button type="button" @click="handlePrimaryAction">
                    {{ t('打开完整报告 →') }}
                  </button>
                </article>
              </div>
            </template>

            <template v-else-if="state === 'active' && practice">
              <div class="home-detail-title-row">
                <div>
                  <span class="home-detail-eyebrow">CURRENT PRACTICE</span>
                  <h2 id="home-detail-title">{{ t('继续当前练习记录') }}</h2>
                </div>
                <p>{{ t(currentExam) }}{{ t('专项练习') }}</p>
              </div>
              <div class="home-practice-detail-grid">
                <div v-if="trendScores.length" class="home-score-list">
                  <article v-for="score in trendScores" :key="score.key" class="home-score-row">
                    <span>{{ t(score.label) }}</span>
                    <strong>{{ t(formatScore(score.score)) }}</strong>
                    <small>{{ t(formatTrend(score)) }}</small>
                  </article>
                  <p class="home-score-note">
                    {{ t('成绩仅作最近一次诊断概览；当前练习内容以活动练习记录为准。') }}
                  </p>
                </div>
                <article class="home-current-practice">
                  <span>{{ t('接着练这一项') }}</span>
                  <strong>{{ t(currentExam) }}{{ t('· 进行中练习') }}</strong>
                  <p>
                    {{ t('已答') }}{{ t(practice.answeredCount) }} / {{ t(practice.totalQuestions)
                    }}{{ t('题； 完成剩余')
                    }}{{ t(Math.max(0, practice.totalQuestions - practice.answeredCount))
                    }}{{ t('题并提交。') }}
                  </p>
                  <div class="home-practice-meter" aria-hidden="true">
                    <i
                      :style="{
                        width: `${
                          practice.totalQuestions
                            ? Math.round((practice.answeredCount / practice.totalQuestions) * 100)
                            : 0
                        }%`,
                      }"
                    ></i>
                  </div>
                  <button type="button" @click="handlePrimaryAction">
                    {{ t('继续当前练习 →') }}
                  </button>
                </article>
              </div>
            </template>
          </section>
        </div>
      </section>
    </template>
  </div>
</template>
