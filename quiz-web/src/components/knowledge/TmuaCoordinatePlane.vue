<!-- 二次函数与联立方程共用等比例坐标纸，数字排在网格外侧以避开交点。 -->
<template>
  <svg viewBox="0 0 420 360" role="img" :aria-label="label">
    <title>{{ label }}</title>
    <defs>
      <clipPath :id="plotId"><rect x="60" y="30" width="300" height="300" /></clipPath>
    </defs>
    <g v-for="tick in ticks" :key="tick">
      <path
        v-if="tick !== 0"
        :d="`M60 ${180 - tick * 50}h300 M${210 + tick * 50} 30v300`"
        class="grid"
      />
      <path
        v-if="tick !== 0"
        :d="`M206 ${180 - tick * 50}h8 M${210 + tick * 50} 176v8`"
        class="axis"
      />
      <text :x="210 + tick * 50" y="351" text-anchor="middle">
        {{ tick < 0 ? '−' + -tick : tick }}
      </text>
      <text x="49" :y="185 - tick * 50" text-anchor="end">{{ tick < 0 ? '−' + -tick : tick }}</text>
    </g>
    <path d="M60 180H378 M370 176L378 180L370 184 M210 330V12 M206 20L210 12L214 20" class="axis" />
    <text x="386" y="185" class="variable">x</text>
    <text x="222" y="18" class="variable">y</text>
    <g :clip-path="`url(#${plotId})`"><slot /></g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ plotId: string; label: string }>()
const ticks = [-3, -2, -1, 0, 1, 2, 3]
</script>
