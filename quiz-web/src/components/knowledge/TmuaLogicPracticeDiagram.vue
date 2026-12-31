<!-- 论证逻辑进阶练习，随正文展示推理方向、参数边界与量词否定。 -->
<template>
  <figure class="tmua-figure logic-practice">
    <template v-if="topic === '231001'">
      <figcaption>
        <h5>已知 C 成立，哪项一定成立？</h5>
        <p>A、B、C 分别表示能被 12、6、3 整除。</p>
      </figcaption>
      <div class="chain">
        <strong>A　→　B　→　C</strong>
        <strong>非 A　←　非 B　←　非 C</strong>
      </div>
      <div class="controls" role="group" aria-label="从 C 能推出什么">
        <AppButton
          v-for="(label, j) in conclusions"
          :key="label"
          size="small"
          :aria-pressed="choice === j"
          :type="choice === j ? 'primary' : 'secondary'"
          @click="choice = j"
          >{{ label }}</AppButton
        >
      </div>
      <p class="result" aria-live="polite">
        {{ choice === null ? '先用 3、6、12 试一试。三个数都满足 C。' : reasons[choice] }}
      </p>
    </template>
    <template v-else-if="topic === '231002'">
      <figcaption>
        <h5>蓝色范围是否完全落入绿色范围？</h5>
        <p>P 要求 x &gt; a，Q 要求 x² &gt; 4。空心端点不计入。</p>
      </figcaption>
      <div class="controls" role="group" aria-label="调整门槛 a">
        <span>门槛 a</span>
        <AppButton
          v-for="v in [-3, 0, 1, 2, 3]"
          :key="v"
          size="small"
          :aria-pressed="a === v"
          :type="a === v ? 'primary' : 'secondary'"
          @click="a = v"
          >{{ v }}</AppButton
        >
      </div>
      <svg
        viewBox="0 0 360 132"
        role="img"
        :aria-label="'P 从 ' + a + ' 向右，Q 在负二左侧及二右侧'"
      >
        <rect x="117" width="144" y="16" height="91" fill="#faebdc" />
        <g v-for="n in [-4, -3, -2, -1, 0, 1, 2, 3, 4]" :key="n">
          <path :d="'M' + (189 + n * 36) + ' 16v90'" class="grid" />
          <text :x="189 + n * 36" y="123" text-anchor="middle">{{ n }}</text>
        </g>
        <text x="6" y="43">P</text>
        <text x="6" y="89">Q</text>
        <path d="M30 38H349M30 84H349" class="axis" />
        <path :d="'M' + (189 + 36 * a) + ' 38H348l-8 -5m8 5l-8 5'" class="p-set" />
        <path class="q-set" d="M117 84H30l8 -5m-8 5l8 5M261 84H348l-8 -5m8 5l-8 5" />
        <circle :cx="189 + 36 * a" cy="38" r="5" class="p-set" />
        <circle v-for="v in [117, 261]" :key="v" :cx="v" cy="84" r="5" class="q-set" />
        <path v-if="a < 2" d="M261 39V78" class="guide" />
        <circle v-if="a < 2" cx="261" cy="38" r="6" class="point" />
      </svg>
      <p aria-live="polite">
        {{
          a < 2
            ? '不充分。橙点 2 在 P 内，却落在 Q 排除的区间内。'
            : a === 2
              ? '充分。P 与 Q 的右侧分支重合，两者都不包含端点 2。'
              : '充分。P 比 Q 的右侧分支更窄，所有满足 P 的数都满足 Q。'
        }}
      </p>
    </template>
    <template v-else-if="topic === '231003'">
      <figcaption>
        <h5>最低点决定哪些说法成立</h5>
        <p>f(x) = x² − 2ax + 1</p>
      </figcaption>
      <div class="controls" role="group" aria-label="二次函数参数 a">
        <span>参数 a</span>
        <AppButton
          v-for="v in [-1.5, -1, 0, 1, 1.5]"
          :key="v"
          size="small"
          :type="a === v ? 'primary' : 'secondary'"
          :aria-pressed="a === v"
          @click="a = v"
          >{{ v }}</AppButton
        >
      </div>
      <svg viewBox="0 0 340 148" role="img" :aria-label="'顶点坐标 ' + a + '，' + minimum">
        <path class="axis" d="M16 88H326M320 84L326 88L320 92M170 136V8M166 14L170 8L174 14" />
        <text x="328" y="101">x</text>
        <text x="180" y="15">y</text>
        <path class="curve" :d="parabola" />
        <path
          v-if="minimum !== 0"
          class="guide"
          :d="'M' + (170 + 45 * a) + ' 88v' + -30 * minimum"
        />
        <circle :cx="170 + 45 * a" :cy="88 - 30 * minimum" r="5" class="point" />
        <text :x="a > 0 ? 22 : 220" y="141" class="annotation">最小值 {{ minimum }}</text>
      </svg>
      <div class="verdicts" aria-live="polite">
        <div v-for="([label, ok], j) in verdicts" :key="j">
          <span>{{ label }}</span
          ><b>{{ ok ? '成立' : '不成立' }}</b>
        </div>
      </div>
    </template>
    <template v-else>
      <figcaption>
        <h5>逐层写出否定</h5>
        <p>对每个 x，存在 y，使每个 z 都满足 x + y &gt; z。</p>
      </figcaption>
      <div
        v-for="(pair, i) in pairs"
        :key="i"
        class="controls"
        role="group"
        :aria-label="'第' + (i + 1) + '层'"
      >
        <span>0{{ i + 1 }}</span>
        <AppButton
          v-for="(label, j) in pair"
          :key="label"
          size="small"
          :aria-pressed="parts[i] === j"
          :type="parts[i] === j ? 'primary' : 'secondary'"
          @click="parts[i] = j"
          >{{ label }}</AppButton
        >
      </div>
      <div class="result" aria-live="polite">
        <strong>{{ assembled }}</strong>
        <p>{{ hint }}</p>
      </div>
    </template>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '../AppButton.vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
