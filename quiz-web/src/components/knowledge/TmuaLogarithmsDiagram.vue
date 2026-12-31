<!-- TMUA 指数与对数图解，比较底数、乘法与对数刻度、换元后的正根。 -->
<template>
  <figure class="tmua-figure tmua-logs">
    <figcaption>
      <h5>{{ demo.title }}</h5>
    </figcaption>
    <div class="controls" role="group" :aria-label="demo.label">
      <span>{{ demo.label }}</span>
      <AppButton
        v-for="n in demo.options"
        :key="n"
        size="small"
        :aria-pressed="value === n"
        :type="value === n ? 'primary' : 'secondary'"
        @click="value = n"
        >{{ n === 0.5 ? '½' : n }}</AppButton
      >
    </div>
    <svg viewBox="0 0 360 222" role="img" :aria-label="demo.title">
      <g v-if="topic === '225001'">
        <path d="M35 30H325M35 70H325M35 110H325M35 150H325" class="grid" />
        <path class="axis" d="M35 190H331l-6 -4m6 4l-6 4M180 190V12l-4 6m4 -6l4 6" />
        <text x="336" y="195" class="variable">x</text>
        <text x="189" y="19" class="variable">y</text>
        <text v-for="k in 4" :key="k" x="27" :y="195 - 40 * k" text-anchor="end">{{ k }}</text>
        <g v-for="x in [-2, -1, 0, 1, 2]" :key="x">
          <path class="axis" :d="'M' + (180 + 65 * x) + ' 187v6'" />
          <text :x="180 + 65 * x" y="211" text-anchor="middle">{{ x }}</text>
        </g>
        <path class="curve" :d="exponential" />
        <circle cx="180" cy="150" r="4" class="root" />
        <g v-for="x in [-1, 1]" :key="x">
          <path class="guide" :d="'M' + (180 + 65 * x) + ' 190v' + -40 * value ** x" />
          <circle :cx="180 + 65 * x" :cy="190 - 40 * value ** x" r="5" class="point" />
        </g>
      </g>
      <g v-else-if="topic === '225002'">
        <text x="16" y="31" class="annotation">真数</text>
        <text x="16" y="139" class="annotation">以 2 为底的对数</text>
        <g v-for="i in 6" :key="i">
          <path :d="'M' + (30 + 60 * (i - 1)) + ' 77v73'" class="grid" />
          <text :x="30 + 60 * (i - 1)" y="59" text-anchor="middle">
            {{ i === 1 ? '1/2' : 2 ** (i - 2) }}
          </text>
          <text :x="30 + 60 * (i - 1)" y="177" text-anchor="middle">{{ i - 2 }}</text>
        </g>
        <g v-for="y in [73, 153]" :key="y">
          <path :d="'M20 ' + y + 'H340'" class="axis" />
          <path :d="'M' + tick + ' ' + y + 'h60m-8 -5l8 5 -8 5'" class="selected" />
          <circle :cx="tick" :cy="y" r="5" class="point" />
          <text
            :x="tick + 30"
            :y="y + (y === 73 ? 23 : 49)"
            text-anchor="middle"
            class="annotation"
          >
            {{ y === 73 ? '× 2' : '+ 1' }}
          </text>
        </g>
      </g>
      <g v-else>
        <path class="axis" d="M40 12V190H335l-7 -4m7 4 -7 4" />
        <text x="342" y="194" class="variable">t</text>
        <text x="19" y="17" class="variable">y</text>
        <g v-for="i in 4" :key="i">
          <path class="grid" :d="'M40 ' + (190 - 40 * i) + 'H320'" />
          <text x="29" :y="195 - 40 * i" text-anchor="end">{{ i }}</text>
        </g>
        <text v-for="t in [0, 0.5, 1, 2, 3]" :key="t" :x="40 + 88 * t" y="211" text-anchor="middle">
          {{ t }}
        </text>
        <path class="curve" :d="reciprocal" />
        <path class="comparison" :d="'M40 ' + level + 'H321'" />
        <text x="247" :y="level + 19" class="annotation">k = {{ value }}</text>
        <g v-for="t in roots" :key="t">
          <path class="guide" :d="'M' + (40 + 88 * t) + ' 190V' + level" />
          <circle class="point" :cx="40 + 88 * t" :cy="level" r="5" />
        </g>
      </g>
    </svg>
    <div class="result" aria-live="polite"><LatexText :text="result" /></div>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
// 各图使用单个可控变量，切换小节时由父组件按节点重建。
const demo = computed(() => {
  if (props.topic === '225001')
    return {
      title: '比较 y = aˣ 在纵轴两侧的取值',
      label: '底数 a',
      options: [0.5, 1, 2],
      initial: 2,
    }
  if (props.topic === '225002')
    return {
      title: '真数翻倍，指数增加多少？',
      label: '起点 u',
      options: [0.5, 1, 2, 4, 8],
      initial: 2,
    }
  return {
    title: '水平线与 y = t + 1/t 的交点',
    label: '高度 k',
    options: [1, 2, 2.5],
    initial: 2.5,
  }
})
const value = ref(demo.value.initial)
// 指数图在横坐标 −2 至 2 之间取样，两个标记点落在整刻度上。
const exponential = computed(() =>
  Array.from(
    { length: 261 },
    (_, i) => (i ? 'L' : 'M') + (50 + i) + ' ' + (190 - 40 * value.value ** ((i - 130) / 65)),
  ).join(' '),
)
// 对数刻度上每一格代表真数乘 2。
const tick = computed(() => 90 + 60 * Math.log2(value.value))
// 正半轴上绘制可见的倒数和曲线，保留最低点 t = 1。
const reciprocal = Array.from({ length: 276 }, (_, i) => {
  const t = (25 + i) / 100
  return (i ? 'L' : 'M') + (40 + 88 * t) + ' ' + (190 - 40 * (t + 1 / t))
}).join(' ')
// 横线高度与交点共享纵坐标。
const level = computed(() => 190 - 40 * value.value)
// 只显示正根，重根在图上标一次。
const roots = computed(() => {
  const k = value.value
  if (k < 2) return []
  if (k === 2) return [1]
  const d = Math.sqrt(k * k - 4)
  return [(k - d) / 2, (k + d) / 2]
})
// 结论同时标明函数输入和还原后的原变量。
const result = computed(() => {
  const n = value.value
  if (props.topic === '225001')
    return (
      '$f(-1)=' +
      1 / n +
      '$，$f(1)=' +
      n +
      '$。' +
      (n === 1 ? '常函数。' : n > 1 ? '单调递增。' : '单调递减。')
    )
  if (props.topic === '225002')
    return '$\\log_2 ' + 2 * n + '=\\log_2 ' + n + '+1=' + (Math.log2(n) + 1) + '$'
  if (!roots.value.length) return '没有交点，原方程无实数解。'
  if (roots.value.length === 1) return '只有一个交点，$t=1$，所以 $x=0$。'
  return '$t=1/2$ 或 $2$，对应 $x=-1$ 或 $1$。'
})
</script>
<style scoped>
.tmua-logs > svg {
  max-width: 340px;
}
.tmua-logs .result {
  text-align: center;
  margin-top: 8px;
}
</style>
