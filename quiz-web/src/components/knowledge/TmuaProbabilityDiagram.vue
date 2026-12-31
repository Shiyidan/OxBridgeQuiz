<!-- TMUA 概率图示，突出同一试验在不同条件下的计数与权重。 -->
<template>
  <figure class="tmua-figure tmua-probability">
    <template v-if="topic === '217003'">
      <figcaption>
        <h5>交集的两个极限位置</h5>
        <p>蓝条表示 A，绿条表示 B，阴影标出共同覆盖的区间。</p>
      </figcaption>
      <svg
        viewBox="0 0 330 182"
        role="img"
        aria-label="概率分别为0.7和0.5的两个事件，交集最少0.2，最多0.5"
      >
        <g v-for="(left, i) in [0.5, 0]" :key="i" :transform="'translate(15 ' + i * 91 + ')'">
          <text x="0" y="17" class="annotation">{{ i ? '最大重叠 0.5' : '最小重叠 0.2' }}</text>
          <rect y="25" width="300" height="36" fill="#e1e9ef" />
          <rect y="25" width="210" height="15" fill="#87acd0" />
          <rect :x="left * 300" y="46" width="150" height="15" fill="#72b4ac" />
          <rect
            :x="left * 300"
            y="23"
            :width="i ? 150 : 60"
            height="40"
            fill="#25394a"
            opacity=".24"
          />
          <text v-for="x in [0, 0.5, 0.7, 1]" :key="x" :x="300 * x" text-anchor="middle" y="81">
            {{ x }}
          </text>
        </g>
      </svg>
    </template>
    <template v-else-if="topic === '217005'">
      <figcaption>
        <h5>选两名队员时只数上三角</h5>
        <p>行表示第一次选择，列表示第二次选择。</p>
      </figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">先 / 后</th>
            <th v-for="a in letters" :key="a" scope="col">{{ a }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(a, i) in letters" :key="a">
            <th scope="row">{{ a }}</th>
            <td v-for="(b, j) in letters" :key="b" :class="{ hit: i < j }">
              {{ i === j ? '—' : a + b }}
            </td>
          </tr>
        </tbody>
      </table>
      <p>对角线不能重复选人。上下两半共 12 个有序对，配成 6 组。</p>
    </template>
    <template v-else>
      <figcaption>
        <h5>{{ demo.title }}</h5>
      </figcaption>
      <table>
        <thead>
          <tr>
            <th v-for="label in demo.head" :key="label" scope="col">{{ label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in demo.rows" :key="i">
            <th scope="row">{{ row[0] }}</th>
            <td
              v-for="(cell, j) in row.slice(1)"
              :key="j"
              :class="{ hit: demo.highlight.includes(i + ',' + j) }"
            >
              {{ cell }}
            </td>
          </tr>
        </tbody>
      </table>
      <p>{{ demo.note }}</p>
    </template>
  </figure>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
const letters = ['A', 'B', 'C', 'D']
const tables: Record<
  string,
  { title: string; head: string[]; rows: string[][]; highlight: string[]; note: string }
> = {
  '217001': {
    title: '从 3 次成功、7 次失败出发',
    head: ['追加 4 次', '成功', '失败', '成功比例'],
    rows: [
      ['全成功', '7', '7', '1/2'],
      ['成功 3 次', '6', '8', '3/7'],
    ],
    highlight: ['0,2'],
    note: '若追加 4 次中有一次失败，还要再补两次成功才能追平。',
  },
  '217002': {
    title: '四张卡片，三种得分',
    head: ['得分', '张数', '概率', '期望贡献'],
    rows: [
      ['0', '1', '1/4', '0'],
      ['2', '2', '1/2', '1'],
      ['5', '1', '1/4', '1.25'],
    ],
    highlight: ['1,1', '2,2'],
    note: '2 分出现的机会最大，5 分对期望的贡献最大。',
  },
  '217004': {
    title: '点数 3 重复，点数 6 遗漏',
    head: ['点数', '1', '2', '3', '4', '5', '6'],
    rows: [
      ['A', '✓', '✓', '✓', '—', '—', '—'],
      ['B', '—', '—', '✓', '✓', '✓', '—'],
      ['计入次数', '1', '1', '2', '1', '1', '0'],
    ],
    highlight: ['2,2', '2,5'],
    note: '如果两事件互补，每个点数都应恰好计入一次。',
  },
  '217006': {
    title: '两枚硬币的四种等可能结果',
    head: ['第一枚 / 第二枚', '正', '反'],
    rows: [
      ['正', '正正', '正反'],
      ['反', '反正', '反反'],
    ],
    highlight: ['0,1', '1,0'],
    note: '恰有一个正面占两格，两个正面和零个正面各占一格。',
  },
  '217007': {
    title: '同一个分子，不同的条件',
    head: ['人数', '通过', '未通过', '合计'],
    rows: [
      ['参训', '30', '10', '40'],
      ['未参训', '15', '45', '60'],
      ['合计', '45', '55', '100'],
    ],
    highlight: ['0,0', '0,2', '2,0'],
    note: '按行读是 30 ÷ 40，按列读是 30 ÷ 45。',
  },
}
// 图形和字母矩阵单独展示，其余各节按对应事件读取频数表。
const demo = computed(() => tables[props.topic!]!)
</script>
<style scoped>
.tmua-probability .hit {
  font-weight: 600;
  color: var(--tm-accent);
  background: #e2f0ed;
}
.tmua-probability > svg {
  max-width: 330px;
}
</style>
