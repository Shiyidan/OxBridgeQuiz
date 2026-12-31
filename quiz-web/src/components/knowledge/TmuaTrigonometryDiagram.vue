<!-- TMUA 三角讲义，用同一参数驱动图形、准确值与解数。 -->
<template>
  <figure class="tmua-figure tmua-trig">
    <figcaption>
      <h5>{{ demo.title }}</h5>
    </figcaption>
    <div class="controls" role="group" :aria-label="demo.label">
      <span>{{ demo.label }}</span>
      <AppButton
        v-for="n in demo.choices"
        :key="n"
        size="small"
        :aria-pressed="v === n"
        :type="v === n ? 'primary' : 'secondary'"
        @click="v = n"
        >{{ n }}{{ demo.degrees ? '°' : '' }}</AppButton
      >
    </div>
    <svg viewBox="0 0 360 222" role="img" :aria-label="demo.title">
      <g v-if="topic === '224001'">
        <circle cx="166" cy="110" :r="15 * v" class="guide" />
        <path :d="'M166 110L' + start + ' 155H328l-7 -4m7 4l-7 4'" class="axis" />
        <path d="M166 110V155m0 -9h9v9" class="guide" />
        <text :x="start - 14" y="171">A</text>
        <text x="160" y="102">C</text>
        <text x="16" y="29" class="annotation">A = 30°</text>
        <text x="16" y="51" class="annotation">AC = 6</text>
        <text x="16" y="73" class="annotation">h = 3</text>
        <g v-for="(x, i) in ends" :key="x">
          <path :d="'M166 110L' + x + ' 155'" class="curve" />
          <circle :cx="x" cy="155" r="4.5" class="point" />
          <text :x="x" y="176" text-anchor="middle">
            {{ ends.length === 1 ? 'B' : i ? 'B₂' : 'B₁' }}
          </text>
        </g>
      </g>
      <g
        v-else-if="topic === '224002'"
        :transform="'translate(' + (66 - radius / 2) + ' ' + (radius * 0.42 - 79) + ')'"
      >
        <path
          :d="'M100 182h' + radius + ' A' + radius + ' ' + radius + ' 0 0 0 ' + arcEnd + 'Z'"
          class="sector"
        />
        <path
          :d="'M' + (100 + radius) + ' 182 A' + radius + ' ' + radius + ' 0 0 0 ' + arcEnd"
          class="selected"
        />
        <path d="M125 182A25 25 0 0 0 113.51 160.96" class="curve" />
        <text x="80" y="192">O</text>
        <text :x="100 + radius / 2" y="203" text-anchor="middle">r = {{ v }}</text>
        <text
          :x="110 + radius * Math.cos(0.5)"
          :y="182 - radius * Math.sin(0.5)"
          class="annotation"
        >
          s = {{ v }}
        </text>
      </g>
      <g v-else-if="topic === '224003'">
        <circle cx="180" cy="111" r="92" class="curve" />
        <path d="M48 111H312M180 6V216" class="axis" />
        <path :d="'M180 111L' + ux + ' ' + uy + 'V111Z'" class="sector" />
        <path :d="'M180 ' + uy + 'H' + ux + 'V111'" class="comparison" />
        <circle :cx="ux" :cy="uy" r="5" class="point" />
        <text :x="ux + (ux > 180 ? 10 : -20)" :y="uy + (uy > 111 ? 16 : -6)">P</text>
        <text x="314" y="106">x</text>
        <text x="187" y="15">y</text>
      </g>
      <g v-else-if="topic === '224005'">
        <g
          v-for="(area, i) in [share, 1 - share]"
          :key="i"
          :transform="'translate(' + (i ? 265 : 95) + ' 111)'"
        >
          <rect
            :x="-85 * Math.sqrt(area)"
            :y="-85 * Math.sqrt(area)"
            :width="170 * Math.sqrt(area)"
            :height="170 * Math.sqrt(area)"
            :class="i ? 'sector' : 'fraction'"
          />
          <text y="-6" text-anchor="middle">{{ i ? 'sin² x' : 'cos² x' }}</text>
          <text y="18" text-anchor="middle">{{ area * 4 }} / 4</text>
        </g>
        <text x="180" y="116" text-anchor="middle">+</text>
      </g>
      <g v-else>
        <path d="M30 40H330M30 184H330" class="grid" />
        <path d="M30 10V195M24 112H344" class="axis" />
        <text x="11" y="45">1</text>
        <text x="4" y="189">−1</text>
        <text
          v-for="(tick, i) in ['0', 'π/2', 'π', '3π/2', '2π']"
          :key="tick"
          :x="30 + 75 * i"
          y="211"
          text-anchor="middle"
        >
          {{ tick }}
        </text>
        <path :d="wave" class="curve" />
        <g v-if="topic === '224004'">
          <path :d="'M' + (30 + 75 / v) + ' 20v170'" class="comparison" />
          <circle :cx="30 + 75 / v" cy="40" r="5" class="point" />
          <path :d="'M30 22h' + 300 / v + 'm0 -4v8M30 18v8'" class="distance" />
          <text :x="30 + 150 / v" y="16" text-anchor="middle">T</text>
        </g>
        <g v-else>
          <path :d="'M30 ' + (112 - 72 * v) + 'H330'" class="comparison" />
          <circle
            v-for="x in roots"
            :key="x"
            :cx="30 + 300 * x"
            :cy="112 - 72 * v"
            r="5"
            class="point"
          />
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
const demos: Record<
  string,
  { title: string; label: string; choices: number[]; initial: number; degrees?: boolean }
