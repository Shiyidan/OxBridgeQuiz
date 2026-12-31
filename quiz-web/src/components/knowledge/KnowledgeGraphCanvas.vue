<!-- 知识图谱画布：章节总览与知识点关系共用，选中节点另有可键盘访问的文字列表。 -->
<template>
  <div
    class="graph-canvas-shell"
    :class="{
      'has-compact-core': compactCoreCodes,
      'is-dense': compactCoreCodes && !progressive && nodes.length > 10,
    }"
  >
    <div
      ref="host"
      class="graph-canvas"
      role="img"
      :aria-label="description"
      :tabindex="embedded ? undefined : 0"
      @keydown="panWithKeys"
    />
    <footer v-if="!embedded" class="graph-toolbar">
      <slot />
      <div class="graph-zoom-controls" role="group" :aria-label="t('图谱缩放')">
        <AppButton
          type="text"
          size="small"
          :icon="Minus"
          icon-only
          :disabled="cameraZoom <= 0.65"
          :aria-label="t('缩小图谱')"
          @click="zoomBy(1 / 1.25)"
        />
        <span>{{ Math.round(cameraZoom * 100) }}%</span>
        <AppButton
          type="text"
          size="small"
          :icon="Plus"
          icon-only
          :disabled="cameraZoom >= 4"
          :aria-label="t('放大图谱')"
          @click="zoomBy(1.25)"
        />
        <AppButton
          type="text"
          size="small"
          :icon="RefreshRight"
          icon-only
          :aria-label="t('重置图谱视图')"
          :title="t('重置图谱视图')"
          @click="resetView"
        />
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { t } from '@/locales'
import { onActivated, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { graphic, init, use, type EChartsCoreOption, type EChartsType } from 'echarts/core'
import { GraphChart } from 'echarts/charts'
import { TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { Minus, Plus, RefreshRight } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import type { KnowledgeRelationType } from '@/content/knowledgeGraph/types'
import { layoutKnowledgeGraph } from '@/content/knowledgeGraph/layout'
import { selectGraphViewport } from '@/content/knowledgeGraph/visibility'
import { graphDetailLevelForZoom, type GraphDetailLevel } from '@/content/knowledgeGraph/overview'

use([GraphChart, TooltipComponent, CanvasRenderer])
export interface GraphVisualNode {
  id: string
  name: string
  alternateName: string
  tooltip: string
  detailLevel?: GraphDetailLevel
  lit?: boolean
  selected?: boolean
}
export interface GraphVisualEdge {
  id: string
  source: string
  target: string
  type?: KnowledgeRelationType
  detailLevel?: GraphDetailLevel
}
export interface GraphDisplayStats {
  level: GraphDetailLevel
  nodes: number
  edges: number
}
const props = defineProps<{
  nodes: GraphVisualNode[]
  edges: GraphVisualEdge[]
  overview: boolean
  progressive: boolean
  compactCoreCodes?: string[]
  embedded?: boolean
  description: string
}>()
const emit = defineEmits<{ select: [code: string]; display: [stats: GraphDisplayStats] }>()
const host = ref<HTMLDivElement>()
const cameraZoom = ref(1)
let chart: EChartsType | undefined
let observer: ResizeObserver | undefined
let frame: number | undefined
let visibilityFrame: number | undefined
let visibilitySignature = ''
let scopeKey = ''
let detailLevel: GraphDetailLevel = 0
let compactCore: Set<string> | undefined
let positions = new Map<string, { x: number; y: number }>()
let labelMetrics = new Map<string, { width: number; height: number }>()
let layoutWidth = 1000
let layoutHeight = 650
let layoutBounds = { x: 0, y: 0, width: 1000, height: 650 }
let visibleNodeIds = new Set<string>()
const edgeColors = { prerequisite: '#9aaddb', application: '#9cc9c5', connection: '#c4c9d4' }
const LABEL_MAX_WIDTH = 156

// 绘制和占位测量共用字号与行高，放大文字后仍为完整名称预留空间。
function labelTextStyle(selected = false) {
  return {
    fontSize: selected ? 14 : 13,
    fontWeight: selected ? 600 : 400,
    fontFamily: 'sans-serif',
    lineHeight: 18,
  }
}

// 读取 ECharts 已更新的视口，使分层、语言与个人进度更新都保留缩放和平移。
function viewport(): { zoom: number; center?: [number | string, number | string] } {
  const series = (
    chart?.getOption().series as
      | Array<{ zoom?: number; center?: [number | string, number | string] }>
      | undefined
  )?.[0]
  return { zoom: series?.zoom ?? 1, center: series?.center }
}

// 键盘和缩放按钮共用 ECharts 相机，节点集合不变时也要主动重绘。
function roam(motion: { dx: number; dy: number } | { zoom: number }): void {
  if (!chart || !host.value || !host.value.clientWidth) return
  chart.dispatchAction({
    type: 'graphRoam',
    seriesId: 'knowledge-network',
    ...motion,
    originX: host.value.clientWidth / 2,
    originY: host.value.clientHeight / 2,
  })
  chart.setOption({ series: [{ id: 'knowledge-network', ...viewport() }] })
}

// 缩放按钮以画布中心为基准，滚轮和双指仍由图表按指针位置处理。
function zoomBy(factor: number): void {
  roam({ zoom: factor })
}

// 聚焦画布时，方向键平移当前视野。
function panWithKeys(event: KeyboardEvent): void {
  const directions: Record<string, [number, number]> = {
    ArrowLeft: [55, 0],
    ArrowRight: [-55, 0],
    ArrowUp: [0, 55],
    ArrowDown: [0, -55],
  }
  const shift = directions[event.key]
  if (!shift) return
  event.preventDefault()
  roam({ dx: shift[0], dy: shift[1] })
}

// 用户主动复位时，按当前画布大小重新居中并回到核心层。
function resetView(): void {
  scopeKey = ''
  scheduleRender()
}

// 合并连续滚轮与尺寸变化，避免在一个浏览器帧内重复提交图谱配置。
function scheduleRender(): void {
  if (frame !== undefined) return
  frame = requestAnimationFrame(() => {
    frame = undefined
    render()
  })
}

// 拖动和缩放都刷新当前区域；同一帧内的连续操作只筛选一次。
function scheduleVisibility(): void {
  if (visibilityFrame !== undefined) return
  visibilityFrame = requestAnimationFrame(() => {
    visibilityFrame = undefined
    if (frame !== undefined) return
    updateVisibleRegion()
  })
}

// 隐藏节点保留原坐标固定数据边界，但没有圆点、标签和可点击区域。
function nodeData(node: GraphVisualNode, visible: boolean) {
  const coreOverview = props.progressive && detailLevel === 0
  return {
    id: node.id,
    name: node.name,
    x: positions.get(node.id)?.x,
    y: positions.get(node.id)?.y,
    symbol: visible ? 'circle' : 'none',
    symbolSize: node.selected ? 15 : coreOverview ? 10 : props.overview ? 8 : 9,
    draggable: false,
    tooltip: {
      show: visible,
      formatter: node.tooltip,
    },
    emphasis: { disabled: !visible, label: { show: visible } },
    itemStyle: {
      color: node.lit ? '#de960e' : '#3767e8',
      borderColor: node.lit ? '#fceac2' : '#dce7ff',
      borderWidth: node.selected ? 5 : 2,
    },
    label: {
      ...labelTextStyle(node.selected),
      show: visible,
      position: 'bottom',
      color: node.selected ? '#fff' : '#344965',
      backgroundColor: node.selected ? '#2854d9' : 'transparent',
      borderRadius: 4,
      distance: 5,
      formatter: node.name,
      width: labelMetrics.get(node.id)?.width ?? LABEL_MAX_WIDTH,
      overflow: 'break',
      textBorderColor: '#fafcff',
      textBorderWidth: node.selected ? 0 : 3,
      padding: [2, 4],
    },
  }
}

// 仅绘制筛选后两端都在当前区域附近的真实关系，连线不接收悬浮聚焦。
function edgeData(edge: GraphVisualEdge) {
  const focused = props.nodes.some((node) => node.selected)
  const coreOverview = props.progressive && detailLevel === 0
  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    symbol: ['none', focused && edge.type && edge.type !== 'connection' ? 'arrow' : 'none'],
    symbolSize: 3,
    lineStyle: {
      color: focused && edge.type ? edgeColors[edge.type] : coreOverview ? '#90a8d2' : '#acbbd5',
      width: focused ? 1.3 : coreOverview ? 1.1 : 0.8,
      opacity: focused ? 0.8 : coreOverview ? 0.78 : 0.65,
      type: focused && edge.type === 'connection' ? 'dashed' : 'solid',
      curveness: 0,
    },
    tooltip: { show: false },
    emphasis: { disabled: true, focus: 'none' },
    blur: { lineStyle: { opacity: (focused ? 0.8 : coreOverview ? 0.78 : 0.65) * 0.1 } },
  }
}

// 窄屏只延后部分核心点，预排坐标与视野筛选必须使用相同层级。
function nodeLevel(node: GraphVisualNode) {
  if (!props.progressive) return 0
  if (compactCore && node.detailLevel === 0 && !compactCore.has(node.id)) return 1
  return node.detailLevel
}

// 用绘图库实际相机转换筛选可视区域，平移同样会展开新区域并收起离开的细节。
function updateVisibleRegion(): void {
  if (!chart || !host.value?.clientWidth || !positions.size) return
  const region = selectGraphViewport(
    props.nodes.map((node) => {
      const position = positions.get(node.id)
      if (!position) return { ...node, x: Number.NaN, y: Number.NaN }
      const pixel = chart!.convertToPixel({ seriesId: 'knowledge-network' }, [
        position.x,
        position.y,
      ])
      return {
        id: node.id,
        detailLevel: nodeLevel(node),
        x: pixel[0] ?? Number.NaN,
        y: pixel[1] ?? Number.NaN,
      }
    }),
    props.edges,
    { width: host.value.clientWidth, height: host.value.clientHeight },
    detailLevel,
    props.progressive,
    visibleNodeIds,
  )
  const signature = `${detailLevel}:${[...region.renderedIds].join(',')}:${region.edges.map((edge) => edge.id).join(',')}`
  visibleNodeIds = region.renderedIds
  if (signature !== visibilitySignature) {
    visibilitySignature = signature
    chart.dispatchAction({ type: 'hideTip' })
    chart.setOption({
      series: [
        {
          id: 'knowledge-network',
          data: props.nodes.map((node) => nodeData(node, visibleNodeIds.has(node.id))),
          links: region.edges.map(edgeData),
        },
      ],
    } as EChartsCoreOption)
  }
  emit('display', { level: detailLevel, nodes: region.visibleIds.size, edges: region.visibleEdges })
}

// 内嵌图按当前语言预留选中后的尺寸，点选时保持位置。工作区继续同时预留中英文尺寸。
function measureLabel(node: GraphVisualNode, maxWidth: number): { width: number; height: number } {
  const style = labelTextStyle(props.embedded || node.selected)
  const names = props.embedded ? [node.name] : [node.name, node.alternateName]
  const width = Math.min(
    maxWidth,
    Math.ceil(
      Math.max(
        ...names.map(
          (text) => new graphic.Text({ style: { ...style, text } }).getBoundingRect().width,
        ),
      ),
    ),
  )
  const height = Math.max(
    ...names.map(
      (text) =>
        new graphic.Text({
          style: { ...style, text, width, overflow: 'break', padding: [2, 4] },
        }).getBoundingRect().height,
    ),
  )
  return { width, height }
}

// 全范围只布局一次；以布局的原始比例映射屏幕，隐藏节点不再撑拉核心网络。
function render(): void {
  if (!chart || !host.value || !host.value.clientWidth) return
  // 内嵌图点选后保留平移位置，仅在换科、切换语言或尺寸变化时重排。
  const compact = props.compactCoreCodes && host.value.clientWidth < (props.overview ? 680 : 560)
  const scope =
    props.embedded || props.compactCoreCodes
      ? `${host.value.clientWidth}x${host.value.clientHeight}`
      : props.progressive
  const nodeScope = props.nodes.map(
    (node) => `${node.id}:${props.embedded ? node.name : !!node.selected}:${node.detailLevel}`,
  )
  const nextScope = `${scope}:${nodeScope.join(',')}:${props.edges.map((edge) => `${edge.id}:${edge.detailLevel}`).join(',')}`
  const reset = scopeKey !== nextScope
  const camera = reset ? { zoom: props.embedded ? 1.25 : 1, center: undefined } : viewport()
  cameraZoom.value = camera.zoom
  if (reset) {
    scopeKey = nextScope
    // 低矮的桌面画布同样可能放不下全科目首层，给每个双语标签和相邻连线留出空间。
    const coreCount = props.nodes.filter((node) => node.detailLevel === 0).length
    const crowded = host.value.clientWidth * host.value.clientHeight < coreCount * 200 * 105
    compactCore =
      props.compactCoreCodes && props.overview && (compact || crowded)
        ? new Set(props.compactCoreCodes)
        : undefined
    detailLevel = props.progressive ? 0 : 2
    visibleNodeIds = new Set()
    // 窄屏内嵌图可利用布局两侧各 20px 的留白，保留文字的实际间距。
    const minWidth = props.embedded
      ? Math.min(360, host.value.clientWidth + 40)
      : props.overview
        ? 1000
        : props.progressive
          ? 800
          : 440
    // 支持精简总览时按画布实际尺寸布点，避免缩放布局时双语标签间距被压缩。
    layoutWidth = props.compactCoreCodes
      ? host.value.clientWidth
      : Math.max(minWidth, host.value.clientWidth)
    layoutHeight = props.compactCoreCodes
      ? host.value.clientHeight
      : Math.max(props.nodes.length > 20 ? 500 : 400, host.value.clientHeight)
    // 仅窄屏首层按可用行宽限列，其余层仍在相同坐标系里绕开已有节点。
    const columns = compact
      ? Math.max(
          !props.progressive && props.nodes.length > 10 ? 3 : 2,
          Math.floor(layoutWidth / 150),
        )
      : 0
    const maxWidth = columns
      ? Math.min(LABEL_MAX_WIDTH, Math.floor(layoutWidth / columns) - 22)
      : props.embedded
        ? 126
        : LABEL_MAX_WIDTH
    labelMetrics = new Map(props.nodes.map((node) => [node.id, measureLabel(node, maxWidth)]))
    positions = new Map(
      layoutKnowledgeGraph(
        props.nodes.map((node) => ({
          id: node.id,
          labelWidth: labelMetrics.get(node.id)!.width,
          labelHeight: labelMetrics.get(node.id)!.height,
          detailLevel: nodeLevel(node),
        })),
        props.edges.map((edge) => ({
          ...edge,
          detailLevel: props.progressive ? edge.detailLevel : 0,
        })),
        layoutWidth,
        layoutHeight,
        columns,
      ).map((point) => [point.id, point]),
    )
    const xs = [...positions.values()].map((point) => point.x)
    const ys = [...positions.values()].map((point) => point.y)
    const minX = xs.length ? Math.min(...xs) : layoutWidth / 2
    const maxX = xs.length ? Math.max(...xs) : minX
    const minY = ys.length ? Math.min(...ys) : layoutHeight / 2
    const maxY = ys.length ? Math.max(...ys) : minY
    // 与 ECharts 单点范围的 ±1 规则对齐，小局部图也保持居中且不被拉伸。
    layoutBounds = {
      x: minX === maxX ? minX - 1 : minX,
      y: minY === maxY ? minY - 1 : minY,
      width: maxX === minX ? 2 : maxX - minX,
      height: maxY === minY ? 2 : maxY - minY,
    }
  }
  // 竖版内嵌图在固定放大后仍需为边缘标签留白，工作区继续按原视口浏览。
  const sidePadding = props.embedded && layoutWidth < layoutHeight ? 28 : 12
  const fitScale = Math.max(
    0.78,
    Math.min(
      1,
      Math.max(1, host.value.clientWidth - sidePadding * 2) / layoutWidth,
      Math.max(1, host.value.clientHeight - 32) / layoutHeight,
    ),
  )
  const option: EChartsCoreOption = {
    animation: false,
    tooltip: { trigger: 'item', renderMode: 'richText', confine: true, formatter: '{b}' },
    series: [
      {
        id: 'knowledge-network',
        type: 'graph',
        layout: 'none',
        roam: props.embedded ? 'move' : true,
        zoom: camera.zoom,
        center: camera.center,
        nodeScaleRatio: 0,
        left: (host.value.clientWidth - layoutWidth * fitScale) / 2 + layoutBounds.x * fitScale,
        width: layoutBounds.width * fitScale,
        top: (host.value.clientHeight - layoutHeight * fitScale) / 2 + layoutBounds.y * fitScale,
        height: layoutBounds.height * fitScale,
        scaleLimit: { min: 0.65, max: 4 },
        // 先建立完整坐标映射，再按实际视口筛选；两次更新发生在同一绘制帧。
        data: props.nodes.map((node) => nodeData(node, false)),
        links: [],
        emphasis: {
          focus: 'adjacency',
          scale: 1.5,
          label: { show: true },
          lineStyle: { width: 1.6, opacity: 1 },
        },
        labelLayout: { hideOverlap: false },
      },
    ],
  }
  chart.dispatchAction({ type: 'hideTip' })
  chart.setOption(option, { notMerge: true })
  visibilitySignature = ''
  updateVisibleRegion()
}

onMounted(() => {
  if (!host.value) return
  chart = init(host.value)
  // 禁用连线提示后，移到连线还需清除上一节点留下的浮层。
  chart.on('mouseover', (params) => {
    if (params.dataType === 'edge') chart?.dispatchAction({ type: 'hideTip' })
  })
  // ECharts 线条默认使用手形光标，关系线不提供操作入口。
  chart.on('mousemove', (params) => {
    if (params.dataType === 'edge') chart?.getZr().setCursorStyle('default')
  })
  chart.on('click', (params) => {
    if (params.dataType !== 'node') return
    const id = (params.data as { id?: string } | undefined)?.id
    if (id && visibleNodeIds.has(id)) emit('select', id)
  })
  chart.on('graphroam', () => {
    cameraZoom.value = viewport().zoom
    if (props.progressive) detailLevel = graphDetailLevelForZoom(cameraZoom.value, detailLevel)
    scheduleVisibility()
  })
  observer = new ResizeObserver(() => {
    if (!host.value?.clientWidth) return
    chart?.resize()
    scheduleRender()
  })
  observer.observe(host.value)
  render()
})
// 从学习或练习页返回时重新测量可见画布，保留已有节点布局与缩放中心。
onActivated(() => {
  if (!host.value?.clientWidth) return
  chart?.resize()
  scheduleRender()
})
watch(() => [props.nodes, props.edges, props.overview, props.progressive], scheduleRender, {
  deep: true,
})
onBeforeUnmount(() => {
  observer?.disconnect()
  if (frame !== undefined) cancelAnimationFrame(frame)
  if (visibilityFrame !== undefined) cancelAnimationFrame(visibilityFrame)
  chart?.dispose()
})
</script>

<style scoped>
.graph-canvas-shell {
  flex: 1;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  min-height: 0;
  min-width: 0;
}
.graph-canvas {
  min-width: 0;
  min-height: 0;
  background-color: #fafcff;
  background-image: radial-gradient(#dce5f4 0.9px, transparent 1px);
  background-size: 20px 20px;
  background-position: center;
}
.graph-toolbar,
.graph-zoom-controls {
  display: flex;
  align-items: center;
}
.graph-toolbar {
  padding: 10px 18px 10px 22px;
  border-top: 1px solid var(--color-line);
  gap: 14px;
  color: var(--color-ink-muted);
  font-size: 13px;
}
.graph-zoom-controls {
  margin-left: auto;
  flex: none;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  color: var(--color-ink-soft);
  font-variant-numeric: tabular-nums;
}
.graph-zoom-controls > span {
  width: 50px;
  text-align: center;
}
.graph-zoom-controls :deep(.app-button:last-child) {
  margin: 0;
  border-left: 1px solid var(--color-line);
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
@media (max-width: 860px) {
  .graph-canvas-shell {
    grid-template-rows: clamp(330px, 43dvh, 500px) auto;
  }
  .graph-canvas-shell.has-compact-core {
    grid-template-rows: clamp(480px, 58dvh, 570px) auto;
  }
  .graph-canvas-shell.is-dense {
    grid-template-rows: 660px auto;
  }
  .graph-toolbar {
    flex-wrap: wrap;
    gap: 8px;
    padding: 10px 14px;
    font-size: 12px;
  }
  .graph-zoom-controls :deep(.app-button.el-button) {
    --app-button-height: 42px;
  }
}
</style>
