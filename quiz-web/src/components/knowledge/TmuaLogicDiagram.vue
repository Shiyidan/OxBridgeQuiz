<!-- TMUA 论证逻辑的课内判断，切换考点后由 KnowledgeVisual 重置。 -->
<template>
  <figure class="tmua-figure tmua-logic">
    <template v-if="topic === '231001'">
      <figcaption>
        <h5>哪一个是已知条件？</h5>
        <p>P 表示 6 的倍数，Q 表示 3 的倍数。</p>
      </figcaption>
      <div v-for="(sentence, i) in ['P if Q', 'P only if Q']" :key="sentence" class="sentence">
        <div class="controls" role="group" :aria-label="sentence + ' 的前提'">
          <strong>{{ sentence }}</strong>
          <AppButton
            v-for="letter in ['P', 'Q']"
            :key="letter"
            size="small"
            :aria-pressed="answers[i] === letter"
            :type="answers[i] === letter ? 'primary' : 'secondary'"
            @click="answers[i] = letter"
            >已知 {{ letter }}</AppButton
          >
        </div>
        <p aria-live="polite">
          <template v-if="answers[i]">
            <b :class="{ miss: answers[i] !== correct[i] }">{{
              answers[i] === correct[i] ? '正确' : '方向反了'
            }}</b>
            {{
              i === 0
                ? 'Q → P，9 满足 Q 却不满足 P，原句为假。'
                : 'P → Q，6 的倍数一定是 3 的倍数，原句为真。'
            }}</template
          >
          <template v-else>先判断从哪一边出发，再看推理是否成立。</template>
        </p>
      </div>
      <p class="note">选对前提和判断句子真假，是两个不同的问题。</p>
    </template>
    <template v-else-if="topic === '231002'">
      <figcaption><h5>哪一个数能推翻逆命题？</h5></figcaption>
      <div class="controls" role="group" aria-label="选择整数">
        <span>整数 n</span
        ><AppButton
          v-for="v in numbers"
          :key="v.n"
          size="small"
          :aria-pressed="selected === v.n"
          :type="selected === v.n ? 'primary' : 'secondary'"
          @click="selected = v.n"
          >{{ v.n }}</AppButton
        >
      </div>
      <svg
        viewBox="0 0 350 152"
        role="img"
        aria-label="整数中的示例，4 的倍数都在偶数集合内，2 和 6 在内圈外，9 不属于偶数"
      >
        <rect x="8" y="6" width="280" height="140" rx="34" fill="#e3eef9" stroke="#7a9dbf" />
        <rect x="76" y="46" width="186" height="84" rx="25" fill="#d7eee7" stroke="#53988c" />
        <text x="34" y="31" class="annotation">Q · 偶数</text>
        <text x="169" y="69" text-anchor="middle" class="annotation">P · 4 的倍数</text>
        <g v-for="v in numbers" :key="v.n" :transform="'translate(' + v.x + ' ' + v.y + ')'">
          <circle v-if="selected === v.n" r="15" class="chosen" />
          <text text-anchor="middle" y="5" :class="{ active: selected === v.n }">{{ v.n }}</text>
        </g>
      </svg>
      <div class="logic-result" aria-live="polite">
        <b>{{
          selected % 4 === 0
            ? '同时满足 P 和 Q'
            : selected % 2 === 0
              ? '只满足 Q，找到反例'
              : 'P 和 Q 都不满足'
        }}</b>
        <p>
          {{
            selected % 4 === 0
              ? '这个数符合两个方向，但单个例子无法证明所有偶数都是 4 的倍数。'
              : selected % 2 === 0
                ? selected + ' 是偶数，却不是 4 的倍数。Q 不能推出 P，所以 P 对 Q 充分但不必要。'
                : '9 不是偶数，不满足逆命题的前提 Q。试试外圈里、内圈外的数。'
          }}
        </p>
      </div>
    </template>
    <template v-else-if="topic === '231003'">
      <figcaption>
        <h5>同一个要求，谁先选？</h5>
        <p>目标是让 y 始终大于 x。</p>
      </figcaption>
      <div class="controls" role="group" aria-label="给定 x">
        <span>给定 x</span>
        <AppButton
          v-for="v in [2, 5, 8, 12]"
          :key="v"
          size="small"
          :type="x === v ? 'primary' : 'secondary'"
          :aria-pressed="x === v"
          @click="x = v"
          >{{ v }}</AppButton
        >
      </div>
      <div class="controls" role="group" aria-label="右侧固定值">
        <span>固定 y</span>
        <AppButton
          v-for="v in [5, 8, 12]"
          :key="v"
          size="small"
          :type="fixed === v ? 'primary' : 'secondary'"
          :aria-pressed="fixed === v"
          @click="fixed = v"
          >{{ v }}</AppButton
        >
      </div>
      <div class="comparison-pair" aria-live="polite">
        <div>
          <span>先给 x，再选 y</span><strong>y = x + 1</strong><b>{{ x + 1 }} &gt; {{ x }}　成立</b>
        </div>
        <div>
          <span>先定 y，再给 x</span><strong>y = {{ fixed }}</strong
          ><b :class="{ miss: fixed <= x }"
            >{{ fixed }} &gt; {{ x }}　{{ fixed > x ? '成立' : '不成立' }}</b
          >
        </div>
      </div>
      <p aria-live="polite">
        {{
          fixed > x
            ? '右侧这一次成立。把 x 调到 ' + fixed + '，检验这个 y 能否应对所有输入。'
            : '右侧失败。无论固定多大的 y，取 x = y 就能使严格不等式失效。'
        }}
      </p>
    </template>
    <template v-else>
      <figcaption>
        <h5>哪一句恰好否定了原命题？</h5>
        <p>对所有整数 x，若 x &gt; 2，则 x² &gt; 9。</p>
      </figcaption>
      <div class="controls choices" role="group" aria-label="选择否定命题">
        <AppButton
          v-for="(choice, i) in choices"
          :key="choice"
          size="small"
          :type="answer === i ? 'primary' : 'secondary'"
          :aria-pressed="answer === i"
          @click="answer = i"
          >{{ choice }}</AppButton
        >
      </div>
      <div class="logic-result" aria-live="polite">
        <b :class="{ miss: answer !== null && answer !== 1 }">{{
          answer === null
            ? '先找前提，再否定结论'
            : answer === 1
              ? '正确，等号也要保留'
              : answer === 0
                ? '范围太窄'
                : '没有保留前提'
        }}</b>
        <p>{{ answer === null ? '试着用 x = 3 检查每个选项。' : feedback[answer] }}</p>
      </div>
    </template>
  </figure>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import AppButton from '../AppButton.vue'
