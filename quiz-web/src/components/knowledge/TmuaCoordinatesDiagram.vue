<!-- TMUA 坐标几何三节的等距、相交与弦长演示，图和数值共用同一个参数。 -->
<template>
  <figure class="tmua-figure tmua-coordinates">
    <figcaption>
      <h5>{{ demo.title }}</h5>
    </figcaption>
    <div class="controls" role="group" :aria-label="demo.label">
      <span>{{ demo.label }}</span>
      <AppButton
        v-for="v in demo.options"
        :key="v"
        size="small"
        :type="value === v ? 'primary' : 'secondary'"
        :aria-pressed="value === v"
        @click="value = v"
        >{{ v }}</AppButton
      >
    </div>
    <TmuaCoordinatePlane v-if="topic === '223001'" plot-id="tmua-bisector" :label="demo.title">
      <path class="comparison" d="M135 30L285 330" />
      <path class="curve" d="M110 230L310 130" />
      <path v-if="value" class="distance" :d="'M110 230L' + px + ' ' + py + 'L310 130'" />
      <path v-if="value" class="axis" d="M222 174l6 12 -12 6" />
      <circle class="root" cx="110" cy="230" r="5" />
      <circle class="root" cx="310" cy="130" r="5" />
      <circle class="point" :cx="px" :cy="py" r="6" />
      <text x="87" y="245">A</text><text x="318" y="124">B</text>
      <text :x="px + 10" :y="py - 9">P</text>
    </TmuaCoordinatePlane>
    <TmuaCoordinatePlane v-else-if="topic === '223002'" plot-id="tmua-secant" :label="demo.title">
      <circle class="curve" cx="210" cy="180" r="100" />
      <path class="selected" :d="'M60 ' + lineY + 'H360'" />
      <path v-if="value" class="guide" :d="'M210 180V' + lineY" />
      <circle v-for="x in crossings" :key="x" :cx="210 + 50 * x" :cy="lineY" r="6" class="point" />
    </TmuaCoordinatePlane>
    <svg v-else viewBox="0 0 340 260" role="img" :aria-label="demo.title">
      <circle class="curve" cx="170" cy="130" r="110" />
      <path class="guide" :d="'M' + left + ' ' + chordY + 'L170 130L' + right + ' ' + chordY" />
      <path class="selected" :d="'M' + left + ' ' + chordY + 'H' + right" />
      <path
        v-if="value"
        class="axis"
        :d="'M170 130V' + chordY + 'h10v' + 10 * Math.sign(value) + 'h-10'"
      />
      <circle v-for="x in [left, right]" :key="x" :cx="x" :cy="chordY" r="5" class="root" />
      <circle cx="170" cy="130" r="5" class="point" />
      <text :x="left - 20" :y="chordY + 5">A</text>
      <text :x="right + 10" :y="chordY + 5">B</text>
      <text v-if="value" x="162" text-anchor="end" :y="chordY + (value > 0 ? -9 : 18)">M</text>
      <text x="170" text-anchor="middle" :y="value < 0 ? 118 : 150">
        {{ value ? 'O' : 'O = M' }}
      </text>
      <text v-if="value" x="178" :y="(130 + chordY) / 2 + 5" class="annotation">
        {{ Math.abs(value) }}
      </text>
    </svg>
    <div class="result" aria-live="polite"><LatexText :text="result" /></div>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'
import TmuaCoordinatePlane from './TmuaCoordinatePlane.vue'
import './tmuaAlgebraDiagram.scss'

const props = defineProps<{ topic?: string }>()
// 每节用同一个控件改变单一几何条件，切换小节时由 KnowledgeVisual 按节点重新挂载。
const demo = computed(() => {
  if (props.topic === '223001')
    return {
      title: '在中垂线上移动 P',
      label: 'P 的横坐标',
      options: [-1, -0.5, 0, 0.5, 1],
      initial: -1,
    }
  if (props.topic === '223002')
    return {
      title: '直线 y = t 与半径为 2 的圆',
      label: 'y = t',
      options: [-2, 0, 1, 2, 2.5],
      initial: 1,
    }
  return {
    title: '半径为 5 的圆中，弦长怎样变化？',
    label: '弦的纵坐标',
    options: [-3, 0, 3, 4],
    initial: 3,
  }
})
const value = ref(demo.value.initial)
// 共用坐标纸的原点在 (210,180)，每单位 50 像素，P 满足 y = −2x。
const px = computed(() => 210 + 50 * value.value)
// SVG 纵坐标向下增加。
const py = computed(() => 180 + 100 * value.value)
// 直线和交点共用同一高度。
const lineY = computed(() => 180 - 50 * value.value)
// 相切时只绘制一个重合点。
const crossings = computed(() => {
  const square = 4 - value.value ** 2
  if (square < 0) return []
  return square === 0 ? [0] : [-Math.sqrt(square), Math.sqrt(square)]
})
// 弦长图以圆心为原点，每单位 22 像素。
const chordY = computed(() => 130 - 22 * value.value)
// 弦中点到任一端点的距离由勾股定理得到。
const half = computed(() => Math.sqrt(25 - value.value ** 2))
// 左端点与右端点关于垂直直径对称。
const left = computed(() => 170 - 22 * half.value)
// 右端点随半弦长移动。
const right = computed(() => 170 + 22 * half.value)
// 用精确值展示图中对应的等距、实根数与弦长。
const result = computed(() => {
  const t = value.value
  if (props.topic === '223001')
    return '$P(' + t + ',' + -2 * t + ')$，$PA^2=PB^2=' + (5 + 5 * t * t) + '$。'
  if (props.topic === '223002')
    return (
      '$x^2=' +
      (4 - t * t) +
      '$，' +
      ['没有交点', '相切于 $(0,' + t + ')$', '有两个交点'][crossings.value.length] +
      '。'
    )
  return '$OM=' + Math.abs(t) + '$，$AB=2\\sqrt{25-' + t * t + '}=' + 2 * half.value + '$。'
})
</script>
<style scoped>
.tmua-coordinates > svg {
  max-width: 300px;
  max-height: 236px;
}
.tmua-coordinates .result {
  margin-top: 8px;
  text-align: center;
}
</style>
