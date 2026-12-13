<!-- 访客错题本首屏：在同一坐标系里对照图像平移的错选和订正。 -->
<script setup lang="ts">
import { ref } from 'vue'
import { Check, Close, StarFilled } from '@element-plus/icons-vue'
import LatexText from '@/components/LatexText.vue'
import { t } from '@/locales'

const corrected = ref(true)
</script>

<template>
  <figure class="cover" :class="{ corrected }" :aria-label="t('对照函数图像的平移方向')">
    <div class="book">
      <div class="paper">
        <div class="binding" aria-hidden="true"><i v-for="n in 10" :key="n" /></div>
        <span class="ribbon" aria-hidden="true"><StarFilled /></span>
        <div class="caption">TMUA <span>/</span> {{ t('函数图像平移') }}</div>
        <div class="formula"><LatexText text="$y=f(x-3)+2$" /></div>
        <svg
          class="plot"
          viewBox="0 0 480 216"
          role="img"
          :aria-label="corrected ? t('向右移 3，再向上移 2') : t('向左移 3，再向上移 2')"
        >
          <g fill="none" stroke="#8198bd" stroke-width="1.5">
            <path d="M14 168H463l-8 -5m8 5-8 5M240 200V6l-5 8m5-8 5 8" />
            <path d="M120 168V88H360V168" stroke-dasharray="4 5" />
            <path
              d="M160 8Q240 328 320 8"
              stroke="#94a7c9"
              stroke-width="2.6"
              stroke-dasharray="6 6"
            />
          </g>
          <g fill="#63799f" font-size="16" text-anchor="middle">
            <text x="462" y="191" font-style="italic">x</text>
            <text x="255" y="17" font-style="italic">y</text>
            <text x="225" y="189">0</text>
            <text x="225" y="82">2</text>
            <text x="120" y="189">−3</text>
            <text x="360" y="189">3</text>
          </g>
          <circle cx="240" cy="168" r="4" fill="#59769e" />
          <g class="wrong" stroke="#ee5b58">
            <path d="M64 9.6Q120 166.4 176 9.6" class="parabola" />
            <circle cx="120" cy="88" r="5" />
            <path d="M80 104l18 18m-1-19-18 21" class="mark" />
          </g>
          <g class="right" stroke="#2458ec">
            <path d="M304 9.6Q360 166.4 416 9.6" class="parabola" />
            <circle cx="360" cy="88" r="5" />
            <path d="M380 111l9 10q12-21 26-30" stroke="#0ba487" class="mark" />
          </g>
          <g class="shift" fill="none" stroke="currentColor" stroke-width="2.6">
            <path d="M249 161L349 95" stroke-dasharray="6 5" />
            <path d="M335 95L350 94L344 108" stroke-linejoin="round" />
          </g>
        </svg>
      </div>
    </div>
    <div class="comparison" role="group" :aria-label="t('切换答案对照')">
      <button type="button" :aria-pressed="!corrected" @click="corrected = false">
        <span class="result"><Close /></span>
        <span
          ><small>{{ t('上次作答') }} · A</small>{{ t('向左移 3，再向上移 2') }}</span
        >
      </button>
      <button type="button" :aria-pressed="corrected" @click="corrected = true">
        <span class="result"><Check /></span>
        <span
          ><small>{{ t('正确答案') }} · B</small>{{ t('向右移 3，再向上移 2') }}</span
        >
      </button>
    </div>
  </figure>
</template>

