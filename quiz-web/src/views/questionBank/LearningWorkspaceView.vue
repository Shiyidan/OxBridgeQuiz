<!-- 学习平台公共外壳：总览、学习、题库和练习册共享导航与考纲上下文。 -->
<template>
  <div class="learning-workspace">
    <NavBar />
    <main class="learning-shell">
      <header class="learning-header">
        <h1>{{ t('学习平台') }}</h1>
        <nav class="learning-tabs" :aria-label="t('学习平台导航')">
          <RouterLink
            v-for="tab in tabs"
            :key="tab.key"
            :to="tabLocation(tab.key)"
            :aria-current="activeTab === tab.key ? 'page' : undefined"
            ><component :is="tab.icon" aria-hidden="true" />{{ t(tab.label) }}</RouterLink
          >
        </nav>
        <div class="learning-tabs-actions">
          <GuestExamSwitcher />
          <div
            v-if="
              auth.activeExamType === 'ESAT' &&
              auth.isLoggedIn &&
              !workspace.completionLoading &&
              !workspace.completionError &&
              workspace.subjectLeaves.length
            "
            class="learning-progress"
          >
            <Opportunity aria-hidden="true" />
            <div>
              {{ t('{p0} · 已点亮', { p0: syllabusTitle(workspace.subject) }) }}
              <strong>{{ workspace.completedTotal }} / {{ workspace.subjectLeaves.length }}</strong>
              <el-progress
                :percentage="(workspace.completedTotal / workspace.subjectLeaves.length) * 100"
                :show-text="false"
                :stroke-width="4"
                color="#e6a325"
                :aria-label="t('当前科目已点亮比例')"
              />
            </div>
          </div>
          <RouterLink
            class="learning-records"
            :aria-current="activeViewKey === 'practice-records' ? 'page' : undefined"
            to="/practice-records"
            ><Clock aria-hidden="true" />{{ t('练习记录') }}</RouterLink
          >
        </div>
      </header>
      <div
        class="learning-body"
        :class="{
          'has-tree': showTree,
          'tree-collapsed': treeCollapsed,
          'is-graph': activeViewKey === 'knowledge-graph',
        }"
      >
        <aside v-if="showTree" class="learning-tree" :aria-label="t('考纲知识树')">
          <div class="learning-tree-heading">
            <h2 v-if="!treeCollapsed || isMobile"><List aria-hidden="true" />{{ t('考纲知识树') }}</h2>
            <span v-if="isMobile && treeCollapsed" class="learning-tree-selection">{{
              syllabusTitle(workspace.selected)
            }}</span>
            <AppButton
              type="text"
              size="small"
              :icon="treeCollapsed ? Expand : Fold"
              icon-only
              :aria-label="t(treeCollapsed ? '展开考纲知识树' : '收起考纲知识树')"
              :aria-expanded="!treeCollapsed"
              @click="toggleTree"
            />
          </div>
          <div v-show="!treeCollapsed" class="learning-tree-subject">
            <el-select
              v-model="workspace.subjectCode"
              class="learning-subject"
              :aria-label="t('选择学习科目')"
              :placeholder="t('选择科目')"
              :loading="workspace.syllabusLoading"
              :disabled="workspace.syllabusLoading || workspace.syllabusError"
              @change="changeSubject"
            >
              <el-option
                v-for="subject in workspace.subjects"
                :key="subject.code"
                :label="syllabusTitle(subject)"
                :value="subject.code"
              />
            </el-select>
          </div>
          <div v-show="!treeCollapsed" ref="treeScroll" class="learning-tree-scroll">
            <div v-if="workspace.syllabusLoading" class="learning-tree-state" role="status">
              {{ t('正在加载考纲…') }}
            </div>
            <div v-else-if="workspace.syllabusError" class="learning-tree-state" role="alert">
              <p>{{ t('考纲暂时无法加载') }}</p>
              <AppButton type="text" size="mini" @click="workspace.retrySyllabus"
                >{{ t('重新加载') }}</AppButton
              >
            </div>
            <template v-else>
              <el-tree
                v-if="workspace.subject?.children?.length"
                ref="treeRef"
                :key="`${auth.activeExamType}:${workspace.subjectCode}`"
                :data="workspace.subject?.children || []"
                :props="treeProps"
                node-key="code"
                :current-node-key="workspace.selectedCode"
                :default-expanded-keys="defaultExpandedKeys"
                highlight-current
                :expand-on-click-node="false"
                @node-click="chooseTreeNode"
              >
                <template #default="{ data }">
                  <div class="learning-tree-item" :class="{ 'is-chapter': data.children?.length }">
                    <span :title="syllabusTitle(data)">{{ syllabusTitle(data) }}</span>
                    <LearningLightButton
                      v-if="auth.activeExamType === 'ESAT'"
                      compact
                      :label="syllabusTitle(data)"
                      :active="workspace.completionState(data.code).active"
                      :partial="workspace.completionState(data.code).partial"
                      :disabled="
                        workspace.completionDisabled || workspace.lockedCodes.includes(data.code)
                      "
                      :busy="workspace.completionSavingCode === data.code"
                      @toggle="workspace.toggleCompletion(data.code)"
                    />
                  </div>
                </template>
              </el-tree>
              <p v-else class="learning-tree-state">{{ t('当前科目暂无考纲') }}</p>
            </template>
          </div>
          <p v-if="!treeCollapsed && auth.activeExamType === 'ESAT'" class="learning-tree-hint">
            <Opportunity aria-hidden="true" /> {{ t('点亮灯泡，标记为已学完') }}
          </p>
        </aside>
        <section class="learning-content" :aria-label="t('学习平台内容')">
          <KeepAlive :include="['KnowledgeLearningView', 'QuestionBankView', 'KnowledgeGraphView']"
            ><component :is="activeView" :key="activeViewKey"
          /></KeepAlive>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { t } from '@/locales'
