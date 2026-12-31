<!-- TMUA 数学1 代数讲义的计算对照、函数草图与运动图。 -->
<template>
  <figure class="tmua-figure tmua-basic-algebra">
    <template v-if="table">
      <figcaption>
        <h5><LatexText :text="table.title" /></h5>
      </figcaption>
      <table>
        <thead>
          <tr>
            <th v-for="header in table.headers" :key="header" scope="col">
              <LatexText :text="header" />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in table.rows" :key="i">
            <td v-for="(value, j) in row" :key="j"><LatexText :text="value" /></td>
          </tr>
        </tbody>
      </table>
    </template>
    <template v-else-if="plane">
      <figcaption>
        <h5>{{ plane.title }}</h5>
      </figcaption>
      <TmuaCoordinatePlane :plot-id="plotId" :label="plane.title">
        <path v-if="plane.guide" class="comparison" :d="plane.guide" />
        <path class="curve" :d="plane.line" />
        <circle
          v-for="([x, y], i) in plane.points"
          :key="i"
          class="point"
          :cx="210 + 50 * x"
          :cy="180 - 50 * y"
          r="5"
        />
        <g v-if="topic === '214009'">
          <text x="88" y="119">A</text><text x="219" y="222">M</text>
          <text x="319" y="318">B</text>
        </g>
      </TmuaCoordinatePlane>
      <p>{{ plane.note }}</p>
    </template>
    <template v-else>
      <figcaption>
        <h5>{{ speed ? '速度与位移' : '离家距离与时间' }}</h5>
      </figcaption>
      <svg
        viewBox="0 0 330 213"
        role="img"
        :aria-label="speed ? '速度图下面积为十米' : '前两小时离家六千米，停留一小时后原路返回'"
      >
        <path class="axis" d="M36 32V176H306" />
        <text x="18" y="19">{{ speed ? '速度 (m/s)' : '离家距离 (km)' }}</text>
        <text x="322" y="207" text-anchor="end">{{ speed ? '时间 (s)' : '时间 (h)' }}</text>
        <g v-for="i in 5" :key="i">
          <text :x="36 + 60 * (i - 1)" y="194" text-anchor="middle">{{ i - 1 }}</text>
        </g>
        <path class="guide" d="M36 50H156M156 50V176M216 50V176" />
        <text x="24" y="56" text-anchor="end">{{ speed ? 4 : 6 }}</text>
        <g v-if="speed">
          <polygon points="36,176 156,50 156,176" fill="#dae6ef" />
          <rect x="156" y="50" width="60" height="126" fill="#d4ebe6" />
          <polygon points="216,50 276,176 216,176" fill="#dae6ef" />
          <text x="111" y="148">4 m</text>
          <text x="172" y="117">4 m</text>
          <text x="221" y="156">2 m</text>
        </g>
        <path class="curve" d="M36 176L156 50H216L276 176" />
      </svg>
      <p>
        {{
          speed ? '两块三角形与中间的矩形合计 10 米。' : '水平段表示在离家 6 千米处停留了 1 小时。'
        }}
      </p>
    </template>
  </figure>
