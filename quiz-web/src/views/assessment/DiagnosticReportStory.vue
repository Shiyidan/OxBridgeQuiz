<!-- 独立诊断页的答卷复盘：从同一份假设答卷追踪失分、节奏、估分与学习路径。 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Aim, Clock, DataAnalysis, Guide, Right } from '@element-plus/icons-vue'
import type { ActiveExamType } from '@/stores/auth'
import { t } from '@/locales'
import { esatMistakes, esatSeconds, esatTopics } from './diagnosticSamples'

const props = defineProps<{ exam: ActiveExamType }>()
const views = [
  { id: 'topics', icon: Aim, name: '知识点表现', prompt: '哪些知识点最值得先练？' },
  { id: 'pace', icon: Clock, name: '作答节奏', prompt: '哪些题花了很久还是做错了？' },
  { id: 'score', icon: DataAnalysis, name: '平台估分区间', prompt: '这次表现大约在哪个区间？' },
  { id: 'plan', icon: Guide, name: '提升路径', prompt: '下一次练习具体怎么安排？' },
] as const
const active = ref<(typeof views)[number]['id']>('topics')
const papers = {
  ESAT: {
    module: 'Mathematics 2',
    range: [7.3, 8.3],
    plan: [
      '重做第 7 题和第 10 题，标出平移方向。',
      '对比左右平移，分别写出对应的函数式。',
      '再做一组限时题，检查是否还会选反。',
    ],
    topics: esatTopics,
    seconds: esatSeconds,
    mistakes: esatMistakes,
    advice: {
      topics: '两道错题都集中在函数与图像。先复盘图像平移，再练一组同类题。',
      pace: '第 7 题和第 10 题用时最长，也都答错了。先回看这两题，找出卡住的步骤。',
      score: '数学 2 独立估分。题量和难度会影响估分区间，实际成绩以官方发布为准。',
    },
  },
  TMUA: {
    module: 'Paper 1',
    range: [5.8, 6.6],
    plan: [
      '重做函数错题，逐一写出定义域。',
      '画出两条曲线，检查交点是否符合限制。',
      '换一组交点题，限时验证判断是否准确。',
    ],
    topics: [
      ['函数与图像', 2, 5],
      ['代数', 5, 6],
      ['数列', 4, 4],
      ['几何', 4, 5],
    ],
    seconds: [
      79, 117, 68, 96, 146, 104, 86, 95, 88, 66, 129, 132, 161, 107, 178, 92, 79, 158, 101, 144,
    ],
    mistakes: [5, 13, 15, 18, 20],
    advice: {
      topics: '五道错题中有三道涉及函数与图像。先检查定义域和交点条件，再做专项练习。',
      pace: '后十题错了四题，每题都花了两分钟以上。复盘时，试着标出可以先跳过的题。',
      score: '综合区间以两份 Paper 的作答为依据。单卷表现用于对照，不是官方分数。',
    },
  },
} as const

// 页面中的假设答卷与试答隔离，切换考试时整组更新。
const sample = computed(() => papers[props.exam])
// 用时与题号一一对应，高亮与知识点统计一致的错题。
const timing = computed(() =>
  sample.value.seconds.map((seconds, index) => {
    const number = index + 1
    const wrong = sample.value.mistakes.some((miss) => miss === number)
    return {
      number,
      seconds,
      wrong,
      label: t('第 {p0} 题，{p1} 秒，{p2}', {
        p0: number,
        p1: seconds,
        p2: t(wrong ? '答错' : '答对'),
      }),
    }
  }),
)
</script>

