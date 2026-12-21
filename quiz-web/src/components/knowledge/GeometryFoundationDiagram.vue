<!-- 几何基础讲义配图：用可切换的条件对照说明角、对称、四边形与全等判定。 -->
<template>
  <figure class="foundation-figure">
    <figcaption><strong>{{ titles[kind] }}</strong><span>{{ captions[kind] }}</span></figcaption>
    <div v-if="choices.length" class="foundation-controls" :aria-label="titles[kind]">
      <AppButton v-for="(label, index) in choices" :key="label" type="secondary" size="small" :aria-pressed="selection === index" @click="selection = index">{{ label }}</AppButton>
    </div>
    <svg class="geometry-plot" viewBox="0 0 320 250" role="img" :aria-label="captions[kind]">
      <g v-if="kind === 'angle-name'">
        <path d="M70 40 V190 M70 190 H285 M70 190 L240 70" class="outline" />
        <path v-if="selection === 0" d="M70 150 A40 40 0 0 1 110 190" class="angle" />
        <path v-else d="M70 150 A40 40 0 0 1 102.67 166.94" class="angle" />
        <text x="63" y="28">A</text><text x="49" y="213">B</text><text x="285" y="211">C</text><text x="246" y="66">D</text>
        <text x="151" y="150" class="accent">{{ selection === 0 ? '∠ABC' : '∠ABD' }}</text>
      </g>
      <g v-else-if="kind === 'symmetry'">
        <polygon :points="polygonPoints" class="blue-fill" />
        <path d="M160 15 V230" class="guide dashed" />
        <circle cx="160" cy="125" r="3" class="dot" />
        <circle cx="160" cy="125" r="85" class="guide dashed" />
        <path d="M160 40 V210" class="angle" />
        <circle cx="160" cy="210" r="3" class="dot" />
        <text x="169" y="130">O</text><text x="170" y="34">A</text><text x="169" y="225">A′</text>
      </g>
      <g v-else-if="kind === 'polygon'">
        <polygon :points="adjacentPolygon" class="blue-fill" />
        <polygon :points="adjacentPolygon" transform="translate(320 0) scale(-1 1)" class="blue-fill" />
        <path :d="gapArc" class="angle" />
        <text x="139" y="135">P</text><text x="154" y="204" class="accent">θ</text>
        <text x="160" y="231" text-anchor="middle">n = {{ sides }}</text>
      </g>
      <g v-else-if="kind === 'parallel'">
        <path d="M30 80 H290 M30 175 H290 M70 215 L250 35" class="outline" />
        <path d="M205 80 h30 M110 175 h30 M226.21 58.79 A30 30 0 0 1 235 80 M131.21 153.79 A30 30 0 0 1 140 175" class="angle" />
        <path d="M50 75 l7 5 l-7 5 M50 170 l7 5 l-7 5" class="outline" />
        <text x="294" y="85">l</text><text x="294" y="180">m</text><text x="244" y="63">α</text><text x="149" y="158">β</text>
        <text x="38" y="240">l ∥ m：同一截线上的同位角相等</text>
      </g>
      <g v-else-if="kind === 'diagonals'">
        <template v-if="selection === 0">
          <path d="M60 50 H260 V200 H60 Z" class="blue-fill" />
          <path d="M60 50 L260 200 M260 50 L60 200" class="angle" />
          <path d="M60 64 H74 V50" class="guide" />
          <text x="156" y="40">8</text><text x="40" y="130">6</text>
          <text x="39" y="52">A</text><text x="270" y="52">B</text><text x="270" y="212">C</text><text x="39" y="212">D</text>
        </template>
        <template v-else>
          <path d="M160 35 L280 125 L160 215 L40 125 Z" class="blue-fill" />
          <path d="M160 35 V215 M40 125 H280" class="angle" />
          <path d="M160 113 H172 V125" class="guide" />
          <text x="154" y="25">A</text><text x="294" y="130">B</text><text x="154" y="238">C</text><text x="17" y="130">D</text>
        </template>
        <circle cx="160" cy="125" r="3" class="dot" /><text :x="selection === 0 ? 154 : 169" y="149">O</text>
        <text :x="selection === 0 ? 116 : 142" y="79">{{ selection === 0 ? 5 : 3 }}</text>
        <text x="210" :y="selection === 0 ? 77 : 119">{{ selection === 0 ? 5 : 4 }}</text>
      </g>
      <g v-else-if="kind === 'isosceles'">
        <path d="M160 35 L45 205 H275 Z" class="blue-fill" />
        <path d="M160 35 V205 M160 191 H174 V205" class="angle" />
        <path d="M96 114 l13 9 M211 123 l13 -9 M100 200 v10 M218 200 v10" class="guide" />
        <text x="154" y="25">A</text><text x="26" y="212">B</text><text x="281" y="212">C</text><text x="153" y="227">D</text>
        <text x="68" y="120">s</text><text x="239" y="120">s</text><text x="171" y="132">h</text><text x="89" y="239">b/2</text><text x="213" y="239">b/2</text>
      </g>
      <g v-else-if="kind === 'correspondence'">
        <path d="M30 160 H110 L30 50 Z" class="blue-fill" /><path d="M290 60 H210 L290 170 Z" class="teal-fill" />
        <path d="M30 148 H42 V160 M290 72 H278 V60 M70 154 v12 M250 54 v12 M24 100 h12 M24 109 h12 M284 109 h12 M284 118 h12" class="guide" />
        <text x="15" y="181">A</text><text x="112" y="179">B</text><text x="24" y="39">C</text>
        <text x="294" y="51">D</text><text x="191" y="53">E</text><text x="294" y="192">F</text>
        <text x="77" y="232">A ↔ D，B ↔ E，C ↔ F</text>
      </g>
      <g v-else-if="kind === 'ssa'">
        <path d="M15 70 A145 145 0 0 0 305 70" class="guide dashed" />
        <path d="M40 190 L160 70 L241.39 190 Z" class="blue-fill" />
        <path d="M40 190 L160 70 L78.61 190 Z" class="teal-fill" />
        <path d="M40 190 H302 M160 70 V190" class="guide dashed" />
        <path d="M65 190 A25 25 0 0 0 57.68 172.32" class="angle" />
        <circle cx="78.61" cy="190" r="4" class="dot" /><circle cx="241.39" cy="190" r="4" class="dot" />
        <text x="21" y="214">A</text><text x="69" y="213">B₁</text><text x="232" y="213">B₂</text><text x="153" y="59">C</text>
        <text x="106" y="126">r</text><text x="211" y="126">r</text><text x="167" y="153">h</text>
      </g>
    </svg>
    <p><KnowledgeText :text="explanation" /></p>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '@/components/AppButton.vue'