const choice = ref<number | null>(null)
const conclusions = ['A 成立', 'B 成立', 'A、B 都无法确定']
const reasons = [
  '取 6，它是 3 的倍数，却不是 12 的倍数。箭头不能直接反向。',
  '取 3，它满足 C 却不满足 B。从 C 不能倒推出 B。',
  '正确。取 3 时两者都假，取 12 时两者都真。仅凭 C 无法断定 A 或 B 的真假。',
]
const a = ref(props.topic === '231002' ? 1 : -1)
// 配方后读取最低点；判定只依赖高度和严格不等号。
const minimum = computed(() => 1 - a.value * a.value)
// 以顶点为中心画二次贝塞尔曲线，端点固定在绘图区上沿。
const parabola = computed(() => {
  const x = 170 + 45 * a.value,
    y = 88 - 30 * minimum.value
  const dx = 45 * Math.sqrt((y - 10) / 30)
  return 'M' + (x - dx) + ' 10 Q' + x + ' ' + (2 * y - 10) + ' ' + (x + dx) + ' 10'
})
// 零点存在允许相切，出现负值则必须穿轴。
const verdicts = computed(
  () =>
    [
      ['存在 x 使 f(x) < 0', minimum.value < 0],
      ['所有 x 都有 f(x) > 0', minimum.value > 0],
      ['所有 x 都有 f(x) ≥ 0', minimum.value >= 0],
      ['存在 x 使 f(x) = 0', minimum.value <= 0],
    ] as const,
)
const pairs = [
  ['对每个 x', '存在 x'],
  ['对每个 y', '存在 y'],
  ['对每个 z', '存在 z'],
  ['x + y < z', 'x + y ≤ z'],
]
const parts = ref([-1, -1, -1, -1])
const solution = [1, 0, 1, 1]
const messages = [
  '原句声称所有 x 都行。推翻它只需找到一个出问题的 x。',
  '只有排除每个 y，才能说明找不到合适的 y。',
  '一个使不等式失败的 z 就够了，它可以随 y 改变。',
  '相等也会让严格大于失败，不能漏掉等号。',
]
// 保留尚未选择的空位，便于核对变量的先后次序。
const assembled = computed(() => pairs.map((p, i) => p[parts.value[i]!] ?? '___').join('，'))
// 从最外层开始反馈，避免直接公布尚未尝试的答案。
const hint = computed(() => {
  const i = solution.findIndex((v, j) => parts.value[j] !== v)
  if (i < 0) return '正确。先固定一个 x，对方每选一个 y，你都能找到使结论失败的 z。'
  return parts.value[i] === -1 ? '请选择第 ' + (i + 1) + ' 层的表达。' : messages[i]
})
</script>
<style scoped>
.logic-practice .chain {
  display: grid;
  gap: 8px;
  text-align: center;
  padding: 16px 0;
  color: var(--tm-curve);
}
.logic-practice .chain strong + strong {
  color: var(--tm-accent);
}
.logic-practice > svg .p-set,
.logic-practice > svg .q-set {
  stroke: var(--tm-curve);
  stroke-width: 2.5;
}
.logic-practice > svg .q-set {
  stroke: var(--tm-accent);
}
.logic-practice > svg circle.p-set,
.logic-practice > svg circle.q-set {
  fill: white;
}
.verdicts > div {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid var(--tm-rule);
  padding: 3px 0;
  gap: 6px;
}
.verdicts b {
  color: var(--tm-curve);
}
.logic-practice .controls > span {
  min-width: 32px;
}
</style>
