<!-- TMUA 数列与级数讲义：用对应项、倒序配对、部分和轨迹及因子选择解释四个考点。 -->
<template>
  <figure class="tmua-figure sequence-diagram">
    <template v-if="topic === '222001'">
      <figcaption>
        <h5>每项加 3，递推变成翻倍</h5>
        <p><LatexText text="$u_1=1,\quad u_{n+1}=2u_n+3$" /></p>
      </figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">n</th>
            <th v-for="n in 5" :key="n" scope="col">{{ n }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><LatexText text="$u_n$" /></th>
            <td v-for="v in shifted" :key="v">{{ v - 3 }}</td>
          </tr>
          <tr class="shift">
            <th scope="row">加 3</th>
            <td v-for="v in shifted" :key="v">↓</td>
          </tr>
          <tr class="doubled">
            <th scope="row"><LatexText text="$u_n+3$" /></th>
            <td v-for="v in shifted" :key="v">{{ v }}</td>
          </tr>
        </tbody>
      </table>
      <p><LatexText text="$u_{n+1}+3=2u_n+6=2(u_n+3)$" /></p>
      <p class="note">从第 1 项到第 5 项只翻倍 4 次。还原原数列时，记得从 64 中减去 3。</p>
    </template>

    <template v-else-if="topic === '222002'">
      <figcaption><h5>倒序相加，每一列都一样高</h5></figcaption>
      <div class="controls" role="group" aria-label="选择相加的项数">
        <AppButton
          v-for="n in [4, 5, 6]"
          :key="n"
          size="small"
          :type="count === n ? 'primary' : 'secondary'"
          :aria-pressed="count === n"
          @click="count = n"
          >前 {{ n }} 项</AppButton
        >
      </div>
      <div class="pairs" aria-live="polite">
        <div v-for="n in count" :key="n" class="pair">
          <span class="reverse" :style="{ flexGrow: pairSum - term(n) }">{{
            pairSum - term(n)
          }}</span>
          <span class="forward" :style="{ flexGrow: term(n) }">{{ term(n) }}</span>
        </div>
      </div>
      <p>下方为正序，上方为倒序。每列合计 {{ pairSum }}，共 {{ count }} 列，两份和要除以 2。</p>
      <LatexText
        :text="
          '$S_' +
          count +
          '=\\dfrac{' +
          count +
          '\\times ' +
          pairSum +
          '}{2}=' +
          (count * pairSum) / 2 +
          '$'
        "
      />
    </template>

    <template v-else-if="topic === '222003'">
      <figcaption><h5>公比变号，部分和怎样靠近极限？</h5></figcaption>
      <div class="sum-key">
        <span class="positive">●　r = 1/2</span>
        <span class="negative">◆　r = −1/2</span>
      </div>
      <div class="sum-plot">
        <svg
          class="sums"
          viewBox="0 0 336 174"
          role="img"
          aria-label="首项均为 8。正公比的部分和从下方递增到 16，负公比的部分和在 16/3 的两侧交替逼近。"
        >
          <path d="M30 9V145H303" stroke="#677c89" fill="none" />
          <text x="14" y="16">Sₙ</text>
          <text x="317" y="149">n</text>
          <text x="14" y="149">0</text>
          <text x="14" y="89">8</text>
          <path d="M30 85H292" stroke="var(--tm-rule)" />
          <text v-for="n in 6" :key="n" :x="xPos(n)" y="163">{{ n }}</text>
          <g
            v-for="curve in curves"
            :key="curve.ratio"
            :class="curve.ratio > 0 ? 'positive' : 'negative'"
          >
            <line
              x1="30"
              x2="291"
              :y1="yPos(curve.limit)"
              :y2="yPos(curve.limit)"
              stroke="currentColor"
              stroke-dasharray="4 4"
            />
            <text x="312" :y="yPos(curve.limit) + 4" fill="currentColor">
              {{ curve.limitLabel }}
            </text>
            <polyline :points="curve.points" fill="none" stroke="currentColor" stroke-width="1.6" />
            <g
              v-for="(sum, i) in curve.sums"
              :key="i"
              :transform="'translate(' + xPos(i + 1) + ' ' + yPos(sum) + ')'"
              fill="currentColor"
            >
              <circle v-if="curve.ratio > 0" r="3.4" />
              <path v-else d="M0 -4L4 0L0 4L-4 0Z" />
            </g>
          </g>
          <circle :cx="xPos(1)" :cy="yPos(8)" r="5.5" fill="none" stroke="var(--tm-curve)" />
        </svg>
      </div>
      <p class="note">
        两列都从 8 开始。蓝线依次经过 12、14，绿线依次经过
        4、6。虚线表示各自的极限，点到虚线的距离每一步都减半。
      </p>
    </template>

    <template v-else-if="topic === '222004'">
      <figcaption>
        <h5>从 5 个因子中选出 −x</h5>
        <p><LatexText text="$(2-x)^5$　点击每个因子，切换所取的项。" /></p>
      </figcaption>
      <div role="group" aria-label="五个因子中各选一项" class="controls factors">
        <AppButton
          v-for="(chosen, i) in factors"
          :key="i"
          size="small"
          :type="chosen ? 'primary' : 'secondary'"
          :aria-pressed="chosen"
          :aria-label="'第' + (i + 1) + '个因子取负 x'"
          @click="factors[i] = !chosen"
        >
          {{ chosen ? '−x' : '2' }}
        </AppButton>
      </div>
      <div aria-live="polite">
        <p>
          上面是其中一种选法。选 {{ power }} 个位置取 −x，共有 {{ combinations[power] }} 种选法。
        </p>
        <table aria-label="二项式系数与所取负 x 个数的对应关系">
          <tbody>
            <tr>
              <th scope="row">k</th>
              <td v-for="(_, k) in combinations" :key="k" :class="{ current: power === k }">
                {{ k }}
              </td>
            </tr>
            <tr>
              <th scope="row"><LatexText text="$\binom{5}{k}$" /></th>
              <td v-for="(ways, k) in combinations" :key="k" :class="{ current: power === k }">
                {{ ways }}
              </td>
            </tr>
          </tbody>
        </table>
        <p><LatexText :text="coefficientFormula" /></p>
        <p class="note">
          这是第 {{ power + 1 }} 项的系数。{{
            power % 2 ? '奇数个负号，结果为负。' : '负号个数为偶数，结果为正。'
          }}
        </p>
      </div>
    </template>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import './tmuaAlgebraDiagram.scss'
import AppButton from '../AppButton.vue'
import LatexText from '../LatexText.vue'

defineProps<{ topic?: string }>()
const shifted = [4, 8, 16, 32, 64]
const count = ref(6)
// 以首项 3、公差 4 生成正序列，倒序列由配对和补足。
function term(n: number) {
  return 3 + (n - 1) * 4
}
// 改变项数时，配对的末项也会改变。
const pairSum = computed(() => term(1) + term(count.value))
// 两列部分和共用刻度，保证纵向距离可直接比较。
function xPos(n: number) {
  return 47 + (n - 1) * 47
}
// 将部分和及其极限映射到相同的纵轴。
function yPos(value: number) {
  return 145 - value * 7.5
}
const curves = [0.5, -0.5].map((ratio) => {
  const limit = 8 / (1 - ratio)
  const sums = Array.from({ length: 6 }, (_, i) => limit * (1 - ratio ** (i + 1)))
  return {
    ratio,
    limit,
    limitLabel: ratio > 0 ? '16' : '16/3',
    sums,
    points: sums.map((s, i) => [xPos(i + 1), yPos(s)].join(',')).join(' '),
  }
})
const factors = ref([true, true, false, false, false])
const combinations = [1, 5, 10, 10, 5, 1]
// 每次选择负 x 都让幂次增加一，具体位置只改变选法。
const power = computed(() => factors.value.filter(Boolean).length)
// 区分选法数与含常数因子、符号的实际系数。
const coefficientFormula = computed(() => {
  const k = power.value
  const coefficient = combinations[k]! * 2 ** (5 - k) * (-1) ** k
  return '$\\binom{5}{' + k + '}2^{' + (5 - k) + '}(-1)^{' + k + '}=' + coefficient + '$'
})
</script>

<style scoped>
.sequence-diagram table {
  table-layout: fixed;
}
.sequence-diagram th[scope='row'] {
  width: 22%;
}
.sequence-diagram th,
.sequence-diagram td {
  padding: 6px 2px;
}
.doubled,
.sequence-diagram .current {
  background: #e1efef;
  color: var(--tm-accent);
  font-weight: 600;
}
.shift {
  color: var(--tm-accent);
  font-size: 12px;
}
.factors :deep(.app-button) {
  flex: 1;
}
.pairs {
  display: flex;
  gap: 5px;
  margin-top: 12px;
  padding-block: 10px;
  border-block: 1px solid var(--tm-rule);
}
.pair {
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 156px;
  font-size: 13px;
}
.pair span {
  display: grid;
  place-items: center;
  flex-basis: 0;
  line-height: 1.2;
}

.forward {
  background: #dbe7f1;
  color: var(--tm-curve);
}
.reverse {
  background: #d7ebe7;
  color: var(--tm-accent);
}
.sum-key {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 8px;
  font-size: 13px;
}
.positive {
  color: var(--tm-curve);
}
.negative {
  color: var(--tm-accent);
}
.sums {
  display: block;
  width: 100%;
  max-width: 380px;
  margin: 8px auto 0;
  font:
    15px 'Times New Roman',
    serif;
  text-anchor: middle;
  fill: var(--tm-muted);
}
</style>
