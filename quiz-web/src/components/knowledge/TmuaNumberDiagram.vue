<!-- TMUA 数章节的对照表，随考纲小节切换对应数据。 -->
<template>
  <figure class="tmua-figure tmua-number">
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
          <td v-for="(value, j) in row.slice(1)" :key="j">{{ value }}</td>
        </tr>
      </tbody>
    </table>
    <div v-if="topic === '212013'" class="rounding">
      <p>舍入到一位小数，结果为 3.0</p>
      <div class="range" aria-hidden="true"></div>
      <div class="marks"><span>2.95</span><span>3.0</span><span>3.05</span></div>
    </div>
  </figure>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
const demos: Record<string, { caption: string; headers: string[]; rows: string[][] }> = {
  '212001': {
    caption: '倒数的顺序',
    headers: ['原数', '倒数', '结果'],
    rows: [
      ['-4 < -2', '−0.25 > −0.5', '反转'],
      ['−2 < 4', '−0.5 < 0.25', '保持'],
      ['2 < 4', '0.5 > 0.25', '反转'],
    ],
  },
  '212002': {
    caption: '位权变化',
    headers: ['原数', '交换后', '原数减新数'],
    rows: [
      ['73', '37', '36'],
      ['62', '26', '36'],
      ['26', '62', '−36'],
    ],
  },
  '212003': {
    caption: '质因数指数',
    headers: ['对象', '2 的指数', '3 的指数', '5 的指数'],
    rows: [
      ['72', '3', '2', '0'],
      ['120', '3', '1', '1'],
      ['取小', '3', '1', '0'],
      ['取大', '3', '2', '1'],
    ],
  },
  '212004': {
    caption: '正向与逆向',
    headers: ['起点', '第一步', '第二步'],
    rows: [
      ['7', '减 3 得 4', '乘 2 得 8'],
      ['8', '除 2 得 4', '加 3 得 7'],
    ],
  },
  '212005': {
    caption: '两位偶数的完整列表',
    headers: ['末位', '可用十位', '所得数'],
    rows: [
      ['0', '1、2、3', '10、20、30'],
      ['2', '1、3', '12、32'],
    ],
  },
  '212006': {
    caption: '平方与立方的还原',
    headers: ['输入', '平方再开方', '立方再开立方'],
    rows: [
      ['−3', '3', '−3'],
      ['0', '0', '0'],
      ['3', '3', '3'],
    ],
  },
  '212007': {
    caption: '运算结构',
    headers: ['算式', '化简', '结果'],
    rows: [
      ['2³ × 2²', '2⁵', '32'],
      ['2³ ÷ 2²', '2¹', '2'],
      ['(2³)²', '2⁶', '64'],
    ],
  },
  '212008': {
    caption: '同一个数的三种写法',
    headers: ['系数', '十的幂', '规范性'],
    rows: [
      ['0.47', '10⁻²', '偏小'],
      ['4.7', '10⁻³', '符合'],
      ['47', '10⁻⁴', '偏大'],
    ],
  },
  '212009': {
    caption: '先约分再判断',
    headers: ['原分数', '最简分母', '小数'],
    rows: [
      ['3/12', '4', '0.25'],
      ['7/20', '20', '0.35'],
      ['5/12', '12', '0.4166…'],
    ],
  },
  '212010': {
    caption: '每次都保留四分之三',
    headers: ['阶段', '价格', '占原价'],
    rows: [
      ['开始', '80', '1'],
      ['第一次后', '60', '3/4'],
      ['第二次后', '45', '9/16'],
    ],
  },
  '212011': {
    caption: '设 a = 3 + √5，b = 3 − √5',
    headers: ['运算', '结果', '类型'],
    rows: [
      ['a + b', '6', '有理数'],
      ['a − b', '2√5', '无理数'],
      ['ab', '4', '有理数'],
    ],
  },
  '212012': {
    caption: '同一区间的运算结果',
    headers: ['表达式', '下界', '上界', '可取的界'],
    rows: [
      ['a + b', '6', '9', '下界'],
      ['a − b', '−4', '−1', '无'],
      ['ab', '8', '18', '下界'],
      ['a/b', '1/3', '3/4', '无'],
    ],
  },
  '212013': {
    caption: '末位决定误差范围',
    headers: ['记录值', '间隔', '原数范围'],
    rows: [
      ['3', '1', '[2.5, 3.5)'],
      ['3.0', '0.1', '[2.95, 3.05)'],
      ['3.00', '0.01', '[2.995, 3.005)'],
    ],
  },
  '212014': {
    caption: '同样约为 100',
    headers: ['原式', '精确值', '与 100 比较'],
    rows: [
      ['19.8 × 5.1', '100.98', '大于'],
      ['19.8 × 5', '99', '小于'],
      ['20 × 5', '100', '等于'],
    ],
  },
}
// 每节表头与对照值共同取自当前考纲节点。
const demo = computed(() => demos[props.topic!]!)
</script>
<style scoped>
.rounding {
  padding-top: 6px;
  text-align: center;
}
.range {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 2px;
  margin: 14px 18px 6px;
  background: var(--tm-accent);
}
.range::before,
.range::after {
  content: '';
  width: 10px;
  height: 10px;
  border: 2px solid var(--tm-accent);
  border-radius: 50%;
  background: var(--tm-accent);
}
.range::after {
  background: white;
}
.marks {
  display: flex;
  justify-content: space-between;
}
.marks span {
  width: 46px;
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
