<!-- TMUA 函数图像讲义，在同一坐标尺度下比较变换、驻点及交点。 -->
<template>
  <figure class="tmua-figure tmua-graphs">
    <figcaption>
      <h5>{{ demo.title }}</h5>
    </figcaption>
    <div class="controls" role="group" :aria-label="demo.title">
      <span v-if="demo.label">{{ demo.label }}</span>
      <AppButton
        v-for="(option, i) in demo.options"
        :key="option"
        size="small"
        :aria-pressed="index === i"
        :type="index === i ? 'primary' : 'secondary'"
        @click="index = i"
        >{{ option }}</AppButton
      >
    </div>
    <TmuaCoordinatePlane :plot-id="plotId" :label="demo.title + ' · ' + demo.options[index]">
      <path v-if="plot.compare" class="comparison" :d="curve(plot.compare, plot.compareStart)" />
      <path class="curve" :d="curve(plot.fn, plot.start)" />
      <circle
        v-for="([x, y], i) in plot.points"
        :key="i"
        class="point"
        :cx="210 + 50 * x"
        :cy="180 - 50 * y"
        r="5.5"
      />
    </TmuaCoordinatePlane>
    <div class="result" aria-live="polite"><LatexText :text="plot.note" /></div>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'
import TmuaCoordinatePlane from './TmuaCoordinatePlane.vue'
import './tmuaAlgebraDiagram.scss'

type Curve = (x: number) => number
type Plot = {
  fn: Curve
  compare?: Curve
  start?: number
  compareStart?: number
  points: [number, number][]
  note: string
}
const props = defineProps<{ topic?: string }>()
const plotId = useId()
const demos: Record<string, { title: string; label?: string; options: string[]; initial: number }> =
  {
    '228001': { title: '同一点附近的三条曲线', options: ['x²', '|x|', '√x'], initial: 0 },
    '228002': { title: '与原图 y = √x 对照', options: ['先压缩', '先右移'], initial: 0 },
    '228003': { title: '直线 y = mx + 1', label: 'm', options: ['−1', '0', '1', '2'], initial: 2 },
    '228004': {
      title: '顶点的轨迹',
      label: 'b',
      options: ['−1.5', '−1', '0', '1', '1.5'],
      initial: 3,
    },
    '228005': { title: '原函数与导函数', label: 'k', options: ['−1', '0', '1'], initial: 2 },
    '228006': { title: '零点 1 的重数', label: 'n', options: ['1', '2', '3'], initial: 1 },
    '228007': {
      title: '直线与抛物线的交点',
      label: 'c',
      options: ['−2', '−1', '−0.75'],
      initial: 1,
    },
  }
// 每节默认展示最能体现临界条件的一组参数。
const demo = computed(() => demos[props.topic!]!)
const index = ref(demo.value.initial)

// 从定义域左端起画，根式的起点和折线的转角都落在采样点上。
function curve(fn: Curve, start = -3) {
  const coords = []
  for (let i = start * 100; i <= 300; i++) {
    coords.push(
      (i === start * 100 ? 'M' : 'L') + (210 + i / 2) + ' ' + (180 - 50 * fn(i / 100)).toFixed(2),
    )
  }
  return coords.join('')
}

// 曲线与标记共用所选参数，重合的根只画一个点。
const plot = computed<Plot>(() => {
  const i = index.value
  switch (props.topic) {
    case '228001': {
      const fn = [(x: number) => x * x, Math.abs, Math.sqrt][i]!
      return {
        fn,
        start: i === 2 ? 0 : -3,
        points: [
          [0.25, fn(0.25)],
          [1, 1],
        ],
        note: '$x=1/4$ 时，$y=' + ['1/16', '1/4', '1/2'][i] + '$。三条曲线都经过 $(1,1)$。',
      }
    }
    case '228002': {
      const start = i === 0 ? 1 : 0.5
      return {
        fn: (x) => Math.sqrt(2 * (x - start)),
        start,
        compare: Math.sqrt,
        compareStart: 0,
        points: [
          [start, 0],
          [start + 0.5, 1],
        ],
        note:
          i === 0
            ? '实线 $y=\\sqrt{2(x-1)}$ 从 $(1,0)$ 开始，经过 $(1.5,1)$。'
            : '实线 $y=\\sqrt{2x-1}$ 从 $(0.5,0)$ 开始，经过 $(1,1)$。',
      }
    }
    case '228003': {
      const m = i - 1
      return {
        fn: (x) => m * x + 1,
        points:
          m === 0
            ? [[0, 1]]
            : [
                [0, 1],
                [-1 / m, 0],
              ],
        note:
          m === 0
            ? '直线经过 $(0,1)$，与横轴平行。'
            : '纵截距始终为 1，横截距为 $' + -1 / m + '$。',
      }
    }
    case '228004': {
      const b = [-1.5, -1, 0, 1, 1.5][i]!
      const h = 1 - b * b
      return {
        fn: (x) => x * x - 2 * b * x + 1,
        compare: (x) => 1 - x * x,
        points: [[b, h]],
        note:
          '顶点 $(' +
          b +
          ',' +
          h +
          ')$ 在虚线上。' +
          (h > 0 ? '曲线与横轴不相交。' : h === 0 ? '曲线与横轴相切。' : '曲线与横轴有两个交点。'),
      }
    }
    case '228005': {
      const k = i - 1
      return {
        fn: (x) => x ** 3 / 3 - k * x,
        compare: (x) => x * x - k,
        points:
          k < 0
            ? []
            : k === 0
              ? [[0, 0]]
              : [
                  [-1, 2 / 3],
                  [1, -2 / 3],
                ],
        note: [
          '虚线始终在横轴上方，原函数严格递增。',
          '虚线接触横轴但没有变号，原点是水平拐点。',
          '虚线两次穿轴，实线在 $x=-1$ 处取极大值，在 $x=1$ 处取极小值。',
        ][i]!,
      }
    }
    case '228006': {
      const n = i + 1
      return {
        fn: (x) => (x + 1) * (x - 1) ** n,
        points: [
          [-1, 0],
          [1, 0],
          [0, (-1) ** n],
        ],
        note: [
          '单根处斜率为 2，曲线穿过横轴。',
          '二重根处切线水平，曲线从上方接触横轴后折返。',
          '三重根处切线水平，曲线仍从下向上穿过横轴。',
        ][i]!,
      }
    }
    default: {
      const c = [-2, -1, -0.75][i]!
      return {
        fn: (x) => x * x,
        compare: (x) => 2 * x + c,
        points:
          c === -2
            ? []
            : c === -1
              ? [[1, 1]]
              : [
                  [0.5, 0.25],
                  [1.5, 2.25],
                ],
        note: [
          '直线始终在抛物线下方，无交点。',
          '两图在 $(1,1)$ 相切，斜率均为 2。',
          '两交点为 $(0.5,0.25)$ 和 $(1.5,2.25)$。',
        ][i]!,
      }
    }
  }
})
</script>
<style scoped>
.tmua-graphs > svg {
  max-width: 306px;
  max-height: 252px;
}
</style>