<template>
  <div class="report-content">
    <div class="report-views" role="group" :aria-label="t('切换报告内容')">
      <button
        v-for="view in views"
        :key="view.id"
        type="button"
        :aria-pressed="active === view.id"
        @click="active = view.id"
      >
        <component :is="view.icon" aria-hidden="true" />
        <span
          ><b>{{ t(view.name) }}</b
          ><small>{{ t(view.prompt) }}</small></span
        >
        <Right aria-hidden="true" />
      </button>
    </div>
    <figure aria-live="polite">
      <figcaption>
        <strong
          >{{ exam }} <span>/</span>
          {{ active === 'score' && exam === 'TMUA' ? 'Paper 1 + 2' : sample.module }}</strong
        >
        <span>{{ t(active === 'score' ? '平台估分区间' : '答卷分析') }}</span>
      </figcaption>
      <ol v-if="active === 'plan'" class="evidence plan">
        <li v-for="(step, index) in sample.plan" :key="step">
          <b>0{{ index + 1 }}</b
          >{{ t(step) }}
        </li>
      </ol>
      <div v-else-if="active === 'score'" class="scale">
        <strong>{{ sample.range.join(' – ') }}</strong>
        <div class="ruler">
          <i
            :style="{
              left: (sample.range[0] - 1) * 12.5 + '%',
              width: (sample.range[1] - sample.range[0]) * 12.5 + '%',
            }"
          />
        </div>
        <div class="ticks">
          <span v-for="tick in 9" :key="tick">{{ tick }}.0</span>
        </div>
      </div>
      <div v-else-if="active === 'pace'" class="evidence">
        <div class="measure">
          <span>{{ t('逐题用时（秒）') }}</span
          ><span class="legend">{{ t('错题') }}</span>
        </div>
        <div class="times">
          <div class="axis" aria-hidden="true">
            <span>180</span><span>120</span><span>60</span><span>0</span>
          </div>
          <div class="columns">
            <div
              v-for="item in timing"
              :key="item.number"
              role="img"
              :aria-label="item.label"
              :title="item.label"
              :class="{ mistake: item.wrong }"
              :style="{ height: (item.seconds / 180) * 100 + '%' }"
            >
              <span>{{ item.number }}</span>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="evidence">
        <div class="measure">
          <span>{{ t('知识点表现') }}</span
          ><span>{{ t('答对题数') }}</span>
        </div>
        <div v-for="[label, hits, total] in sample.topics" :key="label" class="bar">
          <span>{{ t(label) }}</span>
          <span class="track" aria-hidden="true"
            ><i
              :style="{ width: (hits / total) * 100 + '%' }"
              :class="{ focus: hits / total < 0.7 }"
          /></span>
          <b>{{ hits }} / {{ total }}</b>
        </div>
      </div>
      <p>
        {{
          active === 'plan'
            ? t('完成一轮训练后，用新的试卷复测，比较同一考点的正确率和用时。')
            : t(sample.advice[active])
        }}
      </p>
    </figure>
  </div>
</template>