import KnowledgeText from './KnowledgeText.vue'
import type { GeometryMethodSection } from '@/content/knowledge/coordinateTransformMethods'

const props = defineProps<{ kind: NonNullable<GeometryMethodSection['foundationDiagram']> }>()
const selection = ref(0)
const titles = {
  'angle-name': '顶点相同，不代表是同一个角', symmetry: '半周旋转能否把顶点映到顶点？',
  parallel: '相同位置的角，相等需要平行条件', polygon: '三个正多边形能否在 P 点无缝拼合？',
  diagonals: '对角线互相平分，面积是否唯一？', isosceles: '从等腰顶点作高，一条线承担三个角色',
  correspondence: '图形转过方向，对应关系不变', ssa: '同样两边和一个非夹角，仍可有两解',
}
const captions = {
  'angle-name': 'D 位于 ∠ABC 内部；切换角名，观察被选中的范围。',
  symmetry: '绕中心 O 将顶点 A 旋转 180° 得到 A′。能否据此判断边数的奇偶性？',
  parallel: '两条平行线被同一条直线所截，α 与 β 位于对应位置。',
  polygon: '两个正 n 边形共用一边。要用一个同边长的正 m 边形填满 P 处的余角 θ，m 应是多少？',
  diagonals: 'AC 与 BD 交于各自的中点 O。比较两组附加条件对面积的限制。',
  isosceles: 'AB = AC，AD ⟂ BC。垂足 D 同时是底边中点。',
  correspondence: '两条对应边及夹角相等，先按顶点顺序写出全等关系。',
  ssa: '固定 AC 和 A 处射线，以 C 为圆心的同一圆弧与射线有两个交点。',
}
// 图示只切换与当前方法有关的条件，不加入解题所需的额外假设。
const choices = computed(() => ({
  'angle-name': ['观察 ∠ABC', '观察 ∠ABD'], symmetry: ['正方形', '正五边形'],
  polygon: ['正五边形', '正六边形'], diagonals: ['等长，各为 10', '垂直，长为 6、8'],
}[props.kind as 'angle-name' | 'symmetry' | 'polygon' | 'diagonals'] ?? []))
// 正多边形的边数同时决定图形坐标、旋转阶数与外角。
const sides = computed(() => (props.kind === 'symmetry' ? 4 : 5) + selection.value)
// 用统一圆心和半径生成等边等角的图形，避免示意图与文字条件不符。
const polygonVertices = computed(() => Array.from({ length: sides.value }, (_, i) => {
  const angle = -Math.PI / 2 + i * 2 * Math.PI / sides.value
  return { x: 160 + 85 * Math.cos(angle), y: 125 + 85 * Math.sin(angle) }
}))
// 依次连接顶点，半周旋转的像点沿竖直直径标示。
const polygonPoints = computed(() => polygonVertices.value.map(p => `${p.x},${p.y}`).join(' '))
// 从公共边出发逐次旋转外角，镜像后两图共享顶点 P。
const adjacentPolygon = computed(() => {
  let x = 160
  let y = 144
  return Array.from({ length: sides.value }, (_, i) => {
    const point = [x, y]
    const direction = i * 2 * Math.PI / sides.value
    x += 73 * Math.sin(direction)
    y -= 73 * Math.cos(direction)
    return point.join(',')
  }).join(' ')
})
// 缺口两侧与竖直向下方向的夹角均为一个外角。
const gapArc = computed(() => {
  const angle = 2 * Math.PI / sides.value
  const x = 34 * Math.sin(angle)
  const y = 144 + 34 * Math.cos(angle)
  return `M${160 + x} ${y} A34 34 0 0 1 ${160 - x} ${y}`
})
// 结论随图形条件同步更新，明确每个结论成立的前提。
const explanation = computed(() => {
  switch (props.kind) {
    case 'angle-name': return selection.value === 0 ? '$\\angle ABC=\\angle ABD+\\angle DBC$，这里 D 在整体角内部。' : '∠ABD 由 BA 与 BD 确定；BC 不属于这个角的边。'
    case 'symmetry': return selection.value === 0 ? '半周相当于跨过 $n/2$ 条边。正方形跨 2 条边，A′ 恰为对顶点。一般地，只有偶数边的正多边形有中心对称性。' : '正五边形的最小正旋转角是 $72^\\circ$。半周需转 2.5 个这样的角，A′ 落在外接圆上两相邻顶点之间的弧中点。'
    case 'parallel': return '已知 $l\\parallel m$ 才能由对应位置推出 $\\alpha=\\beta$；反过来，这组同位角相等也可用于证明两线平行。'
    case 'polygon': return selection.value === 0 ? '两个内角各为 $108^\\circ$，余角 $144^\\circ$。第三个多边形的外角是 $36^\\circ$，故 $m=10$。' : '两个内角各为 $120^\\circ$，余角也是 $120^\\circ$，故 $m=6$。一般地，$\\theta=720^\\circ/n$，所以 $m=2n/(n-4)$（$n>4$），还须检验整数性。'
    case 'diagonals': return selection.value === 0
      ? '矩形邻边满足 $a^2+b^2=100$。由 $(a-b)^2\\ge0$ 得 $ab\\le50$。图中面积为 48，正方形可达 50，故面积不唯一。'
      : '垂直使四边形成为菱形。四个直角三角形各有直角边 3、4，故面积固定为 $4\\times 3\\times 4/2=24$，周长为 $4\\sqrt{3^2+4^2}=20$。'
    case 'isosceles': return '$BD=DC=b/2$，$h^2=s^2-(b/2)^2$。要求 $0<b<2s$；取等号会使三角形退化。'
    case 'correspondence': return '$\\triangle ABC\\cong\\triangle DEF$。从对应顺序得到 $BC=EF$；不能据此断言 BC 与 EF 平行。'
    case 'ssa': return '设 C 到射线所在直线的距离为 h，垂足在射线内部。当 $h<r<AC$ 时，两个交点都在射线上。若 $r=AC$，近点退到 A，只剩一个非退化三角形。'
    default: return ''
  }
})
</script>

