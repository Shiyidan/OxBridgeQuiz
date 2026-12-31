<!-- TMUA 统计图示，用同一组数据比较频数、中心与变化趋势。 -->
<template>
  <figure class="tmua-figure tmua-statistics">
    <template v-if="topic === '216001'">
      <figcaption><h5>两组的通过情况</h5></figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">组别</th>
            <th scope="col">通过</th>
            <th scope="col">未通过</th>
            <th scope="col">通过率</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">甲</th>
            <td>12</td>
            <td>8</td>
            <td>60%</td>
          </tr>
          <tr>
            <th scope="row">乙</th>
            <td>20</td>
            <td>20</td>
            <td>50%</td>
          </tr>
          <tr>
            <th scope="row">合计</th>
            <td>32</td>
            <td>28</td>
            <td>约 53.3%</td>
          </tr>
        </tbody>
      </table>
      <p>乙组人数是甲组的两倍，合并通过率更接近乙组。</p>
    </template>
    <template v-else-if="topic === '216002'">
      <figcaption><h5>柱内数字表示人数</h5></figcaption>
      <svg
        viewBox="0 0 360 200"
        role="img"
        aria-label="等待时间直方图，组宽为5、10、15分钟，对应人数为20、20、30"
      >
        <text x="10" y="18" class="annotation">频数密度（人/分钟）</text>
        <path class="axis" d="M32 30V150H340" />
        <g fill="#d9e8f6" stroke="#396384">
          <rect x="32" y="42" width="50" height="108" />
          <rect x="82" y="96" width="100" height="54" fill="#d9eeea" />
          <rect x="182" y="96" width="150" height="54" />
        </g>
        <g text-anchor="middle">
          <text x="57" y="102">20</text>
          <text x="132" y="129">20</text>
          <text x="257" y="129">30</text>
          <text v-for="n in [0, 5, 15, 30]" :key="n" :x="32 + n * 10" y="170">{{ n }}</text>
          <text x="17" y="47">4</text>
          <text x="17" y="101">2</text>
          <text x="180" y="193" class="annotation">等待时间（分钟）</text>
        </g>
      </svg>
    </template>
    <template v-else-if="topic === '216003'">
      <figcaption>
        <h5>最大值增加 10，均值只增加 2</h5>
        <p>蓝点为数据，橙色三角为均值。</p>
      </figcaption>
      <svg viewBox="0 0 360 146" role="img" aria-label="最大值从6移动到16，均值从4移动到6">
        <g v-for="(last, i) in [6, 16]" :key="last" :transform="'translate(0 ' + i * 68 + ')'">
          <text x="0" y="37" class="annotation">{{ i ? '改后' : '原组' }}</text>
          <path class="axis" d="M48 32H344" />
          <circle
            v-for="n in [2, 3, 4, 5, last]"
            :key="n"
            :cx="48 + 18 * n"
            cy="32"
            r="5.5"
            class="dot"
          />
          <polygon
            :transform="'translate(' + (48 + 18 * (4 + 2 * i)) + ' 0)'"
            points="-6,9 6,9 0,21"
            fill="#ac6129"
          />
          <text v-for="n in [2, 4, 6, 16]" :key="n" :x="48 + 18 * n" y="57" text-anchor="middle">
            {{ n }}
          </text>
        </g>
      </svg>
      <p>两组的第三个蓝点都在 4，中位数保持不变。</p>
    </template>
    <template v-else>
      <figcaption><h5>纵坐标加倍，线性相关强度不变</h5></figcaption>
      <svg
        viewBox="0 0 360 175"
        role="img"
        aria-label="横轴不变，纵坐标加倍后趋势线更陡，两图均呈正相关"
      >
        <g v-for="k in [1, 2]" :key="k" :transform="'translate(' + (k - 1) * 180 + ' 0)'">
          <path d="M22 15V136H168" class="axis" />
          <text x="4" y="19">y</text>
          <text x="162" y="152">x</text>
          <path v-for="h in [40, 80, 120]" :key="h" :d="'M22 ' + (136 - h) + 'h142'" class="grid" />
          <path :d="'M22 ' + (136 - 8 * k) + 'l140 ' + -49 * k" class="comparison" />
          <circle
            v-for="(v, j) in [11, 22, 16, 35, 30, 47, 43, 55]"
            :key="j"
            :cx="34 + 17 * j"
            :cy="136 - v * k"
            r="4"
            class="dot"
          />
          <text x="95" y="165" text-anchor="middle" class="annotation">
            {{ k === 1 ? '原数据' : '纵坐标 × 2' }}
          </text>
        </g>
      </svg>
      <p>纵向偏差也加倍，不能凭斜率大小比较相关强度。</p>
    </template>
  </figure>
</template>
<script setup lang="ts">
import './tmuaAlgebraDiagram.scss'
defineProps<{ topic?: string }>()
</script>
<style scoped>
.tmua-statistics > svg .dot {
  fill: var(--tm-curve);
}
.tmua-statistics tbody tr:last-child {
  color: var(--tm-accent);
  background: var(--tm-tint);
}
</style>
