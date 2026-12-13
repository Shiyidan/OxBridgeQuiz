<!-- 访客学习平台的知识关联图，复用正式图谱的布局和点选交互。 -->
<script setup lang="ts">
import { computed } from 'vue'
import KnowledgeGraphCanvas, {
  type GraphVisualEdge,
  type GraphVisualNode,
} from '@/components/knowledge/KnowledgeGraphCanvas.vue'
import { t, useSiteLocale } from '@/locales'
import type { LearningSubject } from '../home/homeLearningSubjects'

const props = defineProps<{ subject: LearningSubject }>()
const selected = defineModel<string>({ required: true })
const { isEnglish } = useSiteLocale()

// 访客没有个人学习进度，悬浮时展示知识点和所属主题。
const nodes = computed<GraphVisualNode[]>(() =>
  props.subject.points.map((point) => {
    const name = isEnglish.value ? point.titleEn : point.title
    const parent = point.parent
      ? isEnglish.value
        ? point.parent.titleEn
        : point.parent.title
      : t(props.subject.label)
    return {
      id: point.code,
      name,
      alternateName: isEnglish.value ? point.title : point.titleEn,
      selected: point.code === selected.value,
      tooltip: [parent, name].join('\n'),
    }
  }),
)

// 讲义的主题、关联考点、解题细节按上下级连接，不引入额外的装饰连线。
const edges = computed<GraphVisualEdge[]>(() =>
  props.subject.points.flatMap(({ code, parent }) =>
    parent ? [{ id: code, source: parent.code, target: code }] : [],
  ),
)
</script>

<template>
  <KnowledgeGraphCanvas
    class="topic-map"
    embedded
    :nodes="nodes"
    :edges="edges"
    :overview="false"
    :progressive="false"
    :description="t('知识图谱') + ' · ' + t(subject.label)"
    @select="selected = $event"
  />
</template>

<style scoped>
.topic-map {
  min-height: clamp(460px, 36vw, 550px);
  border-right: 1px solid var(--color-line);
}
@media (max-width: 860px) {
  .topic-map {
    min-height: 0;
    grid-template-rows: 448px;
    border-right: none;
    border-bottom: 1px solid var(--color-line);
  }
  .topic-map:lang(en) {
    grid-template-rows: 555px;
  }
}
@media (max-width: 359px) {
  .topic-map {
    grid-template-rows: 490px;
  }
  .topic-map:lang(en) {
    grid-template-rows: 650px;
  }
}
</style>
