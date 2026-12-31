<!-- TMUA 比与比例章节的对照表，随考纲小节切换对应数据。 -->
<template>
  <figure class="tmua-figure tmua-ratio">
    <figcaption>
      <h5>{{ demo.caption }}</h5>
    </figcaption>
    <table :aria-label="demo.caption">
      <thead>
        <tr>
          <th v-for="head in demo.headers" :key="head" scope="col">{{ head }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in demo.rows" :key="i">
          <th scope="row">{{ row[0] }}</th>
          <td v-for="(value, j) in row.slice(1)" :key="j">
            {{ value }}
            <span v-if="j === 1 && demo.bars" class="track" aria-hidden="true">
              <span :style="{ width: demo.bars[i] + '%' }"></span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </figure>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
// 比较绝对值时以最大值为满格，占比则以整体为满格。
const demos: Record<
  string,
  { caption: string; headers: string[]; rows: string[][]; bars?: number[] }
> = {
  '213001': {
    caption: '同一条路的不同画法',
    bars: [100, 50, 100 / 3],
    headers: ['比例尺', '图上 1 cm 代表', '图上路长'],
    rows: [
      ['1∶10 000', '100 m', '6 cm'],
      ['1∶20 000', '200 m', '3 cm'],
      ['1∶30 000', '300 m', '2 cm'],
    ],
  },
  '213002': {
    caption: '同一组数量的三种比较',
    headers: ['比较对象', '参照量', '结果'],
    rows: [
      ['甲相对乙', '9', '2/3'],
      ['乙相对甲', '6', '3/2'],
      ['甲占总数', '15', '2/5'],
    ],
  },
  '213003': {
    caption: '两组内部比值都不变',
    headers: ['A∶B', 'C∶D', '合并比'],
    rows: [
      ['2∶3', '1∶2', '3∶5'],
      ['2∶3', '2∶4', '4∶7'],
      ['2∶3', '3∶6', '5∶9'],
    ],
  },
  '213004': {
    caption: '从已知条件还原每份',
    headers: ['已知为 30', '对应份数', '两个量'],
    rows: [
      ['总量', '5', '12 和 18'],
      ['差额', '1', '60 和 90'],
      ['较小量', '2', '30 和 45'],
    ],
  },
  '213005': {
    caption: '均匀取出再补水',
    bars: [30, 30, 22.5],
    headers: ['阶段', '纯果汁量', '体积占比'],
    rows: [
      ['原来', '6 L', '30%'],
      ['取出后', '4.5 L', '30%'],
      ['补水后', '4.5 L', '22.5%'],
    ],
  },
  '213006': {
    caption: '倍率只取决于指数',
    headers: ['指数 n', '输入 ×2', '输入 ×4'],
    rows: [
      ['−1', '× 1/2', '× 1/4'],
      ['1', '× 2', '× 4'],
      ['2', '× 4', '× 16'],
    ],
  },
  '213007': {
    caption: '初始数量为 12 和 18',
    bars: [40, 25, 40],
    headers: ['变化', '甲∶乙', '甲占总量'],
    rows: [
      ['原来', '12∶18', '2/5'],
      ['甲减半', '6∶18', '1/4'],
      ['都减半', '6∶9', '2/5'],
    ],
  },
  '213008': {
    caption: '相同差额，不同基准',
    headers: ['变化', '倍率', '变化率'],
    rows: [
      ['80 → 100', '1.25', '+25%'],
      ['100 → 80', '0.8', '−20%'],
      ['80 → 80', '1', '0%'],
    ],
  },
  '213009': {
    caption: '两条递减关系的乘积',
    headers: ['x', 'x × (12/x)', 'x × (12 − x)'],
    rows: [
      ['2', '12', '20'],
      ['3', '12', '27'],
      ['4', '12', '32'],
    ],
  },
  '213010': {
    caption: '原长方体尺寸为 2 × 3 × 4',
    bars: [25, 50, 100],
    headers: ['新尺寸', '体积', '体积倍率'],
    rows: [
      ['4 × 3 × 4', '48', '2'],
      ['4 × 6 × 4', '96', '4'],
      ['4 × 6 × 8', '192', '8'],
    ],
  },
  '213011': {
    caption: '从初值到不动点的距离',
    bars: [100, 80, 64, 51.2],
    headers: ['轮次 n', '数值', '与 30 的差'],
    rows: [
      ['0', '20', '10'],
      ['1', '22', '8'],
      ['2', '23.6', '6.4'],
      ['3', '24.88', '5.12'],
    ],
  },
}
// 每节表头与对照值共同取自当前考纲节点。
const demo = computed(() => demos[props.topic!]!)
</script>
<style scoped>
.track,
.track > span {
  display: block;
  height: 6px;
  border-radius: 2px;
  background: var(--tm-accent);
}
.track {
  margin: 4px 6px 0;
  background: var(--tm-rule);
}
td:last-child {
  color: var(--tm-accent);
  font-weight: 600;
}
td,
th {
  overflow-wrap: anywhere;
}
</style>
