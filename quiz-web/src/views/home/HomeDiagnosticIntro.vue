<!-- 桌面与移动首页共用的诊断入口，展示数学 2 答卷的逐题用时和知识点表现。 -->
<script setup lang="ts">
import { Aim, DataAnalysis, Right } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import { t } from '@/locales'
import { esatMistakes, esatSeconds, esatTopics } from '@/views/assessment/diagnosticSamples'

const emit = defineEmits<{ navigate: [targetPath: string] }>()
const totalSeconds = esatSeconds.reduce((sum, seconds) => sum + seconds, 0)
const timing = esatSeconds.map((seconds, index) => ({
  number: index + 1,
  seconds,
  wrong: esatMistakes.includes(index + 1),
}))

// 报告摘要和错题标注统一使用分秒，便于对比单题耗时与平均值。
function formatTime(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':')
}
</script>

<template>
  <section
    id="home-diagnostic-intro"
    class="study-preview diagnostic-intro"
    aria-labelledby="diagnostic-intro-title"
  >
    <div class="preview">
      <header class="copy">
        <div>
          <p class="eyebrow">01 / DIAGNOSTIC TEST</p>
          <h2 id="diagnostic-intro-title">{{ t('一次诊断，看清下一步。') }}</h2>
          <p class="summary">
            {{ t('做一套 ESAT 或 TMUA 历年卷，结合错题和逐题用时，找出最值得先练的知识点。') }}
          </p>
        </div>
        <AppButton :icon="Right" icon-position="right" @click="emit('navigate', '/assessment')">
          {{ t('探索诊断测试') }}
        </AppButton>
      </header>

      <figure>
        <figcaption>
          <strong><DataAnalysis aria-hidden="true" />ESAT <span>/</span> {{ t('数学 2') }}</strong>
          <dl>
            <div>
              <dt>{{ t('答对题数') }}</dt>
              <dd>{{ timing.length - esatMistakes.length }} / {{ timing.length }}</dd>
            </div>
            <div>
              <dt>{{ t('总用时') }}</dt>
              <dd>{{ formatTime(totalSeconds) }}</dd>
            </div>
            <div>
              <dt>{{ t('平均用时') }}</dt>
              <dd>{{ formatTime(Math.round(totalSeconds / timing.length)) }}</dd>
            </div>
          </dl>
        </figcaption>

        <div class="analysis">
          <div class="timing">
            <div class="heading">
              <h3>{{ t('逐题用时') }}</h3>
              <span class="key">{{ t('答对') }}</span>
              <span class="key wrong">{{ t('答错') }}</span>
            </div>
            <div class="chart">
              <div class="axis" aria-hidden="true">
                <span v-for="n in [3, 2, 1, 0]" :key="n">0{{ n }}:00</span>
              </div>
              <ol>
                <li
                  v-for="item in timing"
                  :key="item.number"
                  :class="{ wrong: item.wrong }"
                  :aria-label="
                    t('第 {p0} 题，{p1} 秒，{p2}', {
                      p0: item.number,
                      p1: item.seconds,
                      p2: t(item.wrong ? '答错' : '答对'),
                    })
                  "
                >
                  <div class="bar" :style="{ height: (item.seconds / 180) * 100 + '%' }">
                    <b v-if="item.wrong">{{ formatTime(item.seconds) }}</b>
                  </div>
                  <span>{{ item.number }}</span>
                </li>
              </ol>
            </div>
          </div>
          <div class="topics">
            <div class="heading">
              <h3>{{ t('知识点表现') }}</h3>
              <span>{{ t('答对题数') }}</span>
            </div>
            <div class="results">
              <template v-for="[topic, hits, total] in esatTopics" :key="topic">
                <span>{{ t(topic) }}</span>
                <div class="track" aria-hidden="true">
                  <i
                    :style="{ width: (hits / total) * 100 + '%' }"
                    :class="{ wrong: hits < total }"
                  />
                </div>
                <b>{{ hits }} / {{ total }}</b>
              </template>
            </div>
          </div>
        </div>
        <div class="insight">
          <strong><Aim aria-hidden="true" />{{ t('优先复习') }}</strong>
          <p>
            {{ t('第 7、10 题用时最长且都答错了。先复习图像平移，再限时练习。') }}
          </p>
        </div>
      </figure>
    </div>
  </section>
</template>

