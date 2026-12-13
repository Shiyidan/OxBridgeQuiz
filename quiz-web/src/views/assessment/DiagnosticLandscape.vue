<!-- 诊断介绍的分层主视觉：同一函数题的作答时间、图像平移和复习顺序。 -->
<script setup lang="ts">
import { Aim, Clock, Right, TrendCharts } from '@element-plus/icons-vue'
import { t } from '@/locales'
import { esatSeconds } from './diagnosticSamples'

// 仅在精确指针的移动范围内产生轻微视差，阅读和键盘操作不受影响。
function shiftLayers(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const scene = event.currentTarget as HTMLElement
  const bounds = scene.getBoundingClientRect()
  scene.style.setProperty('--dx', ((event.clientX - bounds.left) / bounds.width - 0.5) * 22 + 'px')
  scene.style.setProperty('--dy', ((event.clientY - bounds.top) / bounds.height - 0.5) * 18 + 'px')
}
</script>

<template>
  <div
    class="scene"
    aria-hidden="true"
    @pointermove="shiftLayers"
    @pointerleave="($event.currentTarget as HTMLElement).removeAttribute('style')"
  >
    <div class="surface time-pane">
      <div class="bar-title">
        <i></i><i></i><i></i> <strong>AceMock</strong><span>/</span>ESAT
      </div>
      <div class="time-title"><Clock />{{ t('逐题用时') }}</div>
      <div class="times">
        <i
          v-for="(seconds, index) in esatSeconds"
          :key="index"
          :style="{ height: seconds / 1.45 + '%', animationDelay: index * 60 + 350 + 'ms' }"
        >
          <b v-if="index === 6">02:13</b>
        </i>
      </div>
    </div>
    <div class="surface graph-pane">
      <div class="graph-title"><TrendCharts />{{ t('函数与图像') }}<small>Q.07</small></div>
      <svg viewBox="0 0 300 168" fill="none">
        <defs>
          <pattern
            id="plot-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
            x="12"
            y="10"
          >
            <path d="M28 0H0V28" stroke="white" stroke-opacity=".26" />
          </pattern>
        </defs>
        <rect width="300" height="168" fill="url(#plot-grid)" />
        <path d="M12 122H292l-6-4m6 4-6 4M96 160V3l-4 6m4-6 4 6" stroke="white" opacity=".8" />
        <path
          d="M19 8Q96 236 173 8"
          stroke="#eaf8ff"
          stroke-opacity=".8"
          stroke-dasharray="5 5"
          stroke-width="2"
        />
        <path
          class="curve"
          pathLength="1"
          d="M75 8Q152 236 229 8"
          stroke="#fff"
          stroke-width="3.5"
        />
        <path d="M100 98H150l-7-5m7 5-7 5" stroke="#d3ff9d" stroke-width="2.5" />
        <circle cx="152" cy="122" r="5" fill="#d3ff9d" />
        <text x="159" y="151" fill="white" font-size="17" font-family="Georgia" font-style="italic">
          y = f (x − 2)
        </text>
      </svg>
    </div>
    <div class="surface path-pane">
      <div class="path-title"><Aim />{{ t('提升路径') }}</div>
      <div class="path-step"><span>01</span>{{ t('复盘图像平移') }}<Right /></div>
      <div class="path-step"><span>02</span>{{ t('限时巩固同类题') }}</div>
    </div>
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  width: 100%;
  aspect-ratio: 1.19;
  container-type: inline-size;
  --dx: 0px;
  --dy: 0px;
}
.surface {
  position: absolute;
  border-radius: 3.2cqw;
  box-shadow:
    0 4.5cqw 8cqw -3cqw #3252ae46,
    0 0.7cqw 1.6cqw #385aae14,
    inset 0 1px 1px #ffffffcc;
  border: 1px solid #ffffffbc;
  overflow: hidden;
  transition: transform 0.5s ease-out;
  animation: arrive 0.8s both cubic-bezier(0.18, 0.76, 0.18, 1);
}
.time-pane {
  width: 77%;
  height: 66%;
  left: 21%;
  top: 3%;
  color: white;
  background: linear-gradient(123deg, #172856f2, #233769f5 55%, #4168b8f5);
  transform: translate(calc(0px - var(--dx)), calc(0px - var(--dy)));
}
.bar-title,
.time-title,
.graph-title,
.path-title,
.path-step {
  display: flex;
  align-items: center;
  gap: 1.4cqw;
  font-size: 3cqw;
  font-weight: 600;
}
.bar-title {
  font-size: 2.2cqw;
  font-weight: 500;
  color: #d0dcfe;
  height: 8.5cqw;
  background: #1018344d;
  padding: 0 3.4cqw;
  gap: 1cqw;
}
.bar-title i {
  width: 1.4cqw;
  height: 1.4cqw;
  border-radius: 50%;
  background: #a8b9ee;
}
.bar-title i:nth-child(2) {
  opacity: 0.65;
}
.bar-title i:nth-child(3) {
  opacity: 0.38;
}
.bar-title strong {
  margin-left: 3cqw;
  font-weight: 650;
  color: white;
}
.bar-title span {
  opacity: 0.5;
  margin: 0 1cqw;
}
.time-title {
  padding: 3.8cqw 4.6cqw;
  font-size: 2.5cqw;
}
.surface div > svg {
  width: 1.25em;
  flex: none;
}
.times {
  display: flex;
  justify-content: space-between;
  align-items: end;
  position: absolute;
  bottom: 13cqw;
  right: 4cqw;
  width: 55%;
  height: 24cqw;
  background: linear-gradient(#ffffff20 1px, transparent 1px) 0 0/100% 25%;
  border-bottom: 1px solid #ffffff52;
}
.times i {
  width: 5.3%;
  position: relative;
  background: linear-gradient(#acd6fc, #628bea);
  border-radius: 0.6cqw 0.6cqw 0 0;
  transform-origin: bottom;
  animation: grow 0.7s both;
}
.times b {
  position: absolute;
  bottom: calc(100% + 1.1cqw);
  left: 50%;
  transform: translateX(-50%);
  font-size: 2.3cqw;
  color: #cdff99;
  font-style: normal;
}
.times i:nth-child(7),
.times i:nth-child(10) {
  background: linear-gradient(#d6ffac, #6cd6ac);
}
.graph-pane {
  left: 0;
  top: 30%;
  width: 57%;
  padding: 3.6cqw 3.9cqw 3cqw;
  color: white;
  background: linear-gradient(145deg, #3659fdf5 2%, #4a7ef6de 57%, #72b5ffe6);
  backdrop-filter: blur(12px);
  transform: translate(var(--dx), var(--dy));
  animation-delay: 0.15s;
}
.graph-title small {
  font-size: 2.3cqw;
  margin-left: auto;
  opacity: 0.82;
}
.graph-pane > svg {
  display: block;
  margin-top: 2.8cqw;
  width: 100%;
}
.curve {
  stroke-dasharray: 1;
  animation: trace 1.2s 0.6s both;
}
.path-pane {
  bottom: 1%;
  right: 2%;
  width: 49%;
  color: #152458;
  padding: 3.5cqw 4cqw;
  background: linear-gradient(150deg, #fffffff5, #f7fbffde);
  backdrop-filter: blur(14px);
  transform: translate(calc(var(--dx) * 1.65), calc(var(--dy) * 1.65));
  animation-delay: 0.34s;
}
.path-title {
  margin-bottom: 2.6cqw;
}
.path-title svg {
  color: #3458ef;
}
.path-step {
  gap: 1.4cqw;
  padding: 1.7cqw 1.9cqw;
  border-radius: 1cqw;
  font-size: 2.38cqw;
  background: #e7efff;
  color: #2249d8;
  line-height: 1.35;
}
.path-step + .path-step {
  margin-top: 1cqw;
  background: transparent;
  color: #4d5d7d;
}
.path-step span {
  font: 500 2.3cqw var(--font-mono);
  opacity: 0.85;
}
.path-step svg {
  margin-left: auto;
}
@keyframes arrive {
  from {
    opacity: 0;
    translate: 0 5cqw;
  }
}
@keyframes grow {
  from {
    transform: scaleY(0);
  }
}
@keyframes trace {
  from {
    stroke-dashoffset: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .surface,
  .times i,
  .curve {
    animation: none;
    transform: none;
    transition: none;
  }
}
</style>
