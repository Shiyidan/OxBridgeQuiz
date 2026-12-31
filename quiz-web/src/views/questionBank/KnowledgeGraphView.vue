<!-- 学习总览：真实知识关系与考纲联动，选中节点后承接学习、练习及相关练习册。 -->
<template>
  <div class="kg-workspace" :class="{ 'has-selection': Boolean(selectedTopic) }">
    <section class="kg-map" :aria-label="t('知识关系图')">
      <header class="kg-map-heading">
        <div>
          <h2>{{ t('知识关联总览') }}</h2>
          <p>
            {{ scopeTitle }}
            <template v-if="graphReady">
              {{
                t('· {p0} · 视野内 {p1} 个知识点', {
                  p0: selected
                    ? t('直接关联')
                    : chapterCode
                      ? chapterName(chapterCode)
                      : t(graphDetailLabels[displayStats?.level ?? 0]),
                  p1: displayStats?.nodes ?? 0,
                })
              }}
            </template>
          </p>
        </div>
        <div v-if="graphReady" class="kg-map-controls">
          <el-radio-group
            v-if="isTmua"
            class="kg-scope"
            size="small"
            :model-value="overview ? subjectCode : ''"
            :aria-label="t('图谱范围')"
            @change="changeScope"
          >
            <el-radio-button value="200000">{{ t('全科') }}</el-radio-button>
            <el-radio-button v-for="item in tmuaSubjects" :key="item.code" :value="item.code">
              {{ isEnglish ? item.shortTitleEn : item.title }}
            </el-radio-button>
          </el-radio-group>
          <span v-else-if="overview" class="kg-hint">{{ t('点击知识点查看关联，拖动或缩放探索图谱') }}</span>
          <AppButton v-else type="secondary" size="small" :icon="Back" @click="openOverview"
            >{{ t('科目总览') }}</AppButton
          >
        </div>
      </header>
      <KnowledgeGraphCanvas
        v-if="graphReady"
        :nodes="visualNodes"
        :edges="visualEdges"
        :compact-core-codes="isTmua ? tmuaCompactCore[subjectCode] : undefined"
        :overview="overview"
        :progressive="!selected"
        :description="canvasDescription"
        @select="selectKnowledge"
        @display="displayStats = $event"
      >
        <span v-if="!workspace.completionLoading && !workspace.completionError" class="kg-legend"
          ><i class="kg-dot" />{{ t('未点亮') }} <i class="kg-dot is-lit" />{{ t('已点亮') }}</span
        >
      </KnowledgeGraphCanvas>
      <div v-else-if="workspace.syllabusLoading" class="kg-placeholder" role="status">
        {{ t('正在加载知识图谱…') }}
      </div>
      <div v-else-if="workspace.syllabusError" class="kg-placeholder" role="alert">
        <p>{{ t('考纲暂时无法加载') }}</p>
        <AppButton type="secondary" size="small" @click="workspace.retrySyllabus"
          >{{ t('重新加载') }}</AppButton
        >
      </div>
      <div v-else class="kg-placeholder" role="status">
        <Share aria-hidden="true" />
        <h3>{{ t('{p0}知识图谱待开放', { p0: syllabusTitle(workspace.subject) || auth.activeExamType }) }}</h3>
        <p>{{ t('可从考纲选择知识点，继续学习或练习。') }}</p>
        <AppButton
          type="secondary"
          size="small"
          @click="openKnowledge('learning')"
          >{{ t('进入知识点学习') }}</AppButton
        >
      </div>
      <div
        v-if="workspace.completionError || workspace.countsError"
        class="kg-progress-status"
        role="status"
      >
        {{ t('部分学习进度暂未加载，图谱仍可浏览。') }}<AppButton
          type="text"
          size="mini"
          @click="workspace.loadPersonal"
          >{{ t('重试') }}</AppButton
        >
      </div>
    </section>
    <aside v-if="selectedTopic" class="kg-detail" :aria-label="t(detailLabel)">
      <div class="kg-topic-meta">
        <span>{{ t(detailLabel) }}</span>
        <LearningLightButton
          :label="syllabusTitle(selectedTopic)"
          :active="workspace.completionState(selectedTopic.code).active"
          :partial="workspace.completionState(selectedTopic.code).partial"
          :disabled="
            workspace.completionDisabled || workspace.lockedCodes.includes(selectedTopic.code)
          "
          :busy="workspace.completionSavingCode === selectedTopic.code"
          @toggle="workspace.toggleCompletion(selectedTopic.code)"
        />
      </div>
      <h2>{{ syllabusTitle(selectedTopic) }}</h2>
      <p class="kg-path">
        {{ syllabusTitle(workspace.subject)
        }}<template v-if="parentTitle"> / {{ parentTitle }}</template>
      </p>
      <p class="kg-count">{{ t(selectedQuestionCount) }}</p>
      <div class="kg-actions">
        <AppButton
          :icon="ArrowRight"
          icon-position="right"
          @click="openKnowledge('learning')"
          >{{ t(isChapter ? '学习本章' : '学习知识点') }}</AppButton
        >
        <AppButton
          type="secondary"
          :icon="ArrowRight"
          icon-position="right"
          @click="openKnowledge('practice')"
          >{{ t('做相关试题') }}</AppButton
        >
      </div>
      <section v-if="isTmua && neighbours.length" :key="detailCode" class="kg-connections">
        <h3>{{ t('直接关联') }} · {{ neighbours.length }}</h3>
        <details v-for="(item, index) in neighbours" :key="item.node.code" :open="index === 0">
          <summary>
            <span>{{ t(relationLabel(item)) }}</span>{{ nodeTitle(item.node) }}
          </summary>
          <p>{{ item.relation.explanation }}</p>
          <AppButton type="text" size="small" :icon="ArrowRight" icon-position="right"
            @click="selectKnowledge(item.node.code)">{{ t('查看关联图') }}</AppButton>
        </details>
      </section>
      <section class="kg-notebooks" :aria-label="t('相关练习册')">
        <h3>{{ t('相关练习册') }}</h3>
        <p v-if="!auth.isLoggedIn" class="kg-muted">{{ t('登录后查看你的练习册') }}</p>
        <p v-else-if="workspace.notebooksLoading" class="kg-muted" role="status">{{ t('正在加载…') }}</p>
        <div v-else-if="workspace.notebooksError" class="kg-muted">
          {{ t('练习册暂未加载') }}<AppButton type="text" size="mini" @click="workspace.loadPersonal"
            >{{ t('重试') }}</AppButton
          >
        </div>
        <template v-else-if="workspace.relatedNotebooks.length">
          <article
            v-for="book in workspace.relatedNotebooks.slice(0, 2)"
            :key="book.id"
            class="kg-notebook"
          >
            <strong
              ><Reading aria-hidden="true" /><span>{{ book.name }}</span></strong
            >
            <p class="kg-notebook-meta">
              <span>{{ book.knowledgePointCodes.length === 1
                ? t('1 个知识点')
                : t('{p0} 个知识点', { p0: book.knowledgePointCodes.length }) }}</span>
              <span>{{ t('每次 {p0} 题', { p0: book.questionCount }) }}</span>
            </p>
            <AppButton
              class="kg-notebook-open"
              type="text"
              size="small"
              :icon="ArrowRight"
              icon-position="right"
              @click="openNotebook(book.id)"
              >{{
                t(workspace.activePractice?.practiceNotebookId === book.id ? '继续练习' : '查看练习册')
              }}</AppButton
            >
          </article>
          <AppButton
            class="kg-notebooks-all"
            type="text"
            size="mini"
            :icon="ArrowRight"
            icon-position="right"
            @click="viewRelatedNotebooks"
            >{{ t('查看全部') }}</AppButton
          >
        </template>
        <p v-else class="kg-muted">{{ t('暂无相关练习册') }}</p>
        <AppButton
          type="secondary"
          size="small"
          :icon="Plus"
          class="kg-create"
          @click="createNotebook"
          >{{ t('创建练习册') }}</AppButton
        >
      </section>
      <details v-if="!isTmua && neighbours.length" :key="detailCode" class="kg-neighbours" open>
        <summary>{{ t('推荐学习知识点 · {p0}', { p0: neighbours.length }) }}</summary>
        <AppButton
          v-for="item in neighbours"
          :key="item.node.code"
          type="text"
          size="small"
          @click="selectKnowledge(item.node.code)"
          >{{ nodeTitle(item.node) }}</AppButton
        >
      </details>
    </aside>
  </div>
