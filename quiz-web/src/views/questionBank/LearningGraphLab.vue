<!-- 学习平台首屏：拖动平移参数，同时观察抛物线的顶点和函数表达式。 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import KnowledgeText from '@/components/knowledge/KnowledgeText.vue'
import { t } from '@/locales'

const horizontal = ref(2)
const vertical = ref(1)

// 在括号中保留与水平移动相反的符号，零位移时省去对应项。
const formula = computed(() => {
  const a = horizontal.value
  const b = vertical.value
  const base = a ? '(x' + (a > 0 ? '-' : '+') + Math.abs(a) + ')' : 'x'
  return '$y=' + base + '^2' + (b > 0 ? '+' + b : b || '') + '$'
})

// 坐标系中每个网格代表一个单位，纵轴向上。
const offset = computed(
  () => 'translate(' + horizontal.value * 40 + ',' + -vertical.value * 28 + ')',
)

// 回到原函数，方便对比单独改变横向或纵向参数的效果。
function reset() {
  horizontal.value = 0
  vertical.value = 0
}
</script>

<template>
  <figure class="lab" :aria-label="t('函数图像平移')">
    <div class="board">
      <figcaption>
        <span class="origin"><i></i> y = x²</span>
        <span class="formula"><i></i><KnowledgeText :text="formula" /></span>
      </figcaption>
      <svg
        viewBox="0 0 520 306"
        role="img"
        :aria-label="t('平移后的顶点') + ' (' + horizontal + ', ' + vertical + ')'"
      >
        <defs>
          <pattern
            id="study-grid"
            width="40"
            height="28"
            x="20"
            y="24"
            patternUnits="userSpaceOnUse"
          >
            <path d="M40 0 H0 V28" fill="none" stroke="#bfdaff" stroke-opacity=".24" />
          </pattern>
          <linearGradient id="study-shade" x2="0" y2="1">
            <stop stop-color="#59f1f0" stop-opacity="0" />
            <stop offset="1" stop-color="#5bf1f7" stop-opacity=".2" />
          </linearGradient>
        </defs>
        <rect width="520" height="306" fill="url(#study-grid)" />
        <path d="M22 220H500l-7 -4m7 4-7 4M260 284V10l-4 7m4-7 4 7" class="axes" />
        <g fill="#c0d6ff" font-size="15">
          <text x="501" y="240">x</text>
          <text x="273" y="20">y</text>
          <text x="241" y="242">0</text>
          <text v-for="n in [-4, -2, 2, 4]" :key="n" :x="260 + n * 40" y="243" text-anchor="middle">
            {{ n }}
          </text>
          <text v-for="n in [2, 4, 6]" :key="n" x="240" :y="225 - n * 28">{{ n }}</text>
        </g>
        <path
          d="M100 -228 Q260 668 420 -228"
          stroke="#c3d8ff"
          stroke-dasharray="6 7"
          stroke-width="2.6"
          fill="none"
        />
        <path :d="'M260 220 h' + horizontal * 40 + ' v' + -vertical * 28" class="shift" />
        <g :transform="offset">
          <path
            d="M100 -228 Q260 668 420 -228"
            fill="url(#study-shade)"
            stroke="#7ff9f1"
            stroke-width="4"
            class="curve"
          />
          <circle cx="260" cy="220" r="15" fill="#d6ff83" fill-opacity=".18" />
          <circle cx="260" cy="220" r="6" fill="#d6ff83" stroke="#fff" stroke-width="2" />
        </g>
      </svg>
      <output class="vertex" aria-live="polite"
        >{{ t('顶点') }} ({{ horizontal }}, {{ vertical }})</output
      >
    </div>
    <div class="controls">
      <div class="control-head">
        <span>{{ t('拖动滑块，观察图像') }}</span>
        <AppButton size="mini" type="text" :icon="RefreshRight" @click="reset">{{
          t('回到原点')
        }}</AppButton>
      </div>
      <label>
        <span>{{ t('水平平移') }}</span>
        <input
          v-model.number="horizontal"
          type="range"
          min="-3"
          max="3"
          :style="{ '--progress': ((horizontal + 3) / 6) * 100 + '%' }"
          :aria-label="t('水平平移')"
        />
        <output>{{ horizontal > 0 ? '+' : '' }}{{ horizontal }}</output>
      </label>
      <label>
        <span>{{ t('竖直平移') }}</span>
        <input
          v-model.number="vertical"
          type="range"
          min="-2"
          max="3"
          :style="{ '--progress': ((vertical + 2) / 5) * 100 + '%' }"
          :aria-label="t('竖直平移')"
        />
        <output>{{ vertical > 0 ? '+' : '' }}{{ vertical }}</output>
      </label>
    </div>
  </figure>
