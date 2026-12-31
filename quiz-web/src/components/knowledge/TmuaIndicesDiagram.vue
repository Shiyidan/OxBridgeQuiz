<!-- TMUA 有理指数对照表，横向比较底数，纵向比较开方、乘方与倒数。 -->
<template>
  <figure class="tmua-indices tmua-figure" aria-labelledby="tmua-indices-title">
    <figcaption>
      <h5 id="tmua-indices-title">同一个指数，两种底数</h5>
      <p>先按分母开方，再按分子乘方。负号表示取倒数。</p>
    </figcaption>
    <table>
      <thead>
        <tr>
          <th scope="col">指数</th>
          <th scope="col">底数 4</th>
          <th scope="col">底数 8</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in examples" :key="row.power">
          <th scope="row"><LatexText :text="row.power" /></th>
          <td><LatexText :text="row.four" /></td>
          <td><LatexText :text="row.eight" /></td>
        </tr>
      </tbody>
    </table>
    <p class="note">这里的底数均为正数。底数为负时，需另查分数指数在实数范围内是否有定义。</p>
  </figure>
</template>

<script setup lang="ts">
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'

defineProps<{ topic?: string }>()

const examples = [
  { power: '$\\dfrac12$', four: '$\\sqrt4=2$', eight: '$\\sqrt8=2\\sqrt2$' },
  {
    power: '$-\\dfrac12$',
    four: '$\\dfrac{1}{\\sqrt4}=\\dfrac12$',
    eight: '$\\dfrac{1}{\\sqrt8}=\\dfrac{\\sqrt2}{4}$',
  },
  { power: '$\\dfrac32$', four: '$(\\sqrt4)^3=8$', eight: '$(\\sqrt8)^3=16\\sqrt2$' },
  { power: '$\\dfrac13$', four: '$\\sqrt[3]{4}$', eight: '$\\sqrt[3]{8}=2$' },
]
</script>

<style scoped>
.tmua-indices td,
.tmua-indices th[scope='row'] {
  padding-block: 7px;
}
</style>
