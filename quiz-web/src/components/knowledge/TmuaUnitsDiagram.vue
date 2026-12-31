<!-- TMUA 单位图解，用时间条和等价账单对照分母变化。 -->
<template>
  <figure v-if="topic === '211001'" class="tmua-figure tmua-units">
    <figcaption>
      <h5>两段行程各用了多久？</h5>
      <p>每格代表 1 小时，格内数字为这一小时走过的千米数。</p>
    </figcaption>
    <div class="comparison-pair">
      <div>
        <span>等时间</span>
        <div class="hours"><b>30</b><b class="fast">60</b></div>
        <span>90 km ÷ 2 h</span>
        <strong>45 km/h</strong>
      </div>
      <div>
        <span>等路程</span>
        <div class="hours"><b>30</b><b>30</b><b class="fast">60</b></div>
        <span>120 km ÷ 3 h</span>
        <strong>40 km/h</strong>
      </div>
    </div>
    <p>慢速段占总用时的比例从一半增加到三分之二，平均速率更接近 30 km/h。</p>
  </figure>
  <figure v-else class="tmua-figure tmua-units">
    <figcaption>
      <h5>同一段电缆，两种计价单位</h5>
      <p>从按厘米计价改为按米计价</p>
    </figcaption>
    <table>
      <thead>
        <tr>
          <th scope="col">按厘米</th>
          <th scope="col">数值变化</th>
          <th scope="col">按米</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>250 cm</td>
          <td>÷ 100</td>
          <td>2.5 m</td>
        </tr>
        <tr>
          <td>0.04 元/cm</td>
          <td>× 100</td>
          <td>4 元/m</td>
        </tr>
        <tr>
          <td>10 元</td>
          <td>总价不变</td>
          <td>10 元</td>
        </tr>
      </tbody>
    </table>
    <p>每米包含 100 厘米，因此每米单价是每厘米单价的 100 倍。</p>
  </figure>
</template>

<script setup lang="ts">
import './tmuaAlgebraDiagram.scss'
defineProps<{ topic?: string }>()
</script>

<style scoped>
.hours {
  display: flex;
  justify-content: center;
  gap: 2px;
  margin: 6px 0;
}
.hours b {
  flex: 0 1 34px;
  background: var(--tm-curve);
  color: white;
  padding: 5px 0;
}
.hours .fast {
  background: var(--tm-accent);
}
.tmua-units td:nth-child(2),
.tmua-units strong {
  color: var(--tm-accent);
  font-weight: 600;
}
</style>