<style scoped>
.cover {
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  width: min(80%, 470px);
  aspect-ratio: 1.17;
  margin: 0 auto;
}
.book,
.paper {
  position: absolute;
  border-radius: 2.1cqw 4cqw 4cqw 2.1cqw;
}
.book {
  inset: 4% 2% 6% 8%;
  transform: rotate(5deg);
  background: linear-gradient(125deg, #113dbf, #517dff 70%, #2c52e7);
  box-shadow:
    0 6px #1439af,
    0 38px 54px -15px #2048b95e;
}
.paper {
  inset: -1% 2.3% 4% -1%;
  transform: rotate(-8deg);
  background:
    linear-gradient(#4168b611 1px, transparent 1px) center / 3.6cqw 3.6cqw,
    linear-gradient(90deg, #4168b611 1px, transparent 1px) center / 3.6cqw 3.6cqw,
    linear-gradient(110deg, #eaf2ff, #fff 12%, #fff 70%, #f5f9ff);
  box-shadow:
    0 2px #c4d6fe,
    0 6px #fff,
    0 8px #aec6fa,
    0 11px #edf4ff,
    0 13px 18px #10277644;
  padding: 6% 4% 0 10%;
}
.binding {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: absolute;
  inset: 7% auto 7% -3%;
}
.binding i {
  position: relative;
  width: 7cqw;
  height: 1.55cqw;
  background: linear-gradient(#435e95, #c4d8fa 30%, #f2f7ff 38%, #839ac1 55%, #223963 95%);
  border-radius: 1cqw;
  box-shadow: 0 0.42cqw 0.45cqw #10285b44;
}
.binding i::after {
  content: '';
  position: absolute;
  z-index: -1;
  right: -0.6cqw;
  top: -0.55cqw;
  width: 2.6cqw;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #10254d;
  box-shadow: 0 1px 0 1px white;
}
.ribbon {
  position: absolute;
  top: -1px;
  right: 9%;
  width: 8.6cqw;
  height: 13.5cqw;
  color: white;
  padding: 2.8cqw 1.8cqw 0;
  background: linear-gradient(90deg, #274ade, #477bf9);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
}
.caption {
  color: #526e9b;
  font-size: 2.65cqw;
  font-weight: 600;
  letter-spacing: 0.03em;
}
.caption span {
  color: #a8bad8;
  margin-inline: 0.8cqw;
}
.formula {
  margin-block: 1.6cqw 2.8cqw;
  color: #142c58;
  font-size: 4.35cqw;
}
.plot {
  display: block;
  width: 100%;
  overflow: visible;
}
.parabola,
.mark {
  fill: none;
  stroke-linecap: round;
  stroke-width: 4.5;
}
.mark {
  stroke-width: 4;
}
.wrong {
  fill: #ee5b58;
}
.right {
  fill: #2458ec;
}
.shift {
  transform-origin: center;
  color: #ee5b58;
  transform: scaleX(-1);
}
.corrected .shift {
  color: #2458ec;
  transform: none;
}
.corrected .wrong .parabola,
.cover:not(.corrected) .right .parabola {
  opacity: 0.4;
  stroke-dasharray: 6 6;
  stroke-width: 3;
}
.comparison {
  position: absolute;
  inset: auto 8% 2% 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2cqw;
  background: linear-gradient(120deg, #102454, #192f69);
  padding: 1.5cqw;
  border: 1px solid #ffffff45;
  border-radius: 3cqw;
  box-shadow: 0 22px 44px -16px #0a286888;
}
button {
  display: flex;
  align-items: center;
  gap: 2cqw;
  border: 1px solid transparent;
  background: transparent;
  color: white;
  border-radius: var(--radius-md);
  padding: 2.4cqw 1.7cqw;
  font: inherit;
  font-size: max(13px, 2.76cqw);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  line-height: 1.45;
}
button[aria-pressed='true'] {
  background: #ffffff14;
  border-color: #ffffff56;
}
button:hover {
  background: #ffffff1f;
}
button:focus-visible {
  outline: 2px solid white;
}
.result {
  flex: none;
  display: grid;
  place-items: center;
  width: 5.6cqw;
  height: 5.6cqw;
  border-radius: 50%;
  color: #ff9e99;
  background: #f957692d;
}
.result svg {
  width: 60%;
  stroke: currentColor;
  stroke-width: 100;
}
button:last-child .result {
  color: #61f4cf;
  background: #2bdaa52d;
}
small {
  display: block;
  font-size: max(11px, 2.3cqw);
  font-weight: 500;
  color: #c0cfee;
  margin-bottom: 0.65cqw;
}
@media (prefers-reduced-motion: no-preference) {
  button,
  .parabola {
    transition:
      opacity 0.25s,
      background 0.25s,
      border-color 0.25s;
  }
}
@media (max-width: 860px) {
  .cover {
    width: min(92%, 370px);
  }
  .comparison {
    right: 1%;
    left: 1%;
  }
  button {
    font-size: max(11px, 3.26cqw);
    min-height: 53px;
  }
  small {
    font-size: max(10px, 2.93cqw);
  }
}
@media (max-width: 374px) {
  .comparison {
    inset-inline: -3%;
  }
  button {
    gap: 1cqw;
    padding-inline: 1cqw;
  }
}
</style>