import { syllabusTitle } from '@/utils/syllabusDisplay'
import { computed, defineAsyncComponent, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { TreeInstance } from 'element-plus'
import {
  Clock,
  EditPen,
  Expand,
  Fold,
  List,
  Notebook,
  Opportunity,
  Reading,
  Share,
} from '@element-plus/icons-vue'
import NavBar from '@/components/NavBar.vue'
import GuestExamSwitcher from '@/components/GuestExamSwitcher.vue'
import { useMobileViewport } from '@/composables/useMobileViewport'
import AppButton from '@/components/AppButton.vue'
import LearningLightButton from '@/components/knowledge/LearningLightButton.vue'
import { useAuthStore } from '@/stores/auth'
import { useLearningWorkspaceStore } from '@/stores/learningWorkspace'
import type { SyllabusNode } from '@/api/questionBank'
import { resolveLearningWorkspaceTask } from '@/utils/learningWorkspaceRoute'
import KnowledgeLearningView from './KnowledgeLearningView.vue'
import QuestionBankView from './QuestionBankView.vue'
import PracticeNotebookView from './PracticeNotebookView.vue'
import PracticeRecordsView from './PracticeRecordsView.vue'
const KnowledgeGraphView = defineAsyncComponent(() => import('./KnowledgeGraphView.vue'))
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const workspace = useLearningWorkspaceStore()
const treeRef = ref<TreeInstance>()
const treeScroll = ref<HTMLElement>()
const isMobile = useMobileViewport()
const mobileTreeOpen = ref(false)
// 小屏目录按需展开，切换窗口大小时不覆盖桌面的收起偏好。
const treeCollapsed = computed(() => (isMobile.value ? !mobileTreeOpen.value : workspace.collapsed))
// 桌面把空间留给正文，手机则在当前内容上方展开目录。
function toggleTree(): void {
  if (isMobile.value) mobileTreeOpen.value = !mobileTreeOpen.value
  else workspace.collapsed = !workspace.collapsed
}
const treeProps = { children: 'children', label: syllabusTitle }
type WorkspaceTab = 'overview' | 'learning' | 'practice' | 'notebooks'
// ESAT 默认展示图谱，TMUA 的旧图谱链接在转入题库期间也不挂载图谱页面。
const activeViewKey = computed(() => {
  if (String(route.name).startsWith('practice-notebook')) return 'practice-notebook'
  if (route.name === 'knowledge-graph')
    return auth.activeExamType === 'ESAT' ? 'knowledge-graph' : 'question-bank'
  if (route.name === 'question-bank') {
    const task = resolveLearningWorkspaceTask(auth.activeExamType, route.query)
    if (task === 'overview') return 'knowledge-graph'
    return task === 'learning' ? 'knowledge-learning' : 'question-bank'
  }
  return String(route.name)
})
// 子任务只替换内容区，保留共同导航与图谱缓存。
const activeView = computed(() => {
  if (activeViewKey.value === 'knowledge-graph') return KnowledgeGraphView
  if (activeViewKey.value === 'knowledge-learning') return KnowledgeLearningView
  if (activeViewKey.value === 'practice-notebook') return PracticeNotebookView
  if (activeViewKey.value === 'practice-records') return PracticeRecordsView
  return QuestionBankView
})
// 管理和配置任务使用完整宽度，创建页自己的多选考纲保持独立。
const showTree = computed(() =>
  ['knowledge-graph', 'knowledge-learning', 'question-bank'].includes(activeViewKey.value),
)
// 每次进入科目先展开第一章；后续选择仍由祖先展开逻辑定位。
const defaultExpandedKeys = computed(() => {
  const firstChapter = workspace.subject?.children?.[0]
  return firstChapter ? [firstChapter.code] : []
})
// TMUA 仅展示题库与练习册，ESAT 保留完整学习导航。
const tabs = computed(() => [
  ...(auth.activeExamType === 'ESAT'
    ? [
        { key: 'overview' as const, label: '学习总览', icon: Share },
        { key: 'learning' as const, label: '知识点学习', icon: Reading },
      ]
    : []),
  { key: 'practice' as const, label: '题库练习', icon: EditPen },
  { key: 'notebooks' as const, label: '我的练习册', icon: Notebook },
])
// 页签由路由派生，前进后退与页内切换一致。
const activeTab = computed<WorkspaceTab | ''>(() => {
  if (activeViewKey.value === 'knowledge-graph') return 'overview'
  if (activeViewKey.value.startsWith('practice-notebook')) return 'notebooks'
  if (activeViewKey.value === 'practice-records') return ''
  return activeViewKey.value === 'knowledge-learning' ? 'learning' : 'practice'
})
// 学习和做题承接考点，练习册入口默认展示全部。
function tabLocation(tab: WorkspaceTab) {
  const code = workspace.selectedCode || workspace.subjectCode
  if (tab === 'notebooks') return { path: '/practice-notebook' }
  if (tab === 'overview') return { path: '/knowledge-graph', query: code ? { code } : {} }
  return { path: '/question-bank', query: { mode: tab, ...(code ? { code } : {}) } }
}
// 考纲选择同步地址，子页面据此刷新正文和题量。
function chooseKnowledge(code: string): void {
  workspace.select(code)
  const path = activeViewKey.value === 'knowledge-graph' ? '/knowledge-graph' : '/question-bank'
  const mode = activeTab.value === 'practice' ? 'practice' : 'learning'
  void router.push({ path, query: { code, ...(path === '/question-bank' ? { mode } : {}) } })
}
// 章节单击即展开，箭头仍能单独控制分支。
function chooseTreeNode(node: SyllabusNode): void {
  treeRef.value?.getNode(node.code)?.expand()
  mobileTreeOpen.value = false
  chooseKnowledge(node.code)
}
// 改变科目不隐式过滤个人练习册。
function changeSubject(code: string): void {
  workspace.selectSubject(code)
  if (showTree.value) chooseKnowledge(code)
}
// 等待考试偏好确认后处理旧入口，避免在 ESAT 偏好恢复前按初始 TMUA 值跳转。
watch(
  () => [auth.activeExamType, route.fullPath] as const,
  async () => {
    const path = route.fullPath
    await auth.ensureMemberContext().catch(() => undefined)
    if (auth.activeExamType !== 'TMUA' || route.fullPath !== path) return
    if (
      route.name === 'knowledge-graph' ||
      (route.name === 'question-bank' &&
        ['learning', 'overview'].includes(String(route.query.mode)))
    ) {
      await router.replace({
        path: '/question-bank',
        query: { ...route.query, mode: 'practice' },
        hash: route.hash,
      })
    }
  },
  { immediate: true },
)
// 异步考纲就绪后恢复深链接和历史导航的选中范围。
watch(
  () => [route.name, route.query.code, workspace.syllabus] as const,
  () => {
    if (!showTree.value) return
    const code = typeof route.query.code === 'string' ? route.query.code : ''
    if (code) workspace.select(code)
  },
  { immediate: true },
)
// 跨章节跳转展开祖先，保留其他分支的展开状态。
watch(
  () => [
    workspace.selectedCode,
    workspace.subjectCode,
    workspace.syllabus,
    treeRef.value,
    treeCollapsed.value,
  ],
  async () => {
    await nextTick()
    const item = workspace.index.get(workspace.selectedCode)
    item?.parents.forEach((code) => treeRef.value?.getNode(code)?.expand())
    treeRef.value?.setCurrentKey(workspace.selectedCode)
    await nextTick()
    const scroll = treeScroll.value
    const row = scroll?.querySelector('.is-current > .el-tree-node__content')
    if (!scroll || !row || treeCollapsed.value) return
    const offset = row.getBoundingClientRect().top - scroll.getBoundingClientRect().top
    if (offset < 0 || offset + row.clientHeight > scroll.clientHeight)
      scroll.scrollTop += offset - (scroll.clientHeight - row.clientHeight) / 2
  },
  { immediate: true, flush: 'post' },
)
onMounted(async () => {
  await auth.ensureMemberContext().catch(() => undefined)
  await workspace.loadSyllabus().catch(() => undefined)
})
</script>

<style scoped>
.learning-workspace {
  min-height: 100dvh;
  min-width: var(--fluid-page-min-width);
  background: #f4f7fc;
}
.learning-shell {
  --color-ink: #172842;
  --color-ink-soft: #41536e;
  --color-ink-muted: #60718a;
  --color-line: #dfe6f1;
  --color-line-soft: #ebeff6;
  --color-surface-alt: #f6f8fc;
  --color-hover: #f3f7ff;
  --color-learning-blue: #2854d9;
  --workspace-height: clamp(540px, calc(100dvh - var(--nav-height) - 108px), 900px);
  width: var(--fluid-shell-width);
  margin-inline: auto;
  padding-bottom: 24px;
  color: var(--color-ink);
}
.learning-header,
.learning-tabs,
.learning-tabs-actions,
.learning-header a,
.learning-progress,
.learning-tree-heading,
.learning-tree-heading h2,
.learning-tree-hint {
  display: flex;
  align-items: center;
}
.learning-header {
  min-height: 84px;
  gap: 22px;
}
.learning-header h1 {
  margin: 0;
  padding-right: 22px;
  border-right: 1px solid #ced8e8;
  font-size: 24px;
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.learning-tabs {
  gap: 4px;
}
.learning-header a {
  gap: 8px;
  padding: 0 15px;
  min-height: 40px;
  border-radius: var(--radius-md);
  text-decoration: none;
  color: var(--color-ink-soft);
  font-size: 15px;
  font-weight: 550;
  white-space: nowrap;
}
.learning-header svg,
.learning-tree-heading h2 svg,
.learning-tree-hint svg {
  width: 18px;
  height: 18px;
  flex: none;
}
.learning-header a:hover {
  color: var(--color-learning-blue);
  background: #e9effb;
}
.learning-header a[aria-current] {
  color: #fff;
  background: var(--color-learning-blue);
  box-shadow: 0 3px 8px rgb(40 84 217 / 16%);
}
.learning-header a:focus-visible {
  outline: 2px solid var(--color-learning-blue);
  outline-offset: 3px;
}
.learning-tabs-actions {
  gap: 20px;
  margin-left: auto;
}
.learning-header .learning-records {
  padding-inline: 12px;
  font-size: 14px;
  border: 1px solid var(--color-line);
  background: var(--color-surface);
}
.learning-progress {
  gap: 8px;
  font-size: 13px;
  color: var(--color-ink-soft);
}
.learning-progress strong {
  margin-left: 6px;
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
}
.learning-progress svg,
.learning-tree-hint svg {
  color: #b97904;
}
.learning-progress :deep(.el-progress) {
  margin-top: 5px;
  --el-border-color-lighter: #dce4f1;
}
@media (prefers-reduced-motion: reduce) {
  .learning-shell :deep(.el-progress-bar__inner) {
    transition: none;
  }
}
.learning-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}
.learning-body.has-tree {
  grid-template-columns: clamp(238px, 17vw, 264px) minmax(0, 1fr);
}
.learning-body.tree-collapsed.has-tree {
  grid-template-columns: 48px minmax(0, 1fr);
}
.learning-tree,
.learning-content {
  min-width: 0;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: 16px;
  box-shadow: 0 4px 16px rgb(27 52 93 / 4%);
}
.learning-tree {
  position: sticky;
  top: calc(var(--nav-height) + 12px);
  display: flex;
  flex-direction: column;
  align-self: stretch;
  max-height: var(--workspace-height);
  min-height: 0;
  padding: 0 10px;
}
.learning-tree-heading {
  justify-content: space-between;
  gap: 10px;
  padding: 14px 4px 10px 10px;
  flex-shrink: 0;
}
.learning-tree-heading h2 {
  flex: none;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 650;
}
.learning-tree-heading h2 svg {
  color: var(--color-learning-blue);
}
.learning-tree-heading :deep(.app-button) {
  --app-button-color: var(--color-ink-muted);
}
.learning-tree-subject {
  margin: 0 6px 10px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-line-soft);
}
.learning-subject :deep(.el-select__wrapper) {
  min-height: 40px;
  background: var(--color-surface-alt);
  border-radius: var(--radius-md);
  font-weight: 600;
  --el-border-color: var(--color-line);
  --el-text-color-regular: var(--color-ink);
}
.learning-tree-scroll {
  min-height: 0;
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #cad4e5 transparent;
}
.learning-tree-scroll :deep(.el-tree) {
  --el-tree-node-hover-bg-color: var(--color-hover);
  --el-tree-expand-icon-color: #7789a4;
  color: var(--color-ink-soft);
}
.learning-tree-scroll :deep(.el-tree-node__content) {
  min-height: 42px;
  height: auto;
  padding-right: 4px;
  border-radius: var(--radius-md);
}
.learning-tree-scroll :deep(.el-tree-node.is-current > .el-tree-node__content) {
  background: var(--color-learning-blue-soft);
  color: var(--color-learning-blue);
  font-weight: 600;
}
.learning-tree-scroll :deep(.el-tree-node:focus-visible > .el-tree-node__content) {
  box-shadow: inset 0 0 0 2px var(--color-learning-blue);
}
.learning-tree-item {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  min-width: 0;
  font-size: 14px;
  line-height: 1.5;
}
.learning-tree-item.is-chapter {
  font-weight: 600;
}
.learning-tree-item > span:first-child {
  flex: 1;
  min-width: 0;
  padding-block: 8px;
  white-space: normal;
  overflow-wrap: anywhere;
}
.learning-tree-item :deep(.learning-light .el-icon) {
  font-size: 17px;
}
.learning-tree-hint {
  gap: 7px;
  flex-shrink: 0;
  font-size: 12px;
  color: var(--color-ink-muted);
  border-top: 1px solid var(--color-line-soft);
  padding: 15px 4px;
  margin: 8px 6px 0;
}
.learning-tree-state {
  padding: 16px 8px;
  color: var(--color-ink-muted);
  font-size: 13px;
}
.tree-collapsed .learning-tree {
  padding: 7px;
  align-self: start;
  border-radius: var(--radius-lg);
}
.tree-collapsed .learning-tree-heading {
  padding: 0;
  justify-content: center;
}
.learning-content {
  padding: 26px 28px;
}
.has-tree > .learning-content {
  align-self: stretch;
  min-height: 0;
}
.is-graph > .learning-content {
  height: var(--workspace-height);
  padding: 0;
}
@media (max-width: 860px) {
  .learning-workspace {
    min-width: 0;
  }
  .learning-shell {
    width: 100%;
    padding: 0 12px 20px;
    --workspace-height: auto;
  }
  .learning-header {
    flex-wrap: wrap;
    gap: 10px;
    padding-block: 14px;
  }
  .learning-header h1 {
    padding: 0;
    border: 0;
    font-size: 19px;
  }
  .learning-tabs {
    order: 1;
    width: 100%;
  }
  .learning-tabs a {
    flex: 1;
    justify-content: center;
    padding-inline: 4px;
    min-height: 44px;
    font-size: 14px;
  }
  .learning-tabs-actions {
    gap: 8px;
  }
  .learning-header .learning-records {
    font-size: 13px;
    padding-inline: 8px;
    gap: 4px;
  }
  .learning-progress {
    font-size: 12px;
  }
  .learning-body.has-tree,
  .learning-body.tree-collapsed.has-tree {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .learning-tree {
    position: static;
    height: min(480px, 65dvh);
    max-height: none;
  }
  .learning-tree-heading,
  .tree-collapsed .learning-tree-heading {
    padding: 4px 0 4px 6px;
    justify-content: space-between;
  }
  .learning-tree-heading :deep(.app-button.el-button),
  .learning-tree-item :deep(.learning-light .app-button) {
    --app-button-height: 44px;
  }
  .tree-collapsed .learning-tree {
    padding: 0 10px;
    height: auto;
  }
  .learning-tree-selection {
    margin-left: auto;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--color-learning-blue);
    font-size: 14px;
  }
  .learning-content {
    padding: 18px 16px;
  }
}
@media (max-width: 560px) {
  .learning-tabs svg,
  .learning-progress svg {
    display: none;
  }
  .learning-tabs a {
    font-size: 13px;
    white-space: normal;
    text-align: center;
  }
}
@media (max-width: 360px) {
  .learning-header:has(.guest-exams) h1 {
    font-size: 17px;
  }
  .learning-header:has(.guest-exams) .learning-records svg {
    display: none;
  }
  .learning-header:has(.guest-exams) .learning-tabs a {
    padding-inline: 2px;
    font-size: 12px;
  }
}
.learning-shell :deep(.app-button.el-button:where(.app-button--primary)) {
  --app-button-bg: #2854d9;
  --app-button-border: #2854d9;
  --app-button-hover-bg: #2149c1;
  --app-button-hover-border: #2149c1;
  --app-button-active-bg: #1b3fae;
  --app-button-active-border: #1b3fae;
}
.learning-shell :deep(.app-button.el-button.app-button--secondary:not(.app-button--icon-only)) {
  --app-button-border: #cedaff;
  --app-button-color: #2854d9;
  --app-button-hover-bg: #f3f6ff;
  --app-button-hover-border: #2854d9;
}
.learning-workspace :deep(.learning-light .app-button.el-button.app-button--secondary) {
  --app-button-color: #7a8798;
}
.learning-workspace :deep(.learning-light .app-button.el-button.app-button--secondary.is-lit) {
  --app-button-color: #e5a800;
}
.learning-workspace
  :deep(.learning-light .app-button.el-button.app-button--secondary.is-partial:not(.is-lit)) {
  --app-button-color: #a66a08;
}
</style>
