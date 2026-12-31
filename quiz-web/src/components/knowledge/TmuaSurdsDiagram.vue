<!-- TMUA 根式图解，用同一数轴对照一对相反数到原点的距离。 -->
<template>
  <figure class="tmua-surds tmua-figure" aria-labelledby="tmua-surds-title">
    <figcaption>
      <h5 id="tmua-surds-title">到原点的距离</h5>
      <p>两个点分居原点两侧，到原点的距离都是 3。</p>
    </figcaption>
    <svg viewBox="0 0 400 112" role="img" aria-label="负三和三分居原点两侧，到原点的距离都是三。">
      <path d="M20 68H380 M372 64L380 68L372 72" class="axis" />
      <path d="M56 60V40H344V60 M200 40V60" class="guide" />
      <path d="M56 40H344 M56 35V45 M200 35V45 M344 35V45" class="distance" />
      <text x="128" y="26" text-anchor="middle">|−3| = 3</text>
      <text x="272" y="26" text-anchor="middle">|3| = 3</text>
      <g
        v-for="tick in [-3, -2, -1, 0, 1, 2, 3]"
        :key="tick"
        :transform="`translate(${200 + 48 * tick}, 68)`"
      >
        <path d="M0 -5V5" class="axis" />
        <text y="24" text-anchor="middle">{{ tick < 0 ? '−' + -tick : tick }}</text>
      </g>
      <circle cx="56" cy="68" r="4.5" class="point" />
      <circle cx="344" cy="68" r="4.5" class="point" />
    </svg>
    <div class="comparison-pair">
      <div><span>负数</span><LatexText text="$\sqrt{(-3)^2}=\sqrt{9}=3$" /></div>
      <div><span>正数</span><LatexText text="$\sqrt{3^2}=\sqrt{9}=3$" /></div>
    </div>
    <p class="note">
      <LatexText text="原点到自身的距离是 $0$。三种情况都满足 $\sqrt{x^2}=|x|$。" />
    </p>
  </figure>
</template>

<script setup lang="ts">
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'

defineProps<{ topic?: string }>()
</script>