</template>
<script setup lang="ts">
import { computed, onActivated, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, Back, Plus, Reading, Share } from '@element-plus/icons-vue'
import AppButton from '@/components/AppButton.vue'
import LearningLightButton from '@/components/knowledge/LearningLightButton.vue'
import KnowledgeGraphCanvas, {
  type GraphVisualNode,
  type GraphVisualEdge,
  type GraphDisplayStats,
} from '@/components/knowledge/KnowledgeGraphCanvas.vue'
import { useAuthStore } from '@/stores/auth'
import { useLearningWorkspaceStore } from '@/stores/learningWorkspace'
import { getSubjectKnowledgeGraph } from '@/content/knowledgeGraph/registry'
import { tmuaCompactCore, tmuaSubjects } from '@/content/knowledgeGraph/tmua'
import { graphDetailLabels, type GraphDetailLevel } from '@/content/knowledgeGraph/overview'
import {
  getKnowledgeGraphNeighbours,
  getKnowledgeGraphView,
  type KnowledgeGraphNeighbour,
} from '@/content/knowledgeGraph/navigation'
import type { KnowledgeGraphNode, KnowledgeLabelLanguage } from '@/content/knowledgeGraph/types'
import { knowledgeLabel } from '@/content/knowledgeGraph/labels'
import { createLoginRequiredRouteLocation } from '@/utils/authRedirect'
import { getQuestionSummaryData } from '@/api/questionBank'
import { syllabusTitle } from '@/utils/syllabusDisplay'
import { useSiteLocale } from '@/locales'
import { resolveLearningWorkspaceTask } from '@/utils/learningWorkspaceRoute'
const { t, isEnglish } = useSiteLocale()
const auth = useAuthStore()
const workspace = useLearningWorkspaceStore()
const router = useRouter()
const route = useRoute()
const chapterCode = ref('')
const selectedCode = ref('')
const subjectCode = ref('')
// TMUA 的全科网络允许从任一科目直接追溯到另两科。
const isTmua = computed(() => auth.activeExamType === 'TMUA')
// 画布节点、推荐项和详情路径跟随全局界面语言。
const labelLanguage = computed<KnowledgeLabelLanguage>(() => isEnglish.value ? 'en' : 'zh')
const displayStats = ref<GraphDisplayStats>()
// 只展示当前考试和科目已发布的关系，科目切换不会混用另一科的节点或层级。
const graphDefinition = computed(() =>
  getSubjectKnowledgeGraph(auth.activeExamType, subjectCode.value),
)
// 图谱数据与各科独立配置的教学骨干一同切换。
const graph = computed(() => graphDefinition.value?.graph)
// 未发布关系的科目仍提供已有课程与练习入口。
const graphReady = computed(() => Boolean(graph.value))
// 局部图只从人工确认的关系中取邻接网络。
const selected = computed(() => graph.value?.nodes.find((node) => node.code === selectedCode.value))
// 详情承接章节或小节选择；图谱自身仍用末级节点控制局部关联。
const detailCode = computed(() => selectedCode.value || chapterCode.value)
// 详情读取考纲原节点，章节保留子节点信息以提供整章入口。
const selectedTopic = computed(() => {
  return workspace.index.get(detailCode.value)?.node
})
// 含子节点的范围显示章节语义，末级节点保持原有知识点文案。
const isChapter = computed(() => Boolean(selectedTopic.value?.children?.length))
// 标题与可访问名称使用一致的当前范围。
const detailLabel = computed(() => (isChapter.value ? '当前章节' : '当前知识点'))
const selectedQuestionTotal = ref<number | null>(null)
const questionTotalLoading = ref(false)
const questionTotalError = ref(false)
// 当前范围沿用题库练习的已发布题量统计，切换知识点后丢弃旧响应。
watch(
  () => [selectedTopic.value?.code, auth.activeExamType, auth.isLoggedIn] as const,
  async ([code, examType, loggedIn], _previous, onCleanup) => {
    let active = true
    onCleanup(() => {
      active = false
    })
    selectedQuestionTotal.value = null
    questionTotalError.value = false
    questionTotalLoading.value = false
    if (!code || !loggedIn) return
    questionTotalLoading.value = true
    try {
      const summary = await getQuestionSummaryData(code, examType)
      if (active) selectedQuestionTotal.value = summary.total
    } catch {
      if (active) questionTotalError.value = true
    } finally {
      if (active) questionTotalLoading.value = false
    }
  },
  { immediate: true },
)
// 已完成数与总数均指向右侧当前选中的知识点，加载失败不显示为零。
const selectedQuestionCount = computed(() => {
  if (!auth.isLoggedIn) return '登录后查看完成题数'
  if (workspace.countsLoading || questionTotalLoading.value) return '题库已完成：加载中…'
  if (workspace.countsError || questionTotalError.value || selectedQuestionTotal.value === null)
    return '题库已完成：暂未加载'
  return t('题库已完成：{p0}/{p1} 题', { p0: workspace.counts[selectedTopic.value!.code] ?? 0, p1: selectedQuestionTotal.value })
})
// 路径只展示当前科目下的直接上级，避免重复科目名。
const parentTitle = computed(() => {
  const parent = workspace.index.get(detailCode.value)?.parents.at(-1)
  return parent && parent !== workspace.subjectCode
    ? syllabusTitle(workspace.index.get(parent)?.node)
    : ''
})
// 全科与章节都按视野逐级展开；选中单个知识点时保留完整直接关联。
const overview = computed(() => !chapterCode.value && !selected.value)
// 全科图不受左侧目录当前科目限制，局部图显示实际选中知识点所在科目。
const scopeTitle = computed(() =>
  isTmua.value && overview.value && subjectCode.value === '200000'
    ? `TMUA · ${t('全科')}`
    : syllabusTitle(workspace.subject) || t('学习平台'),
)
// 邻居列表和画布共用原始知识关系。
const neighbours = computed(() => {
  if (!graph.value || !selected.value) return []
  const items = getKnowledgeGraphNeighbours(graph.value, selected.value.code)
  if (!isTmua.value) return items
  const prefix = selected.value.code.slice(0, 2)
  return items.sort((a, b) => Number(a.node.code.startsWith(prefix)) - Number(b.node.code.startsWith(prefix)))
})
// 对照当前点解释有向边，避免把方法应用误读为强制学习顺序。
function relationLabel(item: KnowledgeGraphNeighbour) {
  if (item.direction === 'undirected') return '对照理解'
  if (item.relation.type === 'application') return item.direction === 'incoming' ? '用到的方法' : '可以用于'
  return item.direction === 'incoming' ? '前置基础' : '后续知识'
}
// 章节范围允许展示真实跨章联系，局部网络保留邻居间已有关系。
const graphView = computed(() =>
  graph.value
    ? getKnowledgeGraphView(graph.value, {
        selectedCode: selected.value?.code,
        chapterCode: chapterCode.value,
        includeCrossChapter: true,
      })
    : { nodes: [], relations: [] },
)
// 章节核心以本章方法为主，总览使用当前科目的教学骨干。
const scopeLevels = computed(
  () =>
    graphDefinition.value?.overview.scopeDetailLevels(
      graphView.value.nodes,
      graphView.value.relations,
      chapterCode.value,
    ) ?? {
      nodeLevels: new Map<string, GraphDetailLevel>(),
      edgeLevels: new Map<string, GraphDetailLevel>(),
    },
)
// 分层仅控制可见性，所有连线仍来自原始数据。
const visualEdges = computed<GraphVisualEdge[]>(() =>
  graphView.value.relations.map((edge) => ({
    ...edge,
    detailLevel: scopeLevels.value.edgeLevels.get(edge.id),
  })),
)
// 状态变更只改变颜色和浮层，不改变节点位置或缩放。
const visualNodes = computed<GraphVisualNode[]>(() =>
  graphView.value.nodes.map((node) => ({
    id: node.code,
    detailLevel: scopeLevels.value.nodeLevels.get(node.code),
    name: nodeTitle(node),
    alternateName: labelLanguage.value === 'zh' ? node.titleEn : node.title,
    selected: node.code === selectedCode.value,
    lit: workspace.completedCodes.includes(node.code),
    tooltip: [t(nodeLearningStatus(node.code)), t(nodeQuestionCount(node.code))].join('\n'),
  })),
)
// 提供不依赖画布颜色的可访问说明。
const canvasDescription = computed(() =>
  selected.value
    ? t('{p0}的完整局部关联，可从考纲或推荐列表继续选择。', { p0: nodeTitle(selected.value) })
    : t('{p0}知识图谱，{p1}，放大当前区域展开细节，拖动查看其他区域。', {
        p0: [scopeTitle.value, chapterCode.value && chapterName(chapterCode.value)].filter(Boolean).join(isEnglish.value ? ' · ' : ''),
        p1: t(graphDetailLabels[displayStats.value?.level ?? 0]),
      }),
)
// 图谱标签与邻居列表保持语言一致。
function nodeTitle(node: Pick<KnowledgeGraphNode, 'title' | 'titleEn'>): string {
  return knowledgeLabel(node, labelLanguage.value)
}
// 章节名称来自已发布图谱。
function chapterName(code: string): string {
  const chapter = graph.value?.chapters.find((item) => item.code === code)
  return chapter ? nodeTitle(chapter) : ''
}
// 缺失或失败状态不伪造成用户尚未学习。
function nodeLearningStatus(code: string): string {
  if (!auth.isLoggedIn) return '登录后查看学习状态'
  if (workspace.completionLoading) return '学习状态：加载中…'
  if (workspace.completionError) return '学习状态：暂未加载'
  return workspace.completedCodes.includes(code) ? '已学习' : '未学习'
}
// 已完成题数保持服务端原有去重口径，失败不能显示零。
function nodeQuestionCount(code: string): string {
  if (!auth.isLoggedIn) return '登录后查看完成题数'
  if (workspace.countsLoading) return '题库已完成：加载中…'
  if (workspace.countsError) return '题库已完成：暂未加载'
  return t('题库已完成：{p0} 题', { p0: workspace.counts[code] ?? 0 })
}
// 选中图谱节点同步地址和考纲，允许浏览器回退到上一个范围。
function selectKnowledge(code: string): void {
  workspace.select(code)
  void router.push({ path: '/knowledge-graph', query: { code } })
}
// 清除局部范围恢复该科目总览。
function openOverview(): void {
  selectKnowledge(workspace.subjectCode)
}
// 全科入口保留最近查看的目录，切换单科时同步考纲和路由。
function changeScope(value: string | number | boolean): void {
  if (value !== '200000') return selectKnowledge(String(value))
  workspace.selectSubject(workspace.subjectCode)
  void router.push({ path: '/knowledge-graph' })
}
// 进入已有课程或做题页，继续使用原登录与权益校验。
function openKnowledge(mode: 'learning' | 'practice'): void {
  void router.push({
    path: '/question-bank',
    query: { code: detailCode.value || workspace.subjectCode, mode },
  })
}
// 相关筛选是显式入口，一级练习册导航始终显示全部。
function viewRelatedNotebooks(): void {
  void router.push({ path: '/practice-notebook', query: { knowledgeCode: detailCode.value } })
}
// 有进行中答卷时继续，否则打开现有管理页查看完整规则和历史。
function openNotebook(id: string): void {
  const active = workspace.activePractice
  if (active?.practiceNotebookId === id)
    void router.push({
      path: '/practice',
      query: { examId: active.examRecordId, from: 'practice-notebook' },
    })
  else
    void router.push({
      path: '/practice-notebook',
      query: { knowledgeCode: detailCode.value, notebookId: id },
    })
}
// 章节展开为全部末级知识点，创建只预填范围，不自动保存或开始练习。
function createNotebook(): void {
  if (!selectedTopic.value) return
  const target = router.resolve({
    path: '/practice-notebook/new',
    query: {
      source: 'knowledge-graph',
      examType: auth.activeExamType,
      name: t('{p0}专项练习', { p0: syllabusTitle(selectedTopic.value) }),
      knowledgePointCodes: workspace.index.get(selectedTopic.value.code)!.leaves.join(','),
      returnTo: router.resolve({
        path: '/knowledge-graph',
        query: { code: selectedTopic.value.code },
      }).fullPath,
    },
  })
  void router.push(
    auth.isLoggedIn ? target.fullPath : createLoginRequiredRouteLocation(target.fullPath),
  )
}
// 只有总览激活时承接新范围，离开后保留画布及相机以便原位返回。
function syncScope(): void {
  if (
    route.name !== 'knowledge-graph' &&
    !(
      route.name === 'question-bank' &&
      resolveLearningWorkspaceTask(auth.activeExamType, route.query) === 'overview'
    )
  )
    return
  const requested = typeof route.query.code === 'string' ? route.query.code : ''
  const code = isTmua.value ? (workspace.index.has(requested) ? requested : '') : workspace.selectedCode
  const entry = workspace.index.get(code)
  // 选中末级考点时取完整考试图，保证后续的跨科邻居不会被科目筛选截断。
  subjectCode.value = isTmua.value && workspace.subjectCode
    ? (entry?.node.children?.length ? entry.subject : '200000')
    : workspace.subjectCode
  const node = graph.value?.nodes.find((item) => item.code === code)
  selectedCode.value = node?.code || ''
  chapterCode.value = graphReady.value
    ? node?.chapterCode || graph.value?.chapters.find((item) => item.code === code)?.code || ''
    : ''
}
watch(
  () => [route.fullPath, workspace.selectedCode, workspace.subjectCode, workspace.syllabus],
  syncScope,
  { immediate: true },
)
let activatedOnce = false
// 返回时刷新练习册与作答进度，画布实例保持缓存，不重置缩放。
onActivated(() => {
  syncScope()
  if (activatedOnce) void workspace.loadPersonal()
  activatedOnce = true
})
</script>
<style scoped>
.kg-workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  height: 100%;
  min-height: 0;
  min-width: 0;
  align-items: stretch;
}
.kg-workspace.has-selection {
  grid-template-columns: minmax(0, 1fr) 244px;
}
.kg-connections {
  margin-top: 20px;
}
.kg-connections h3 {
  margin: 0 0 10px;
  font-size: 15px;
}
.kg-connections details {
  border-top: 1px solid var(--color-line-soft);
  font-size: 14px;
}
.kg-connections summary {
  padding-block: 10px;
  line-height: 1.6;
  cursor: pointer;
}
.kg-connections summary span {
  color: var(--color-learning-blue);
  font-size: 12px;
  margin-right: 8px;
}
.kg-connections p {
  margin: 0;
  color: var(--color-ink-soft);
  line-height: 1.75;
}
.kg-connections .app-button {
  margin: 2px 0 8px;
  padding: 0;
}
.kg-map {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
}
.kg-map-heading,
.kg-legend,
.kg-topic-meta,
.kg-notebook strong {
  display: flex;
  align-items: center;
  gap: 8px;
}
.kg-map-heading {
  justify-content: space-between;
  flex-wrap: wrap;
  flex-shrink: 0;
  padding: 17px 22px;
  border-bottom: 1px solid var(--color-line);
}
.kg-map-heading h2 {
  margin: 0 0 4px;
  font-size: 19px;
  line-height: 1.4;
}
.kg-map-heading p,
.kg-path,
.kg-muted,
.kg-notebook-meta {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--color-ink-muted);
}
.kg-map-controls {
  flex: none;
  max-width: 100%;
}
.kg-scope {
  --el-color-primary: var(--color-learning-blue);
  row-gap: 4px;
}
.kg-scope :deep(.el-radio-button__inner) {
  padding: 7px 10px;
}
@media (max-width: 450px) {
  .kg-scope :deep(.el-radio-button__inner) {
    padding-inline: 6px;
  }
}
.kg-hint {
  color: var(--color-ink-muted);
  font-size: 13px;
}
.kg-legend {
  font-size: 12px;
  color: var(--color-ink-soft);
}
.kg-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #3767e8;
  box-shadow: 0 0 0 2px #dce7ff;
}
.kg-dot.is-lit {
  background: #de960e;
  box-shadow: 0 0 0 2px #fceac2;
  margin-left: 10px;
}
.kg-detail {
  border-left: 1px solid var(--color-line);
  padding: 18px 20px 22px;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.kg-topic-meta {
  justify-content: space-between;
  color: var(--color-learning-blue);
  font-size: 13px;
  font-weight: 600;
}
.kg-topic-meta :deep(.learning-light .app-button) {
  padding-inline: 4px;
}
.kg-detail h2 {
  margin: 8px 0 6px;
  font-size: 21px;
  line-height: 1.4;
  text-wrap: balance;
}
.kg-count {
  color: var(--color-ink-soft);
  font-size: 14px;
  margin: 16px 0;
  font-variant-numeric: tabular-nums;
}
.kg-actions {
  display: grid;
  gap: 10px;
}
.kg-actions :deep(.app-button),
.kg-create.app-button.el-button {
  width: 100%;
  margin-left: 0;
}
.kg-notebooks,
.kg-neighbours {
  border-top: 1px solid var(--color-line);
  margin-top: 22px;
  padding-top: 18px;
}
.kg-notebooks h3,
.kg-neighbours summary {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 600;
}
.kg-notebook + .kg-notebook {
  border-top: 1px solid var(--color-line-soft);
  padding-top: 12px;
  margin-top: 8px;
}
.kg-notebook strong {
  font-size: 14px;
}
.kg-notebook svg {
  width: 16px;
  height: 16px;
  flex: none;
  color: var(--color-learning-blue);
}
.kg-notebook-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin-top: 5px;
  font-size: 12px;
}
.kg-notebooks .kg-notebook-open,
.kg-notebooks .kg-notebooks-all {
  --app-button-color: var(--color-learning-blue);
  padding-inline: 0;
}
.kg-create.app-button.el-button {
  margin-top: 12px;
}
.kg-neighbours summary {
  cursor: pointer;
}
.kg-neighbours :deep(.app-button.el-button) {
  display: flex;
  width: 100%;
  height: auto;
  min-height: 34px;
  margin: 0;
  padding: 6px 8px;
  text-align: left;
  justify-content: flex-start;
  white-space: normal;
  line-height: 1.55;
  --app-button-color: var(--color-ink-soft);
}
.kg-neighbours :deep(.app-button > span) {
  min-width: 0;
}
.kg-placeholder {
  flex: 1;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--color-ink-muted);
  padding: 20px;
  text-align: center;
}
.kg-placeholder > svg {
  width: 32px;
  height: 32px;
  color: #aab5c8;
}
.kg-placeholder h3 {
  font-size: 17px;
  color: var(--color-ink-soft);
  margin-bottom: 0;
}
.kg-placeholder p {
  font-size: 14px;
  margin-bottom: 24px;
}
.kg-progress-status {
  padding: 0 20px 10px;
  font-size: 13px;
  color: var(--color-ink-muted);
}
@media (max-width: 860px) {
  .kg-workspace,
  .kg-workspace.has-selection {
    display: block;
    height: auto;
  }
  .kg-map-heading {
    padding: 14px;
    flex-wrap: wrap;
  }
  .kg-map-heading h2 {
    font-size: 17px;
  }
  .kg-map-heading p {
    font-size: 12px;
  }
  .kg-hint {
    font-size: 12px;
  }
  .kg-detail {
    border-left: 0;
    border-top: 1px solid var(--color-line);
    padding: 16px;
  }
  .kg-actions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .kg-actions :deep(.app-button) {
    padding-inline: 6px;
  }
}
</style>
