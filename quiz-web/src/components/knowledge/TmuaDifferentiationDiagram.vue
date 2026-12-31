<!-- TMUA 微分图解，联动割线间隔、幂指数和三次曲线的竖直位移。 -->
<template>
  <figure class="tmua-figure tmua-differentiation">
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
        >{{ n }}</AppButton
      >
    </div>
    <svg viewBox="0 0 360 224" role="img" :aria-label="demo.title">
      <defs>
        <clipPath id="tmua-derivative-window">
          <rect x="24" y="10" width="306" height="198" />
        </clipPath>
      </defs>
      <template v-if="cubic">
        <path d="M24 110H336l-6 -4m6 4 -6 4M180 210V8l-4 6m4 -6 4 6" class="axis" />
        <text x="340" y="116" class="variable">x</text>
        <text x="189" y="16" class="variable">y</text>
        <g v-for="x in [-1, 1]" :key="x">
          <path :d="'M' + sx(x) + ' 10V199'" class="guide" />
          <text :x="sx(x)" y="218" text-anchor="middle">{{ x }}</text>
        </g>
      </template>
      <template v-else>
        <path d="M40 180H336l-6 -4m6 4 -6 4M40 205V8l-4 6m4 -6 4 6" class="axis" />
        <text x="340" y="185" class="variable">x</text>
        <text x="49" y="17" class="variable">y</text>
        <g v-for="k in 4" :key="k">
          <path :d="'M40 ' + sy(k) + 'H325'" class="grid" />
          <text x="29" :y="sy(k) + 5" text-anchor="end">{{ k }}</text>
        </g>
        <text v-for="x in [0, 1, 2]" :key="x" :x="sx(x)" y="220" text-anchor="middle">{{ x }}</text>
        <path :d="'M' + sx(1) + ' 180V' + sy(1)" class="guide" />
      </template>
      <g clip-path="url(#tmua-derivative-window)">
        <path :d="curve" class="curve" />
        <template v-if="cubic">
          <g v-for="x in [-1, 1]" :key="x">
            <path :d="'M' + (sx(x) - 22) + ' ' + sy(value - 2 * x) + 'h44'" class="selected" />
            <circle :cx="sx(x)" :cy="sy(value - 2 * x)" r="5" class="point" />
          </g>
        </template>
        <template v-else>
          <path :d="line(secant ? 2 : value)" class="comparison" />
          <path v-if="secant" :d="line(2 + value)" class="chord" />
          <circle :cx="sx(1)" :cy="sy(1)" r="5" class="root" />
          <circle
            v-if="secant"
            :cx="sx(1 + value)"
            :cy="sy((1 + value) ** 2)"
            r="5"
            class="point"
          />
        </template>
      </g>
      <template v-if="secant">
        <text :x="sx(1)" :y="sy(1) - 14" text-anchor="middle">P</text>
        <text :x="sx(1 + value) + 12" :y="sy((1 + value) ** 2) + 15">Q</text>
      </template>
    </svg>
    <div class="legend">
      <span class="curve-key">{{ cubic ? '三次曲线' : secant ? '抛物线' : '幂函数' }}</span>
      <span v-if="secant" class="chord-key">割线</span>
      <span :class="cubic ? '' : 'line-key'">{{ cubic ? '驻点' : '切线' }}</span>
    </div>
    <div class="result" aria-live="polite"><LatexText :text="result" /></div>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
// 第一节固定抛物线与切点，只移动割线的第二个点。
const secant = computed(() => props.topic === '226001')
// 第三节需要同时观察横轴上下的两个极值。
const cubic = computed(() => props.topic === '226003')
// 每节按图中正在改变的量配置控件。
const demo = computed(() => {
  if (secant.value)
    return {
      title: '从割线到切线 · y = x²',
      label: '间隔 h',
      options: [-1, -0.25, 0.25, 1],
      initial: 1,
    }
  if (cubic.value)
    return {
      title: '竖直平移 · y = x³ − 3x + c',
      label: '常数 c',
      options: [-2, 0, 2, 3],
      initial: 0,
    }
  return {
    title: '幂函数在 (1, 1) 处的切线',
    label: '指数 n',
    options: [-1, 0.5, 2, 3],
    initial: 0.5,
  }
})
const value = ref(demo.value.initial)
// 三次曲线以纵轴为中心，幂函数重点展示正半轴。
function sx(x: number) {
  return cubic.value ? 180 + 60 * x : 40 + 115 * x
}
// 横轴的位置和纵向刻度与相应的函数范围一致。
function sy(y: number) {
  return cubic.value ? 110 - 18 * y : 180 - 38 * y
}
// 所有演示直线都经过 (1,1)，仅斜率改变。
function line(m: number) {
  return 'M' + sx(0) + ' ' + sy(1 - m) + 'L' + sx(2.5) + ' ' + sy(1 + 1.5 * m)
}
// 在定义域内采样，负指数曲线从正数开始，避免跨越零点。
const curve = computed(() =>
  Array.from({ length: 251 }, (_, i) => {
    const x = cubic.value ? (i - 125) / 50 : (i + Number(!secant.value)) / 100
    const y = cubic.value ? x ** 3 - 3 * x + value.value : x ** (secant.value ? 2 : value.value)
    return (i ? 'L' : 'M') + sx(x) + ' ' + sy(y)
  }).join(' '),
)
// 以同一个参数计算斜率、极值和不同零点数。
const result = computed(() => {
  const v = value.value
  if (secant.value) return '割线斜率 $2+h=' + (2 + v) + '$，切线斜率为 2。'
  if (cubic.value)
    return (
      '极大值为 ' +
      (v + 2) +
      '，极小值为 ' +
      (v - 2) +
      '，有 ' +
      (Math.abs(v) < 2 ? 3 : Math.abs(v) === 2 ? 2 : 1) +
      ' 个不同实根。'
    )
  return '$f(x)=x^{' + (v === 0.5 ? '1/2' : v) + '}$，$f^{\\prime}(1)=' + v + '$。'
})
</script>
<style scoped>
.tmua-differentiation > svg {
  max-width: 340px;
}
.tmua-differentiation .chord {
  stroke: var(--tm-point);
  stroke-width: 1.5;
}
.tmua-differentiation .legend .chord-key::before {
  width: 20px;
  height: 2px;
  border-radius: 0;
}
.tmua-differentiation .result {
  margin-top: 8px;
  text-align: center;
}
</style>