<style scoped>
.report-content {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.65fr);
  align-items: center;
  gap: 7%;
}
.report-views button {
  display: grid;
  align-items: center;
  text-align: left;
  grid-template-columns: 24px 1fr 18px;
  gap: 16px;
  width: 100%;
  padding: 20px 10px;
  color: var(--muted);
  background: none;
  border: 0;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  font: inherit;
}
.report-views {
  border-top: 1px solid var(--line);
}
.report-views button:hover,
.report-views button[aria-pressed='true'] {
  color: var(--blue);
}
.report-views button[aria-pressed='true'] {
  border-bottom-color: currentColor;
  background: linear-gradient(90deg, #edf3ff, transparent);
}
.report-views button[aria-pressed='true'] svg:last-child {
  transform: translateX(5px);
}
.report-views svg {
  transition: transform 0.25s;
}
.report-views b {
  font-size: 19px;
  font-weight: 600;
}
.report-views small {
  display: block;
  margin-top: 6px;
  font-size: 14px;
  color: var(--muted);
}
figure {
  margin: 0;
  padding: 30px 36px;
  background: #132942;
  border-radius: 16px;
  color: #fff;
}
figcaption,
.ticks,
.measure {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
figcaption strong {
  font-size: 18px;
}
figcaption strong span {
  color: #86a6cf;
  margin: 0 5px;
}
figcaption > span {
  font-size: 12px;
  padding: 4px 9px;
  border-radius: 5px;
  background: #274362;
  color: #d8e7ff;
  flex: none;
}
.evidence,
.scale {
  min-height: 202px;
  margin: 20px 0;
  display: grid;
  align-content: center;
  gap: 16px;
}
.measure,
.scale,
.ticks {
  font-size: 13px;
  color: #b9cce4;
}
.bar {
  display: grid;
  grid-template-columns: 26% 1fr 60px;
  align-items: center;
  gap: 16px;
  font-size: 15px;
}
.bar b {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 550;
}
.track,
.ruler {
  display: block;
  height: 8px;
  border-radius: 5px;
  background: #2f4a68;
  position: relative;
}
.track i,
.ruler i {
  display: block;
  background: #72b3ff;
  height: 100%;
  border-radius: inherit;
}
.track .focus,
.ruler i {
  background: #cef462;
}
.legend::before {
  content: '';
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 6px;
  background: #cef462;
  border-radius: 2px;
}
.times {
  display: flex;
  gap: 10px;
  height: 126px;
  margin: 6px 0 22px;
  color: #b9cce4;
  font-size: 12px;
}
.axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: right;
  line-height: 0;
}
.columns {
  flex: 1;
  display: flex;
  align-items: end;
  justify-content: space-around;
  background: linear-gradient(#365069 1px, transparent 1px) 0 0 / 100% calc(100% / 3);
  box-shadow: 0 1px #365069;
}
.columns > div {
  flex: 1;
  margin: 0 1%;
  max-width: 24px;
  border-radius: 3px 3px 0 0;
  background: #72b3ff;
  position: relative;
}
.columns .mistake {
  background: #cef462;
}
.columns span {
  position: absolute;
  top: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
}
.scale strong {
  color: white;
  font-weight: 550;
  font-size: 40px;
  line-height: 1.2;
}
.ruler i {
  position: absolute;
  top: -4px;
  height: 16px;
}
.ticks {
  gap: 0;
}
figure p {
  border-top: 1px solid #365069;
  padding-top: 20px;
  margin: 0;
  color: #dce8fa;
  line-height: 1.8;
  font-size: 15px;
}
.plan {
  list-style: none;
  padding: 0;
}
.plan li {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 16px;
  line-height: 1.6;
}
.plan b {
  color: #9fd7ff;
  font: 550 18px var(--font-mono);
}
@media (prefers-reduced-motion: no-preference) {
  .track i,
  .ruler i {
    animation: fill-row 0.65s both;
    transform-origin: left;
  }
  .columns > div {
    animation: fill-col 0.65s both;
    transform-origin: bottom;
  }
  .plan li {
    animation: step 0.4s both;
  }
  .plan li:nth-child(2) {
    animation-delay: 0.12s;
  }
  .plan li:nth-child(3) {
    animation-delay: 0.24s;
  }
  @keyframes fill-row {
    from {
      transform: scaleX(0);
    }
  }
  @keyframes fill-col {
    from {
      transform: scaleY(0.1);
    }
  }
  @keyframes step {
    from {
      opacity: 0.1;
      translate: 0 8px;
    }
  }
}
@media (max-width: 860px) {
  .report-content {
    display: block;
  }
  .report-views {
    display: flex;
    gap: 6px;
    margin-bottom: 14px;
    border-top: none;
  }
  .report-views button {
    display: block;
    text-align: center;
    padding: 10px 2px;
    flex: 1;
  }
  .report-views svg,
  .report-views small {
    display: none;
  }
  .report-views b {
    font-size: 13px;
  }
  .report-views button:nth-child(3) {
    flex: 1.45;
  }
  .plan li {
    font-size: 14px;
    gap: 10px;
  }
  figure {
    padding: 22px 18px;
  }
  figcaption strong {
    font-size: 15px;
  }
  .bar {
    grid-template-columns: 34% 1fr 44px;
    gap: 8px;
    font-size: 13px;
  }
  figure p {
    font-size: 14px;
  }
  .ticks {
    font-size: 11px;
  }
  .columns > div:nth-child(even):not(:last-child) span {
    display: none;
  }
}
</style>