</template>

<style scoped>
.lab {
  position: relative;
  width: 100%;
  max-width: 590px;
  margin: 0 0 0 auto;
  padding-bottom: 96px;
}
.board {
  position: relative;
  width: 91%;
  margin-left: auto;
  border: 1px solid #ffffff94;
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 80% 0, #295aba, transparent 76%),
    linear-gradient(140deg, #101c40, #152f68);
  box-shadow:
    0 36px 58px -22px #1b52b857,
    0 4px 12px #26388319;
  color: #fff;
  overflow: hidden;
}
figcaption,
.control-head,
figcaption span {
  display: flex;
  align-items: center;
}
figcaption {
  height: 66px;
  padding: 0 6%;
  gap: 8%;
  font-size: clamp(16px, 1.4vw, 21px);
  border-bottom: 1px solid #ffffff1f;
  white-space: nowrap;
}
figcaption span {
  gap: 10px;
}
.origin {
  color: #d1e2ff;
  font:
    italic 1.08em Georgia,
    serif;
}
figcaption i {
  width: 24px;
  border-top: 2px dashed;
}
.formula i {
  border: 2px solid #7ff9f1;
  border-radius: 2px;
}
.board > svg {
  display: block;
  width: 100%;
  margin-bottom: 30px;
}
.axes {
  stroke: #accafa;
  stroke-width: 1.2;
  fill: none;
}
.curve {
  filter: drop-shadow(0 0 6px #3cf8ff75);
}
.shift {
  stroke: #dcff90;
  stroke-width: 2;
  stroke-dasharray: 5 4;
  fill: none;
}
.vertex {
  position: absolute;
  bottom: 12px;
  right: 4%;
  color: #d9ff97;
  font-size: 13px;
  font-weight: 650;
}
.controls {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 68%;
  border-radius: 18px;
  padding: 14px 22px 12px;
  border: 1px solid #fff;
  background: linear-gradient(112deg, #fff, #f6fafff5);
  box-shadow: 0 16px 50px -12px #305eaa4a;
  backdrop-filter: blur(12px);
}
.control-head {
  justify-content: space-between;
  gap: 4px;
  font-size: 15px;
  font-weight: 650;
  margin-bottom: 4px;
}
.control-head .app-button.el-button {
  --app-button-color: var(--blue);
  padding: 0;
  min-height: 32px;
}
label {
  display: grid;
  grid-template-columns: 5em 1fr 2em;
  align-items: center;
  min-height: 36px;
  gap: 8px;
  font-size: 13px;
  color: var(--muted);
}
input {
  appearance: none;
  cursor: grab;
  width: 100%;
  min-width: 0;
  margin: 0;
  height: 36px;
  border-radius: 20px;
  background: linear-gradient(90deg, var(--blue) var(--progress), #dbe4f5 var(--progress)) center /
    100% 5px no-repeat;
}
input:active {
  cursor: grabbing;
}
input::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 3px solid white;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 1px 6px #2855e873;
}
input::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 3px solid white;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 1px 6px #2855e873;
}
label output {
  color: var(--blue);
  text-align: right;
  font-weight: 700;
  font-size: 15px;
}
@media (max-width: 1100px) {
  .lab {
    padding-bottom: 92px;
  }
  .controls {
    width: 72%;
    padding: 10px 14px;
  }
  .control-head {
    font-size: 13px;
  }
  figcaption {
    height: 54px;
  }
}
@media (max-width: 860px) {
  .lab {
    max-width: 460px;
    padding-bottom: 116px;
    margin-inline: auto;
  }
  .board {
    width: 96%;
    border-radius: 16px;
  }
  .controls {
    width: 87%;
    border-radius: 14px;
  }
  .vertex {
    bottom: 24px;
    font-size: 12px;
  }
  figcaption i {
    width: 16px;
  }
  figcaption {
    padding-inline: 5%;
    gap: 6%;
    font-size: 15px;
  }
  .control-head {
    flex-wrap: wrap;
  }
  label {
    min-height: 40px;
  }
}
</style>
