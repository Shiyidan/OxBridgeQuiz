<!-- 诊断页标题插图：在等轴视图内绘制钟形曲面的两组网格线。 -->
<script setup lang="ts">
// 沿两个坐标方向采样同一曲面，交点与峰值标记共用投影。
function gridLine(fixed: number, direction: number) {
  return Array.from({ length: 49 }, (_, i) => {
    const u = i / 12 - 2
    const z = Math.exp(-1.12 * (u * u + fixed * fixed))
    const x = 91 + direction * (u - fixed) * 21
    const y = 83 + (u + fixed) * 7 - z * 62
    return [x.toFixed(1), y.toFixed(1)].join(',')
  }).join(' ')
}
</script>

<template>
  <svg viewBox="0 0 190 125" fill="none" aria-hidden="true">
    <radialGradient id="surface-blue" gradientUnits="userSpaceOnUse" cx="91" cy="38" r="95">
      <stop stop-color="#0963ff" />
      <stop offset=".56" stop-color="#5093ff" stop-opacity=".8" />
      <stop offset="1" stop-color="#9cc8ff" stop-opacity=".12" />
    </radialGradient>
    <path
      d="M91 21V7m-3 4 3-4 3 4M7 112l84-29 87 1m-5-3 5 3-5 3M10 107l-3 5 6 1"
      stroke="#425a7b"
      stroke-width=".9"
    />
    <g stroke="url(#surface-blue)" stroke-width=".75">
      <template v-for="i in 17" :key="i">
        <polyline v-for="d in [-1, 1]" :key="d" :points="gridLine((i - 9) / 4, d)" />
      </template>
    </g>
    <circle cx="91" cy="21" r="3.3" fill="#b8ef20" />
    <g fill="#1a3051" font-family="Georgia, serif" font-size="11" font-style="italic">
      <text x="3" y="123">x</text>
      <text x="182" y="87">y</text>
      <text x="97" y="11">z</text>
    </g>
  </svg>
</template>