> = {
  '224001': {
    title: '圆与射线决定可行的顶点 B',
    label: '边长 a',
    choices: [2, 3, 4, 6],
    initial: 4,
  },
  '224002': { title: '圆心角固定为 1 弧度', label: '半径 r', choices: [1, 2, 3], initial: 2 },
  '224003': {
    title: '单位圆上的四个对称点',
    label: '角度',
    choices: [30, 150, 210, 330],
    initial: 150,
    degrees: true,
  },
  '224004': { title: '正弦曲线与第一条正对称轴', label: '倍率 B', choices: [1, 2, 3], initial: 2 },
  '224005': {
    title: '两块面积合起来等于 1',
    label: '角度',
    choices: [30, 45, 60],
    initial: 30,
    degrees: true,
  },
  '224006': {
    title: '水平线与正弦曲线的交点',
    label: '高度 k',
    choices: [0, 0.5, 1, 1.25],
    initial: 0.5,
  },
}
const props = defineProps<{ topic?: string }>()
// KnowledgeVisual 按考纲节点重建图解，参数随之回到本节初值。
const demo = computed(() => demos[props.topic!]!)
const v = ref(demo.value.initial)
const start = 166 - 45 * Math.sqrt(3)
// 过滤起点 A，避免把长度为零的底边当作可行解。
const ends = computed(() => {
  if (v.value < 3) return []
  const offset = 15 * Math.sqrt(v.value ** 2 - 9)
  if (v.value === 3) return [166]
  return v.value < 6 ? [166 - offset, 166 + offset] : [166 + offset]
})
// 1 弧度扇形的两条半径使用相同缩放比例。
const radius = computed(() => v.value * 52)
// 终点相对起始水平半径逆时针转过 1 弧度。
const arcEnd = computed(
  () => 100 + radius.value * Math.cos(1) + ' ' + (182 - radius.value * Math.sin(1)),
)
// 单位圆横向投影对应余弦。
const ux = computed(() => 180 + 92 * Math.cos((v.value * Math.PI) / 180))
// SVG 的纵轴朝下，正弦投影需反号。
const uy = computed(() => 111 - 92 * Math.sin((v.value * Math.PI) / 180))
// 三个特殊角的余弦平方都可用四分之一表示。
const share = computed(() => (v.value === 30 ? 0.75 : v.value === 45 ? 0.5 : 0.25))
// 解方程时固定正弦曲线，观察周期时改变横向倍率。
const wave = computed(() => {
  const b = props.topic === '224004' ? v.value : 1
  return Array.from(
    { length: 301 },
    (_, i) => (i ? 'L' : 'M') + (30 + i) + ' ' + (112 - 72 * Math.sin((2 * Math.PI * b * i) / 300)),
  ).join(' ')
})
// 交点以整周的比例定位，闭区间两端分别计数。
const roots = computed(() =>
  v.value === 0 ? [0, 0.5, 1] : v.value === 0.5 ? [1 / 12, 5 / 12] : v.value === 1 ? [0.25] : [],
)
// 图下保留精确值和关键边界的解释。
const result = computed(() => {
  const n = v.value
  switch (props.topic) {
    case '224001':
      return '可构成 ' + ends.value.length + ' 个三角形。' + (n === 6 ? '另一交点与 A 重合。' : '')
    case '224002':
      return '$s=' + n + '$，$S=' + (n * n) / 2 + '$。'
    case '224003':
      return (
        '$P=(' + (ux.value < 180 ? '-' : '') + '\\sqrt3/2,' + (uy.value > 111 ? '-' : '') + '1/2)$'
      )
    case '224004':
      return (
        '$T=' +
        (n === 1 ? '2\\pi' : n === 2 ? '\\pi' : '2\\pi/3') +
        '$，对称轴 $x=\\pi/' +
        2 * n +
        '$。'
      )
    case '224005':
      return '$\\cos^2 x+\\sin^2 x=' + share.value * 4 + '/4+' + (4 - share.value * 4) + '/4=1$'
    default:
      return '$\\sin x=' + n + '$ 在 $[0,2\\pi]$ 内有 ' + roots.value.length + ' 个解。'
  }
})
</script>
<style scoped>
.tmua-trig > svg {
  max-width: 340px;
}
.tmua-trig > svg .sector {
  fill: #e0eaf4;
  stroke: var(--tm-curve);
  stroke-width: 1.4;
}
.fraction {
  fill: #cce6df;
}
.tmua-trig .result {
  margin-top: 8px;
  text-align: center;
}
</style>
