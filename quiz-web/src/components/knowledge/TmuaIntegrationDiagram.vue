<!-- TMUA 积分图解，展示带符号面积、累积量、区间方向、梯形近似和初值。 -->
<template>
  <figure class="tmua-figure tmua-integration">
    <figcaption>
      <h5>{{ demo.title }}</h5>
    </figcaption>
    <div v-if="demo.options.length" class="controls" role="group" :aria-label="demo.label">
      <span>{{ demo.label }}</span>
      <AppButton
        v-for="n in demo.options"
        :key="n"
        size="small"
        :aria-pressed="v === n"
        :type="v === n ? 'primary' : 'secondary'"
        @click="v = n"
        >{{ n }}</AppButton
      >
    </div>
    <svg viewBox="0 0 360 218" role="img" :aria-label="demo.title">
      <g v-if="topic === '227001'">
        <path class="minus" d="M46 130H132L46 188Z" />
        <path class="plus" d="M132 130H304V14Z" />
        <path class="axis" d="M46 8V202M46 130H330M304 14V130" />
        <path class="curve" d="M46 188L304 14" />
        <text x="23" y="193">−2</text>
        <text x="30" y="135">0</text>
        <text x="135" y="149">1</text>
        <text x="300" y="150">3</text>
        <text x="335" y="135">x</text>
        <text x="56" y="151">−1</text>
        <text x="254" y="102">+4</text>
        <text x="86" y="45">y = 2x − 2</text>
      </g>
      <g v-else-if="topic === '227004'">
        <g v-for="i in 5" :key="i">
          <path class="grid" :d="'M' + (106 + 53 * (i - 1)) + ' 34v154'" />
          <text :x="106 + 53 * (i - 1)" y="24" text-anchor="middle">{{ i - 1 }}</text>
        </g>
        <text x="12" y="65">I(0, 2)</text>
        <text x="12" y="119">I(2, {{ v }})</text>
        <text x="12" y="179">I(0, {{ v }})</text>
        <path class="curve" d="M106 60H212l-8 -5m8 5 -8 5" />
        <path
          :class="v < 2 ? 'reverse' : 'curve'"
          :d="'M212 114H' + endX + (v < 2 ? 'l8 -5m-8 5 8 5' : 'l-8 -5m8 5 -8 5')"
        />
        <path class="selected" :d="'M106 174H' + endX + 'l-8 -5m8 5 -8 5'" />
        <path class="grid" d="M12 144H338" />
      </g>
      <g v-else-if="topic === '227006'">
        <path class="axis" d="M20 154H337M180 10V206" />
        <text x="339" y="159">x</text>
        <text x="190" y="17">y</text>
        <path
          v-for="c in [-1, 0, 1]"
          :key="c"
          :d="'M50 ' + (54 - 40 * c) + ' Q180 ' + (254 - 40 * c) + ' 310 ' + (54 - 40 * c)"
          :class="v === c ? 'curve' : 'guide'"
        />
        <path :d="'M180 ' + (154 - 40 * v) + 'h82.22v-40'" class="comparison" />
        <circle class="root" cx="180" :cy="154 - 40 * v" r="5" />
        <circle class="point" cx="262.22" :cy="114 - 40 * v" r="5" />
        <text x="311" :y="141 - 40 * v" class="annotation">+1</text>
        <text x="180" y="216" text-anchor="middle">0</text>
        <text x="262.22" y="216" text-anchor="middle">1</text>
      </g>
      <g v-else>
        <path class="axis" d="M42 10V183H337" />
        <text x="25" y="188">0</text>
        <text x="340" y="188">{{ topic === '227003' ? 't' : 'x' }}</text>
        <g v-if="topic === '227002'">
          <path d="M42 23H306V183" class="guide" />
          <path :d="powerCurve + 'V183Z'" class="plus" />
          <path :d="powerCurve" class="curve" />
          <text x="22" y="28">1</text>
          <text x="302" y="204">1</text>
          <text x="89" y="50">
            y = x
            <tspan dy="-7" font-size="12">{{ v }}</tspan>
          </text>
        </g>
        <g v-else-if="topic === '227003'">
          <path d="M42 183L174 103V183Z" class="plus" />
          <path :d="'M174 183V103L' + edge + ' ' + (103 - 80 * v) + 'V183Z'" class="minus" />
          <path class="curve" d="M42 183L306 23" />
          <path class="guide" :d="'M42 103H174V183M' + edge + ' 183V' + (103 - 80 * v)" />
          <text x="26" y="108">2</text>
          <text x="170" y="204">1</text>
          <text :x="edge" y="204" text-anchor="start">{{ 1 + v }}</text>
          <text x="75" y="48">y = 2t</text>
        </g>
        <g v-else>
          <path
            v-for="(p, i) in nodes.slice(1)"
            :key="i"
            class="trap"
            :d="'M' + nodes[i]!.x + ' 183V' + nodes[i]!.y + 'L' + p.x + ' ' + p.y + 'V183Z'"
          />
          <path class="curve" d="M42 183Q174 183 306 23" />
          <circle v-for="p in nodes" :key="p.x" :cx="p.x" :cy="p.y" class="point" r="4" />
          <text v-for="p in nodes.slice(1)" :key="p.x" :x="p.x" y="205" text-anchor="middle">
            {{ p.t }}
          </text>
          <text x="75" y="48">y = x²</text>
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
const demos: Record<string, { title: string; label: string; options: number[]; initial: number }> =
  {
    '227001': { title: '同一图形的净值与总面积', label: '', options: [], initial: 0 },
    '227002': {
      title: '单位区间内的幂函数面积',
      label: '指数 n',
      options: [0.5, 1, 2, 3],
      initial: 2,
    },
    '227003': {
      title: '上限从 1 移到 1 + h',
      label: '增量 h',
      options: [1, 0.5, 0.25, 0.1],
      initial: 0.5,
    },
    '227004': { title: '先到 2，再从 2 出发', label: '终点 b', options: [1, 3, 4], initial: 1 },
    '227005': { title: '用弦代替抛物线', label: '梯形数', options: [1, 2, 4], initial: 2 },
    '227006': {
      title: '相同的导数，不同的初值',
      label: '初值 y(0)',
      options: [-1, 0, 1],
      initial: 1,
    },
  }