</template>
<script setup lang="ts">
import { computed, useId } from 'vue'
import LatexText from '../LatexText.vue'
import TmuaCoordinatePlane from './TmuaCoordinatePlane.vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
const plotId = useId()
const tables: Record<string, { title: string; headers: string[]; rows: string[][] }> = {
  '214001': {
    title: '取 $x=3,y=2$',
    headers: ['写法', '运算顺序', '值'],
    rows: [
      ['$2x-y$', '先倍乘', '$4$'],
      ['$2(x-y)$', '先作差', '$2$'],
      ['$-x^2$', '先平方', '$-9$'],
      ['$(-x)^2$', '先取负', '$9$'],
    ],
  },
  '214002': {
    title: '底数固定为 2',
    headers: ['结构', '指数', '值'],
    rows: [
      ['$2^3\\cdot2^2$', '$3+2$', '$32$'],
      ['$(2^3)^2$', '$3\\times2$', '$64$'],
      ['$2^3/2^2$', '$3-2$', '$2$'],
      ['$2^{-2}$', '$-2$', '$1/4$'],
    ],
  },
  '214003': {
    title: '同一多项式的三个输入',
    headers: ['$x$', '$-2x^2$', '$P(x)$'],
    rows: [
      ['$-1$', '$-2$', '$0$'],
      ['$0$', '$0$', '$3$'],
      ['$1$', '$-2$', '$2$'],
    ],
  },
  '214004': {
    title: '逐项展开 $(2x-3)(x+1)$',
    headers: ['乘法', '$x$', '$1$'],
    rows: [
      ['$2x$', '$2x^2$', '$2x$'],
      ['$-3$', '$-3x$', '$-3$'],
      ['列和', '$2x^2-3x$', '$2x-3$'],
    ],
  },
  '214005': {
    title: '乘积为 $-6$ 的整数对',
    headers: ['$r$', '$s$', '$r+s$'],
    rows: [
      ['$1$', '$-6$', '$-5$'],
      ['$2$', '$-3$', '$-1$'],
      ['$3$', '$-2$', '$1$'],
      ['$6$', '$-1$', '$5$'],
    ],
  },
  '214006': {
    title: '比较约分前后的值',
    headers: ['$x$', '原分式', '$x+2$'],
    rows: [
      ['$1$', '$3$', '$3$'],
      ['$2$', '无定义', '$4$'],
      ['$3$', '$5$', '$5$'],
    ],
  },
  '214007': {
    title: '方程 $kx=d$ 的三种情况',
    headers: ['$k$', '$d$', '解'],
    rows: [
      ['非零', '任意', '$d/k$'],
      ['零', '非零', '无解'],
      ['零', '零', '任意实数'],
    ],
  },
  '214008': {
    title: '平方前后哪些值满足条件？',
    headers: ['$x$', '$x=2$', '$x^2=4$'],
    rows: [
      ['$-2$', '否', '是'],
      ['$0$', '否', '否'],
      ['$2$', '是', '是'],
    ],
  },
  '214015': {
    title: '消元得到 $(k-1)y=b-2$',
    headers: ['$k$', '$b$', '公共点'],
    rows: [
      ['$\\ne1$', '任意', '一个'],
      ['$1$', '$2$', '整条线'],
      ['$1$', '$\\ne2$', '没有'],
    ],
  },
  '214016': {
    title: '比较 $x^2-2x+c=0$',
    headers: ['$c$', '$\\Delta$', '实根'],
    rows: [
      ['$0$', '$4$', '$0,2$'],
      ['$1$', '$0$', '$1$'],
      ['$2$', '$-4$', '无'],
    ],
  },
  '214017': {
    title: '检验区间 $[-1,2)$',
    headers: ['$x$', '$x\\ge-1$', '$x<2$'],
    rows: [
      ['$-1$', '是', '是'],
      ['$1$', '是', '是'],
      ['$2$', '是', '否'],
    ],
  },
  '214018': {
    title: '逐行更新 $u_{n+1}=u_n+2n$',
    headers: ['$n$', '$u_n$', '$u_{n+1}$'],
    rows: [
      ['$1$', '$3$', '$5$'],
      ['$2$', '$5$', '$9$'],
      ['$3$', '$9$', '$15$'],
      ['$4$', '$15$', '$23$'],
    ],
  },
  '214019': {
    title: '减去 $n^2$ 后的一次规律',
    headers: ['$n$', '$u_n$', '$u_n-n^2$'],
    rows: [
      ['$1$', '$4$', '$3$'],
      ['$2$', '$9$', '$5$'],
      ['$3$', '$16$', '$7$'],
      ['$4$', '$25$', '$9$'],
    ],
  },
}
// 坐标纸中原点在 (210,180)，每单位 50 像素，二次和三次曲线使用精确贝塞尔控制点。
const planes: Record<
  string,
  { title: string; line: string; guide?: string; points: [number, number][]; note: string }
> = {
  '214009': {
    title: '跨象限的线段与中点',
    line: 'M110 130L310 330',
    guide: 'M110 180V130H210 M210 330H310V180',
    points: [
      [-2, 1],
      [0, -1],
      [2, -3],
    ],
    note: '从 A 到 M、从 M 到 B 都是向右 2 格，再向下 2 格。',
  },
  '214010': {
    title: '横向变化与纵向变化',
    line: 'M60 55L360 205',
    guide: 'M110 80H310V180',
    points: [
      [-2, 2],
      [2, 0],
      [0, 1],
    ],
    note: '向右 4 格、向下 2 格，斜率为 −1/2。',
  },
  '214011': {
    title: '两根关于直线 x = 1 对称',
    line: 'M60 -120Q210 480 360 180',
    guide: 'M260 30V330',
    points: [
      [-1, 0],
      [3, 0],
      [1, -2],
    ],
    note: '顶点为 (1, −2)，与两根的水平距离都是 2。',
  },
  '214012': {
    title: '平方与立方的图像',
    line: 'M110 -20Q210 380 310 -20',
    guide: 'M135 348.75C185 11.25 235 348.75 285 11.25',
    points: [
      [0, 0],
      [1, 1],
    ],
    note: '实线为平方函数，虚线为立方函数。两图在原点和 (1, 1) 相交。',
  },
}
// 每节按考纲编号选用对照表或对应曲线。
const table = computed(() => tables[props.topic!])
// 直角坐标图共享刻度与裁剪范围。
const plane = computed(() => planes[props.topic!])
// 时间图的纵轴单位与阴影含义由当前节决定。
const speed = computed(() => props.topic === '214014')
</script>
<style scoped>
.tmua-basic-algebra > svg {
  max-width: 322px;
  max-height: 236px;
}
.tmua-basic-algebra td:last-child {
  color: var(--tm-accent);
}
</style>