<style scoped>

figcaption strong { display: block; font-size: 15px; line-height: 1.65; color: #203a62; }
figcaption span { display: block; margin-top: 7px; font-size: 13px; line-height: 1.8; color: #657994; }
.foundation-controls { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.foundation-controls [aria-pressed="true"] { color: #2352cf; background: #e4edff; border-color: #8caaff; }
.geometry-plot { display: block; width: 100%; max-width: 264px; height: auto; margin: 10px auto; }
.geometry-plot text { fill: #405674; font-family: inherit; font-size: 14px; }
.outline, .blue-fill { stroke: #2452cb; stroke-width: 1.35; stroke-linejoin: round; fill: none; }
.blue-fill { fill: #f1f5fc; }
.teal-fill { fill: #eef8f6; fill-opacity: .7; stroke: #0c827b; stroke-width: 1.35; }
.angle { fill: none; stroke: #0c827b; stroke-width: 1.35; }
.guide { fill: none; stroke: #879ab5; stroke-width: 1; }
.dashed { stroke-dasharray: 5 4; }
.dot { fill: #2452cb; }
.geometry-plot .accent { fill: #0c827b; font-weight: 700; }
p { padding-top: 12px; border-top: 1px solid #d7e4fa; color: #47618a; font-size: 13px; line-height: 1.85; }
</style>
