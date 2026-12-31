<!-- TMUA 数学证明和证明错误识别的逐项推理反馈。 -->
<template>
  <figure class="tmua-figure proof-practice">
    <figcaption>
      <h5>{{ task.title }}</h5>
      <p>{{ task.prompt }}</p>
    </figcaption>
    <div class="controls" role="group" :aria-label="task.title">
      <AppButton
        v-for="([label], i) in task.options"
        :key="label"
        size="small"
        :aria-pressed="choice === i"
        :type="choice === i ? 'primary' : 'secondary'"
        @click="choice = i"
        >{{ label }}</AppButton
      >
    </div>
    <p class="result" aria-live="polite">
      {{ choice === null ? '选择一项，检查推理依据。' : task.options[choice]?.[1] }}
    </p>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic: string; opening?: boolean }>()
const choice = ref<number | null>(null)
const tasks: Record<string, { title: string; prompt: string; options: [string, string][] }> = {
  '232001-start': {
    title: '哪条路线能覆盖所有整数？',
    prompt: '待证 n(n + 1) 为偶数。',
    options: [
      ['检验 −1、0、1', '三次都成立，但没有说明 n = 2 以及其余整数为什么成立。'],
      ['只设 n = 2k', '这说明了偶数情形。若 n 是奇数，含因子 2 的是 n + 1。'],
      [
        '按 n 的奇偶分两类',
        '正确。n = 2k 时取第一个因子，n = 2k + 1 时第二个因子为 2(k + 1)。k 可为任意整数。',
      ],
    ],
  },
  '233001-start': {
    title: '选择第一处错误',
    prompt: '已知 a = b ≠ 0。',
    options: [
      ['Ⅰ　a² = ab', '两边同乘 a，等式成立。'],
      ['Ⅱ　a² − b² = ab − b²', '两边减去同一个数，仍然成立。'],
      ['Ⅲ　(a + b)(a − b) = b(a − b)', '平方差和提取公因式都正确，此时等式是 0 = 0。'],
      ['Ⅳ　a + b = b', '找到了。a − b 等于零，不能约去。保留因子时只能得到 0 = 0。'],
      ['Ⅴ　2 = 1', '由上行代入 a = b 再除以非零的 b，这两步本身合法。回看第 Ⅳ 行。'],
    ],
  },
  '233002-start': {
    title: '哪一步首次误收了一个解？',
    prompt: '原方程 √(x + 2) = x。',
    options: [
      ['Ⅰ　x + 2 = x²', '所有真解都满足这一行。只要先当作必要条件，平方就合理。'],
      ['Ⅱ　(x − 2)(x + 1) = 0', '移项、分解都保持了平方后方程的解集。'],
      ['Ⅲ　候选值为 2 和 −1', '候选值包含了所有可能的解，还可以继续筛选。'],
      ['Ⅳ　原方程有两个解', '正确。−1 使原式变成 1 = −1，只有 2 能通过检验。'],
    ],
  },
  '232001': {
    title: '选出逆否命题',
    prompt: '若整数 n 的平方是偶数，则 n 是偶数。',
    options: [
      ['n 偶 ⇒ n² 偶', '这是逆命题。即使它也为真，单独证明它仍不能完成目标。'],
      ['n 奇 ⇒ n² 奇', '正确。否定结论作为起点，再推出原前提不成立。'],
      ['n² 奇 ⇒ n 奇', '只否定了两端，没有交换前后。这与逆命题等价。'],
    ],
  },
  '232002': {
    title: '哪一个函数值更大？',
    prompt: '设 x < y 且 x + y = 3，f(t) = (t − 2)²。',
    options: [
      ['f(x) 更大', '正确。f(y) − f(x) = −(y − x) < 0。'],
      ['相等', '相等要求 x + y = 4，即两点关于 2 对称。'],
      ['f(y) 更大', '试取 x = 1，y = 2。此时 f(x) = 1，而 f(y) = 0。'],
    ],
  },
  '232003': {
    title: '哪一个最早推翻猜想？',
    prompt: '检查 n² + n + 11，n 为非负整数。',
    options: [
      ['n = 0', '得到 11。它虽是 11 的倍数，本身仍是素数。'],
      ['n = 10', '正确。121 = 11²。此前依次是 11、13、17、23、31、41、53、67、83、101，均为素数。'],
      ['n = 11', '143 = 11 × 13，确实是反例。再检查 n + 1 等于 11 时的结果。'],
    ],
  },
  '232004': {
    title: '除法之前需要哪条依据？',
    prompt: '由 (x − 3)(x + 3) < 0 推出 x − 3 < 0。',
    options: [
      ['x + 3 ≠ 0', '可以除，但除数若为负数，不等号要反向。'],
      ['x ≠ 0', '这没有确定除数的符号，且 x = 0 也符合原条件。'],
      ['x + 3 > 0', '正确。若 x ≤ −3，则 x² ≥ 9，与已知条件冲突。'],
    ],
  },
  '232005': {
    title: '至少取几个整数？',
    prompt: '要保证其中三个除以 3 得到相同的余数。',
    options: [
      ['4 个', '0、1、2、3 只有两个数同余，仍然不够。'],
      ['6 个', '0 至 5 中每类恰有两个数，还能避开目标。'],
      ['7 个', '正确。三类各放两个最多容纳六个。第七个必使某类达到三个。'],
    ],
  },
  '233001': {
    title: '哪条理由能证明 8 是 4 的倍数？',
    prompt: '判断依据能否单独支持结论。',
    options: [
      ['8 是偶数', '6 同样是偶数，却不是 4 的倍数。这个条件太弱。'],
      ['8 = 4 × 2', '正确。乘数 2 是整数，直接符合整除的定义。'],
      ['4 和 8 都是合数', '换成合数 9，前提仍成立，结论却不成立。'],
    ],
  },
  '233002': {
    title: '哪个值能揭示遗漏？',
    prompt: '有人从 x(x − 2) > 0 直接推出 x > 2。',
    options: [
      ['x = −1', '正确。乘积为 3，结论却为假。除以负数必须反向。'],
      ['x = 0', '乘积为 0，不符合严格大于零的前提。'],
      ['x = 3', '前提和结论都成立，无法推翻这个推断。'],
    ],
  },
}
// 同一考点的开场判断与正文练习分别取题。
const task = computed(() => tasks[props.topic + (props.opening ? '-start' : '')]!)
</script>
<style scoped>
.proof-practice .controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}
.proof-practice .controls :deep(.app-button.el-button.app-button--small[aria-pressed]) {
  justify-content: flex-start;
  width: 100%;
  white-space: normal;
  height: auto;
  min-height: 32px;
  text-align: left;
  padding: 6px 10px;
  line-height: 1.5;
}
</style>