// 父组件按小节重新挂载，初始参数与本节讲解相对应。
const demo = computed(() => demos[props.topic!]!)
const v = ref(demo.value.initial)
// 先对横坐标作平方采样，使根号曲线在原点附近也平滑。
const powerCurve = computed(() =>
  Array.from({ length: 101 }, (_, i) => {
    const x = (i / 100) ** 2
    return (i ? 'L' : 'M') + (42 + 264 * x) + ' ' + (183 - 160 * x ** v.value)
  }).join(' '),
)
// 新增面积的右边界对应自变量 1+h。
const edge = computed(() => 174 + 132 * v.value)
// 两段积分共享同一刻度，折返箭头与合并结果对齐。
const endX = computed(() => 106 + 53 * v.value)
// 由同一组等距节点绘制梯形并计算近似值。
const nodes = computed(() =>
  Array.from({ length: v.value + 1 }, (_, i) => {
    const t = (2 * i) / v.value
    return { t, x: 42 + 132 * t, y: 183 - 40 * t * t }
  }),
)
// 每个小区间贡献两端高度的平均值乘以宽度。
const estimate = computed(() =>
  nodes.value
    .slice(1)
    .reduce((sum, p, i) => sum + (nodes.value[i]!.t ** 2 + p.t ** 2) / v.value, 0),
)
// 图下数字与当前参数同步，保留积分值和几何面积的区别。
const result = computed(() => {
  const n = v.value
  switch (props.topic) {
    case '227001':
      return '定积分 $-1+4=3$，总面积 $1+4=5$。'
    case '227002':
      return (
        '$\\int_0^1 x^{' +
        (n === 0.5 ? '1/2' : n) +
        '}\\,dx=' +
        (n === 0.5 ? '2/3' : '1/' + (1 + n)) +
        '$'
      )
    case '227003':
      return '新增面积为 ' + Number((2 * n + n * n).toFixed(4)) + '，平均高度为 ' + (2 + n) + '。'
    case '227004':
      return '$I(0,2)+I(2,' + n + ')=I(0,' + n + ')$'
    case '227005':
      return (
        '$T_' +
        n +
        '=' +
        estimate.value +
        '$，比精确值多 $' +
        (n === 1 ? '4/3' : '1/' + (3 * n * n) / 4) +
        '$。'
      )
    default:
      return '$y(0)=' + n + '$，$y(1)=' + (n + 1) + '$，增量为 1。'
  }
})
</script>
<style scoped>
.tmua-integration > svg {
  max-width: 340px;
}
.tmua-integration > svg .plus {
  fill: #d3ebe6;
}
.tmua-integration > svg .minus {
  fill: #f6dfc5;
}
.tmua-integration > svg .reverse {
  stroke: var(--tm-point);
  stroke-width: 1.8;
}
.tmua-integration > svg .trap {
  fill: #d3ebe6;
  stroke: var(--tm-accent);
  stroke-width: 1.2;
}
.tmua-integration .result {
  text-align: center;
  margin-top: 8px;
}
</style>