<style scoped src="./home-study-preview.css"></style>
<style scoped>
.diagnostic-intro {
  --accent: #365f91;
  --bar: #4c7ff6;
  --muted: #607693;
  --line: #e2ebf7;
  background: linear-gradient(112deg, #f4f8ff, #dfeaff);
}
figure {
  margin: 0;
  padding: 0 3% clamp(20px, 3.6svh, 36px);
  background: white;
  border: 1px solid #d8e6fc;
  border-radius: 17px;
  box-shadow: 0 18px 44px -21px #264c8836;
  font-variant-numeric: tabular-nums;
}
figcaption,
strong,
dl,
dl div,
.heading,
.key,
.insight {
  display: flex;
  align-items: center;
  gap: 10px;
}
figcaption {
  justify-content: space-between;
  padding-block: clamp(18px, 3.4svh, 34px);
  border-bottom: 1px solid var(--line);
  font-size: 20px;
}
strong,
h3,
dd,
b {
  font-weight: 650;
}
figcaption strong span {
  color: #a0b5d2;
}
strong svg {
  width: 1.25em;
  color: #3058ed;
}
dl,
.heading {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}
dl {
  gap: 0;
}
dl div + div {
  margin-left: 24px;
  padding-left: 24px;
  border-left: 1px solid var(--line);
}
dd {
  margin: 0;
  font-size: 19px;
  color: #183150;
}
dl div:first-child dd {
  color: #3058ed;
}
.analysis {
  display: grid;
  grid-template-columns: 56% 44%;
  margin-block: clamp(24px, 4.3svh, 46px);
}
.timing,
.topics {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: clamp(20px, 3svh, 32px);
}
.timing {
  padding-right: 7%;
}
.topics {
  padding-left: 9%;
  border-left: 1px solid var(--line);
}
.heading {
  gap: 18px;
}
h3 {
  margin: 0 auto 0 0;
  color: #162b44;
  font-size: 18px;
}
.key {
  gap: 6px;
}
.key::before {
  content: '';
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--bar);
}
.wrong {
  --bar: #fa725e;
}
.chart {
  display: flex;
  gap: 12px;
  height: clamp(122px, 20svh, 224px);
  margin-bottom: 26px;
  color: var(--muted);
  font-size: 13px;
}
.axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-block: -0.5em;
  line-height: 1;
}
ol {
  flex: 1;
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid #dbe6f5;
  background: linear-gradient(var(--line) 1px, transparent 1px) 0 0 / 100% calc(100% / 3);
}
li {
  flex: 1;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: end;
}
li span {
  position: absolute;
  top: calc(100% + 8px);
}
.bar {
  display: flex;
  justify-content: center;
  width: 53%;
  border-radius: 5px 5px 0 0;
  background: linear-gradient(var(--bar), color-mix(in srgb, var(--bar) 60%, white));
}
.bar b,
li.wrong span {
  color: #cc4534;
  font-weight: 650;
}
.bar b {
  position: absolute;
  translate: 0 -130%;
}
.results {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px 20px;
  font-size: 15px;
  color: #304862;
}
.track {
  height: 10px;
  border-radius: 5px;
  background: #edf2fa;
}
.track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--bar);
}
.insight {
  gap: 24px;
  padding: 20px 24px;
  background: linear-gradient(110deg, #eaf2ff, #f5f9ff);
  border-radius: 10px;
}
.insight strong {
  flex: none;
  color: #2752df;
  font-size: 16px;
}
.insight p {
  margin: 0;
  color: #354f6c;
  font-size: 15px;
  line-height: 1.7;
}
@media (max-height: 740px) {
  .analysis {
    margin-block: 20px;
  }
  .insight {
    padding-block: 14px;
  }
}
@media (max-width: 1100px) {
  dl div + div {
    margin-left: 12px;
    padding-left: 12px;
  }
  figcaption,
  dd,
  h3 {
    font-size: 16px;
  }
  .results {
    font-size: 13px;
    column-gap: 12px;
  }
}
@media (max-width: 860px) {
  figure {
    padding: 0 16px 16px;
  }
  figcaption {
    display: grid;
    justify-content: stretch;
    gap: 12px;
    padding-block: 12px;
  }
  dl {
    justify-content: space-between;
  }
  dl div {
    display: grid;
    gap: 4px;
  }
  dl div + div {
    border: none;
    margin: 0;
    padding: 0;
  }
  dl,
  .heading,
  .chart {
    font-size: 11px;
  }
  .analysis {
    display: block;
    margin-block: 14px;
  }
  .timing,
  .topics {
    padding: 0;
    gap: 12px;
    border: none;
  }
  .chart {
    height: clamp(88px, 14svh, 150px);
    gap: 6px;
  }
  .bar b {
    font-size: 10px;
  }
  .topics {
    margin-top: 14px;
  }
  .track {
    height: 7px;
  }
  .insight {
    align-items: start;
    flex-direction: column;
    gap: 6px;
    padding: 12px;
  }
  .insight strong,
  .insight p {
    font-size: 13px;
  }
}
@media (max-width: 860px) and (max-height: 800px) {
  .heading {
    gap: 10px;
  }
  h3 {
    font-size: 14px;
  }
  .results,
  .timing,
  .topics {
    row-gap: 6px;
  }
  .insight {
    gap: 4px;
    padding: 10px;
  }
  .insight p {
    line-height: 1.5;
  }
}
@media (max-width: 860px) and (max-height: 700px) {
  figcaption {
    display: flex;
    justify-content: space-between;
    padding-block: 10px;
  }
  dl div:not(:first-child) {
    display: none;
  }
  dl div {
    gap: 0;
    text-align: right;
  }
  figcaption strong,
  dd {
    font-size: 14px;
    gap: 6px;
  }
  .analysis {
    margin-block: 10px;
  }
  .insight strong {
    display: none;
  }
}
@media (max-width: 350px) {
  .axis {
    display: none;
  }
  figure {
    padding-inline: 12px;
  }
  .key {
    gap: 3px;
  }
}
</style>
