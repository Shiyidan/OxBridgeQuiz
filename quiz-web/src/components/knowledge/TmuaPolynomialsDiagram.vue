<!-- TMUA 余式定理图解，曲线上五个取值点与表中五个一次除式逐一对应。 -->
<template>
  <figure class="tmua-polynomials tmua-figure" aria-labelledby="tmua-polynomials-title">
    <figcaption>
      <h5 id="tmua-polynomials-title">余数为零，曲线穿过横轴还是与它相切？</h5>
      <p><LatexText text="$P(x)=x^3-3x+2=(x-1)^2(x+2)$" /></p>
    </figcaption>
    <svg
      viewBox="0 0 400 206"
      role="img"
      aria-label="曲线在 x 等于负二时穿过横轴，在 x 等于一时与横轴相切。这两处余数为零。"
    >
      <defs>
        <clipPath id="tmua-polynomials-plot">
          <rect x="36" y="14" width="328" height="184" />
        </clipPath>
      </defs>
      <path
        d="M30 160H370 M363 156L370 160L363 164 M200 191V10 M196 17L200 10L204 17"
        class="axis"
      />
      <text x="378" y="165" class="variable">x</text>
      <text x="211" y="21" class="variable">P(x)</text>
      <g v-for="y in [2, 4]" :key="y">
        <path :d="`M196 ${gy(y)}h8`" class="axis" />
        <text x="188" :y="gy(y) + 5" text-anchor="end">{{ y }}</text>
      </g>
      <path d="M140 160V48H176 M194 48H320V160" class="guide" />
      <path clip-path="url(#tmua-polynomials-plot)" :d="curve" class="curve" />
      <g v-for="point in samples" :key="point.x">
        <path :d="`M${gx(point.x)} 156v8`" class="axis" />
        <text
          :x="gx(point.x) + (point.x === -2 ? 14 : point.x === 0 ? -10 : 0)"
          y="182"
          text-anchor="middle"
        >
          {{ point.label }}
        </text>
        <circle
          :cx="gx(point.x)"
          :cy="gy(point.y)"
          r="4.5"
          :class="point.y === 0 ? 'root' : 'point'"
        />
      </g>
      <text x="56" y="138" text-anchor="middle" class="annotation">穿过</text>
      <text x="260" y="136" text-anchor="middle" class="annotation">相切</text>
    </svg>
    <table aria-label="各除式及对应的余数">
      <tbody>
        <tr>
          <th scope="row"><i>a</i></th>
          <th v-for="point in samples" :key="point.x" scope="col">{{ point.label }}</th>
        </tr>
        <tr>
          <th scope="row">除式</th>
          <td v-for="point in samples" :key="point.x"><LatexText :text="point.divisor" /></td>
        </tr>
        <tr>
          <th scope="row">余数</th>
          <td v-for="point in samples" :key="point.x" :class="{ zero: point.y === 0 }">
            {{ point.y }}
          </td>
        </tr>
      </tbody>
    </table>
    <p class="note">
      <LatexText
        text="$x+2$ 和 $x-1$ 都是因式。只有 $x-1$ 重复出现，所以曲线在 $x=1$ 两侧不变号。"
      />
    </p>
  </figure>
</template>

<script setup lang="ts">
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'

defineProps<{ topic?: string }>()

// 表格、标记点和曲线使用同一多项式。
function polynomial(x: number): number {
  return x ** 3 - 3 * x + 2
}

const samples = [-2, -1, 0, 1, 2].map((x) => ({
  x,
  y: polynomial(x),
  label: String(x).replace('-', '−'),
  divisor: '$x' + (x < 0 ? '+' + -x : x > 0 ? '-' + x : '') + '$',
}))

// 横轴为除式零点，五个取值等距排列。
function gx(x: number): number {
  return 200 + 60 * x
}
// 纵轴标出余数，留出曲线穿过横轴后的空间。
function gy(y: number): number {
  return 160 - 28 * y
}

// 采样范围包含两个根的左右两侧，能分辨穿过和相切。
const curve = Array.from({ length: 201 }, (_, i) => {
  const x = -2.5 + i / 40
  return (i === 0 ? 'M' : 'L') + gx(x) + ' ' + gy(polynomial(x)).toFixed(2)
}).join(' ')
</script>

<style scoped>
.tmua-polynomials > svg {
  max-width: 360px;
}
.tmua-polynomials table {
  font-size: 13px;
}
.tmua-polynomials td,
.tmua-polynomials th {
  padding: 4px 2px;
}
.tmua-polynomials .zero {
  color: var(--tm-accent);
  background: var(--tm-tint);
  font-weight: 700;
}
</style>