import './tmuaAlgebraDiagram.scss'
defineProps<{ topic?: string }>()
const correct = ['Q', 'P']
const answers = ref(['', ''])
const numbers = [
  { n: 2, x: 41, y: 65 },
  { n: 4, x: 116, y: 99 },
  { n: 6, x: 41, y: 111 },
  { n: 8, x: 169, y: 99 },
  { n: 9, x: 321, y: 77 },
  { n: 12, x: 222, y: 99 },
]
const selected = ref(4)
const x = ref(5)
const fixed = ref(5)
const answer = ref<number | null>(null)
const choices = ['A　存在 x > 2，使 x² < 9', 'B　存在 x > 2，使 x² ≤ 9', 'C　存在 x ≤ 2，使 x² ≤ 9']
const feedback = [
  '最小的可选整数是 3，平方恰好等于 9。A 漏掉了唯一的反例。',
  'x = 3 满足前提，且 9 并不大于 9。所有这样的反例都满足 x > 2 且 x² ≤ 9。',
  '例如 x = 1 满足 C，却不满足原命题的前提 x > 2，无法推翻它。',
]
</script>
<style scoped>
.tmua-logic b {
  color: var(--tm-accent);
}
.tmua-logic b.miss {
  color: #a24735;
}
.tmua-logic > svg {
  max-width: 350px;
}
.tmua-logic > svg .chosen {
  fill: #225f86;
  stroke: #fff;
  stroke-width: 2;
}
.tmua-logic > svg text.active {
  fill: white;
  font-weight: 700;
}
.sentence,
.logic-result {
  border-top: 1px solid var(--tm-rule);
  margin-top: 12px;
  padding-top: 4px;
}
.logic-result {
  padding-top: 10px;
}
.sentence strong {
  flex: 1;
  min-width: 90px;
}
.sentence b {
  margin-right: 6px;
}
.choices {
  display: grid;
  gap: 8px;
}
.tmua-logic .choices :deep(.app-button.el-button.app-button--small[aria-pressed]) {
  width: 100%;
  justify-content: flex-start;
  min-height: 36px;
}
</style>
