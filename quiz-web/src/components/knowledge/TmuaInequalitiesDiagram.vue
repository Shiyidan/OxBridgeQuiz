<!-- TMUA 不等式互动图解：比较二次曲线的零点、符号区间与端点。 -->
<template>
  <figure
    class="tmua-inequalities tmua-figure tmua-spread"
    aria-labelledby="tmua-inequalities-title"
  >
    <figcaption>
      <h5 id="tmua-inequalities-title">从图像读出不等式的解</h5>
    </figcaption>
    <div class="parameters">
      <div class="controls modes" role="group" aria-label="选择二次函数零点情况">
        <AppButton
          v-for="item in models"
          :key="item.id"
          size="small"
          :type="model === item.id ? 'primary' : 'secondary'"
          :aria-pressed="model === item.id"
          @click="model = item.id"
          >{{ item.label }}</AppButton
        >
      </div>
      <div class="controls" role="group" aria-label="选择不等号">
        <span>求解</span>
        <AppButton
          v-for="item in operators"
          :key="item.id"
          size="small"
          :type="operator === item.id ? 'primary' : 'secondary'"
          :aria-pressed="operator === item.id"
          @click="operator = item.id"
          >{{ item.label }}</AppButton
        >
      </div>
      <div class="formula"><LatexText :text="expression" /></div>
    </div>
    <div class="plot">
      <svg viewBox="0 0 420 286" role="img" :aria-label="accessibleLabel">
        <defs>
          <clipPath id="tmua-inequality-plot">
            <rect x="40" y="14" width="340" height="180" />
          </clipPath>
        </defs>
        <path
          d="M40 150H380 M373 146L380 150L373 154 M210 190V12 M206 19L210 12L214 19"
          class="axis"
        />
        <g v-for="tick in ticks" :key="tick">
          <path :d="`M${toX(tick)} 146V154`" class="axis" />
          <text
            v-if="tick !== 0"
            :x="toX(tick) + (model === 'two' && Math.abs(tick) === 1 ? tick * 14 : 0)"
            y="172"
            text-anchor="middle"
          >
            {{ tick < 0 ? '−' + -tick : tick }}
          </text>
        </g>
        <text x="386" y="155" class="variable">x</text>
        <text x="220" y="18" class="variable">y</text>
        <path clip-path="url(#tmua-inequality-plot)" :d="curvePath" class="curve" />
        <g v-for="root in roots" :key="`zero-${root}`">
          <path :d="`M${toX(root)} 150V249`" class="guide" />
          <circle :cx="toX(root)" cy="150" r="4.5" class="root" />
        </g>
        <text x="40" y="226" class="annotation">解集</text>
        <path d="M50 250H370 M57 246L50 250L57 254 M363 246L370 250L363 254" class="axis" />
        <path v-for="line in segments" :key="line" :d="line" class="selected" />
        <path v-if="positive" d="M57 246L50 250L57 254 M363 246L370 250L363 254" class="selected" />
        <g v-for="root in roots" :key="`boundary-${root}`">
          <circle
            v-if="segments.length || includeBoundary"
            :cx="toX(root)"
            cy="250"
            r="5"
            :class="includeBoundary ? 'closed' : 'open'"
          />
          <text :x="toX(root)" y="275" text-anchor="middle">{{ root < 0 ? '−1' : root }}</text>
        </g>
        <text v-if="!segments.length && !(model === 'double' && includeBoundary)" x="224" y="237">
          ∅
        </text>
      </svg>
    </div>
    <div class="result" aria-live="polite">
      <span class="control-label">解集</span><LatexText :text="solution" />
      <p>{{ reasoning }}</p>
    </div>
    <p class="note">
      图像只显示部分范围；数轴两端的线段表示继续向外延伸。等号决定零点是否包含在解集中。
    </p>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'

