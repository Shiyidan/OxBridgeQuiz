<!-- TMUA 函数示例，同一输入并排比较两种复合顺序，再反向还原输入。 -->
<template>
  <figure class="tmua-functions tmua-figure" aria-labelledby="tmua-functions-title">
    <figcaption>
      <h5 id="tmua-functions-title">同一个输入，交换运算顺序</h5>
      <p><LatexText text="$f(x)=x^2$，$g(x)=x+1$" /></p>
    </figcaption>
    <div class="controls" role="group" aria-label="选择输入值">
      <span>输入 x</span>
      <AppButton
        v-for="item in [0, 1, 2]"
        :key="item"
        size="small"
        :type="input === item ? 'primary' : 'secondary'"
        :aria-pressed="input === item"
        @click="input = item"
        >{{ item }}</AppButton
      >
    </div>
    <div aria-live="polite">
      <div class="comparison-pair">
        <div>
          <span>先 g，后 f</span>
          <LatexText :text="addFirst" />
          <LatexText :text="'$f(g(' + input + '))=' + (input + 1) ** 2 + '$'" />
        </div>
        <div>
          <span>先 f，后 g</span>
          <LatexText :text="squareFirst" />
          <LatexText :text="'$g(f(' + input + '))=' + (input ** 2 + 1) + '$'" />
        </div>
      </div>
      <p>
        {{
          input === 0
            ? '这次结果相等。换一个输入，就能看到两个复合函数的差别。'
            : '两边的结果不同，复合顺序会影响输出。'
        }}
      </p>
      <div class="inverse">
        <span><LatexText text="限定 $x\ge 0$，用 $f^{-1}$ 还原输入" /></span>
        <LatexText :text="roundTrip" />
      </div>
    </div>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'
import './tmuaAlgebraDiagram.scss'

defineProps<{ topic?: string }>()
const input = ref(1)
// 先平方再加一，与交换顺序后的计算同时显示。
const squareFirst = computed(
  () =>
    '$' +
    input.value +
    '\\xrightarrow{f}' +
    input.value ** 2 +
    '\\xrightarrow{g}' +
    (input.value ** 2 + 1) +
    '$',
)
// 第二条路径展示先加一、后平方，便于比较复合顺序。
const addFirst = computed(
  () =>
    '$' +
    input.value +
    '\\xrightarrow{g}' +
    (input.value + 1) +
    '\\xrightarrow{f}' +
    (input.value + 1) ** 2 +
    '$',
)
// 平方函数限制在非负半轴后，输出可通过主平方根还原为原输入。
const roundTrip = computed(
  () =>
    '$' +
    input.value +
    '\\xrightarrow{f}' +
    input.value ** 2 +
    '\\xrightarrow{f^{-1}}' +
    input.value +
    '$',
)
</script>

<style scoped>
.inverse {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--tm-rule);
}
.inverse > span:first-child {
  font-size: 13px;
  color: var(--tm-muted);
}
</style>
