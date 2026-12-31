<!-- TMUA 证明章节开场活动，展示条件分支、数列反例、步骤依赖与抽屉原理。 -->
<template>
  <figure v-if="topic === '232002'" class="tmua-figure">
    <figcaption><h5>附加条件能否确定 v？</h5></figcaption>
    <div class="controls">
      <AppButton
        v-for="(item, i) in branches"
        :key="item[0]"
        size="small"
        :aria-pressed="branch === i"
        :type="branch === i ? 'primary' : 'secondary'"
        @click="branch = i"
        >{{ item[0] }}</AppButton
      >
    </div>
    <div class="tiles">
      <span>{{ branch === 0 ? '排除' : '允许' }} u = 1</span
      ><span>{{ branch === 0 ? '必有' : '允许' }} v = −2</span>
    </div>
    <p class="result" aria-live="polite">{{ branches[branch]?.[1] }}</p>
  </figure>
  <figure v-else-if="topic === '232003'" class="tmua-figure">
    <figcaption>
      <h5>两条规则的前四项</h5>
      <p>第二条给 n² 加上 c(n − 1)(n − 2)(n − 3)。</p>
    </figcaption>
    <div class="controls">
      <span>系数 c</span
      ><AppButton
        v-for="v in [-1, 0, 1, 2]"
        :key="v"
        size="small"
        :aria-pressed="factor === v"
        :type="factor === v ? 'primary' : 'secondary'"
        @click="factor = v"
        >{{ v }}</AppButton
      >
    </div>
    <div class="series">
      <span>原规则</span><span>1</span><span>4</span><span>9</span><b>16</b><span>新规则</span
      ><span>1</span><span>4</span><span>9</span><b>{{ 16 + 6 * factor }}</b>
    </div>
    <p class="result" aria-live="polite">
      前三项的附加项都含零因子。{{
        factor === 0
          ? '当 c = 0，两条规则完全相同。'
          : '第 4 项相差 ' + 6 * Math.abs(factor) + '，前三项不能唯一确定规则。'
      }}
    </p>
  </figure>
  <figure v-else-if="topic === '232004'" class="tmua-figure ordering">
    <figcaption>
      <h5>从已知条件排到结论</h5>
      <p>r、s 均为整数。点击一行加入证明，再点已选行可从该行重排。</p>
    </figcaption>
    <div class="controls">
      <AppButton
        v-for="(line, i) in lines"
        :key="line"
        size="small"
        :aria-pressed="order.includes(i)"
        :type="order.includes(i) ? 'primary' : 'secondary'"
        @click="place(i)"
        >{{ 'ABCD'[i] }}　{{ line }}</AppButton
      >
    </div>
    <p class="result" aria-live="polite">
      <strong>{{ order.map((i) => 'ABCD'[i]).join(' → ') || '尚未选择' }}</strong
      ><br />{{ feedback }}
    </p>
  </figure>
  <figure v-else-if="topic === '232005'" class="tmua-figure">
    <figcaption>
      <h5>已选 {{ chosen.length }} 个数</h5>
      <p>每列两数之和都是 9。</p>
    </figcaption>
    <div class="controls pairs">
      <AppButton
        v-for="v in [1, 2, 3, 4, 8, 7, 6, 5]"
        :key="v"
        size="small"
        :aria-pressed="chosen.includes(v)"
        :type="chosen.includes(v) ? 'primary' : 'secondary'"
        :class="{ paired: pairs.includes(Math.min(v, 9 - v)) }"
        @click="toggle(v)"
        >{{ v }}</AppButton
      >
    </div>
    <p class="result" aria-live="polite">
      {{
        pairs.length
          ? pairs.map((v) => v + ' + ' + (9 - v) + ' = 9').join('，')
          : chosen.length === 4
            ? '每列各占一个，再加任意一个数都会配对。'
            : '尚未配对。每列最多选一个，就能避开和为 9。'
      }}
    </p>
  </figure>
  <TmuaProofPracticeDiagram v-else :topic="topic" opening />
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import TmuaProofPracticeDiagram from './TmuaProofPracticeDiagram.vue'
import './tmuaAlgebraDiagram.scss'
defineProps<{ topic: string }>()
const branch = ref(1)
const branches = [
  ['u > 1', '第一个因子非零，只能由第二个因子使乘积为零。'],
  ['u ≥ 1', '取 u = 1，v = 0 就满足条件。因此不能断定 v = −2。'],
  ['u = 1', '乘积已经为零，v 可以是任意实数，包括 −2。'],
] as const
const factor = ref(1)
const lines = ['a + b = 2(r + s) + 1', 'b = 2s + 1', 'r + s 为整数，故和为奇数', 'a = 2r']
const order = ref<number[]>([])
const feedback = ref('先找不依赖其他行的式子。')
// 两个定义可互换，代入与结论须等依赖的行全部成立。
function place(i: number) {
  const at = order.value.indexOf(i)
  if (at >= 0) {
    order.value.splice(at)
    feedback.value = '从这里重新选择下一步。'
    return
  }
  if (i === 0 && order.value.length < 2) {
    feedback.value =
      '还缺少 ' +
      [1, 3]
        .filter((k) => !order.value.includes(k))
        .map((k) => lines[k])
        .join(' 和 ') +
      '，暂时无法代入。'
    return
  }
  if (i === 2 && !order.value.includes(0)) {
    feedback.value = '先把和写成两倍整数加一的形式。'
    return
  }
  order.value.push(i)
  feedback.value = [
    '',
    '另一个已知条件可以独立使用。',
    '两个代数式都已得到，现在可以相加。',
    '已经得到奇数的形式，还需说明括号里是整数。',
    '证明完成。B、D 可以交换，A 依赖两者，C 依赖 A。',
  ][order.value.length]!
}
const chosen = ref<number[]>([])
// 保证每个数字只能选一次，允许取消后比较其他选法。
function toggle(v: number) {
  chosen.value = chosen.value.includes(v)
    ? chosen.value.filter((x) => x !== v)
    : [...chosen.value, v]
}
// 每对只统计较小的数，避免把同一对展示两次。
const pairs = computed(() =>
  [1, 2, 3, 4].filter((v) => chosen.value.includes(v) && chosen.value.includes(9 - v)),
)
</script>
<style scoped>
.tiles,
.series,
.controls.pairs,
.ordering .controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  text-align: center;
}
.tiles,
.series {
  margin-top: 14px;
  border-top: 1px solid #d4dee8;
  padding-top: 12px;
}
.series {
  grid-template-columns: 5em repeat(4, 1fr);
}
.series b {
  color: #00796c;
}
.controls.pairs {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.controls.pairs :deep(.app-button),
.ordering .controls :deep(.app-button) {
  width: 100%;
}
.controls.pairs :deep(.paired.el-button[aria-pressed='true']) {
  background: #d6f3ec;
  color: #00675e;
  border-color: #5cb3a2;
}
.ordering .controls {
  grid-template-columns: minmax(0, 1fr);
}
.ordering .controls :deep(.app-button.el-button.app-button--small[aria-pressed]) {
  justify-content: flex-start;
  white-space: normal;
  height: auto;
  min-height: 32px;
  text-align: left;
  line-height: 1.5;
}
</style>