defineProps<{ topic?: string }>()
type Model = 'two' | 'double' | 'none'
type Operator = 'gt' | 'ge' | 'lt' | 'le'
const models: { id: Model; label: string }[] = [
  { id: 'two', label: '两个零点' },
  { id: 'double', label: '重根' },
  { id: 'none', label: '没有零点' },
]
const operators: { id: Operator; label: string }[] = [
  { id: 'gt', label: '> 0' },
  { id: 'ge', label: '≥ 0' },
  { id: 'lt', label: '< 0' },
  { id: 'le', label: '≤ 0' },
]
const model = ref<Model>('two')
const operator = ref<Operator>('lt')
const ticks = [-3, -2, -1, 0, 1, 2, 3]
const symbol: Record<Operator, string> = {
  gt: '>',
  ge: String.raw`\ge`,
  lt: '<',
  le: String.raw`\le`,
}
// 三个模型开口均向上，比较两根、重根和无实根对符号的影响。
const offset = computed(() => (model.value === 'two' ? -1 : model.value === 'none' ? 1 : 0))
// 零点位置由同一模型确定，供端点和数轴共用。
const roots = computed(() =>
  model.value === 'two' ? [-1, 1] : model.value === 'double' ? [0] : [],
)
// 非严格不等号才允许取到零点。
const includeBoundary = computed(() => operator.value === 'ge' || operator.value === 'le')
// 开口向上的三条曲线在两端均为正，正值区间用箭头表示延伸。
const positive = computed(() => operator.value === 'gt' || operator.value === 'ge')
// 图示方程与选中的符号条件保持同步。
const expression = computed(
  () =>
    `$x^2${offset.value === 0 ? '' : offset.value > 0 ? '+1' : '-1'}${symbol[operator.value]}0$`,
)
// 横轴上每个单位对应相同长度，曲线与数轴共享坐标。
function toX(x: number): number {
  return 210 + x * (160 / 3)
}
// 绘制当前二次式，避免图像与解集脱节。
const curvePath = computed(() =>
  Array.from({ length: 81 }, (_, i) => {
    const x = -3 + (i * 6) / 80
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(2)} ${(150 - 26 * (x * x + offset.value)).toFixed(2)}`
  }).join(' '),
)
// 根据零点数量和不等号确定完整解集。
const solution = computed(() => {
  if (model.value === 'none')
    return positive.value ? String.raw`$x\in\mathbb R$` : String.raw`$\varnothing$`
  if (model.value === 'double')
    return {
      gt: '$x<0$ 或 $x>0$',
      ge: String.raw`$x\in\mathbb R$`,
      lt: String.raw`$\varnothing$`,
      le: '$x=0$',
    }[operator.value]
  return {
    gt: '$x<-1$ 或 $x>1$',
    ge: String.raw`$x\le-1$ 或 $x\ge1$`,
    lt: '$-1<x<1$',
    le: String.raw`$-1\le x\le1$`,
  }[operator.value]
})
// 每条高亮线段与解集文字由同一状态计算，重根的单点用闭点表达。
const segments = computed(() => {
  if (model.value === 'none') return positive.value ? ['M50 250H370'] : []
  if (model.value === 'double') {
    if (operator.value === 'ge') return ['M50 250H370']
    if (operator.value === 'gt') return ['M50 250H210', 'M210 250H370']
    return []
  }
  return positive.value
    ? [`M50 250H${toX(-1)}`, `M${toX(1)} 250H370`]
    : [`M${toX(-1)} 250H${toX(1)}`]
})
// 按零点情况解释符号，不把屏幕截取范围误当作定义域。
const reasoning = computed(() =>
  model.value === 'two'
    ? '抛物线在两根之间位于横轴下方，外侧位于上方。'
    : model.value === 'double'
      ? '曲线只在零点接触横轴；其余地方均位于横轴上方。'
      : '曲线始终位于横轴上方，因此没有等于零或小于零的点。',
)
// 无障碍说明与当前模型和符号同步更新。
const accessibleLabel = computed(
  () =>
    `二次函数图像，${models.find((item) => item.id === model.value)?.label}，选择 ${operators.find((item) => item.id === operator.value)?.label}；${reasoning.value}`,
)
</script>
