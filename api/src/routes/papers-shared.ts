// 汇总试卷子路由共用的参数解析、考纲同步与学生访问规则。
import { Router } from 'express'
import { Prisma } from '@prisma/client'
import { prisma } from '../services/prisma.js'
import { requireAuth } from '../middleware/auth.js'
import { requireAdmin } from '../middleware/admin.js'
import { success, fail } from '../utils/response.js'
import { syncPaperQuestions, getPaperQuestions, formatQuestionRow } from '../utils/questionSync.js'
import { parseJsonArray, parseJsonField } from '../utils/jsonField.js'
import { createNumericId } from '../utils/id.js'
import { checkMemberAccess, hasDiagnosticPaperAccess } from '../services/member.js'
import { formatSyllabusLabel, readSyllabusLabels } from '../utils/syllabusLabels.js'
import {
  EXAM_TYPE,
  QUESTION_BANK_PAPER_TYPES,
  REAL_PAPER_TYPES,
  USER_ROLE,
  isExamType,
  isPaperType,
  isRealPaperType,
  normalizePaperType,
  paperTypeWhereValues,
} from '../constants/domain.js'


export type RawSyllabusNode = {
  code?: unknown
  en_label?: unknown
  cn_label?: unknown
  children?: unknown
}

export type FlatSyllabusNode = {
  code: string
  enLabel: string
  cnLabel: string
  parentCode: string | null
  order: number
}

// 不读取 solution；内容中的嵌套扩展仍经白名单过滤，禁止将任意上传字段下发。
export const attemptQuestionSelect = {
  id: true,
  uniqueCode: true,
  sourceQuestionCode: true,
  paperId: true,
  examType: true,
  number: true,
  moduleCode: true,
  moduleOrder: true,
  moduleQuestionNumber: true,
  title: true,
  content: true,
  subject: true,
  subjectCode: true,
  questionType: true,
  difficulty: true,
  topic: true,
  topicCode: true,
  knowledgePoints: true,
  meta: true,
} satisfies Prisma.QuestionSelect

// 试卷筛选只传递非空难度值，缺失值统一视为不限制难度。
export function levelOf(d: string | null | undefined): string | null {
  return typeof d === 'string' && d ? d : null
}

// 考纲导入兼容旧字符串 JSON，解析失败时明确拒绝继续同步。
export function parseSyllabusJson(input: unknown): unknown {
  if (typeof input !== 'string') return input
  try {
    return JSON.parse(input)
  } catch {
    throw new Error('考纲 JSON 格式不正确')
  }
}

// 兼容既有考纲导入容器，统一提取节点树供后续结构校验。
export function getSyllabusRoots(input: unknown): RawSyllabusNode[] {
  if (Array.isArray(input)) return input as RawSyllabusNode[]
  if (!input || typeof input !== 'object') throw new Error('考纲内容必须是树形 JSON')
  const obj = input as Record<string, unknown>
  if (Array.isArray(obj.nodes)) return obj.nodes as RawSyllabusNode[]
  if (Array.isArray(obj.syllabus)) return obj.syllabus as RawSyllabusNode[]
  if (Array.isArray(obj.tree)) return obj.tree as RawSyllabusNode[]
  if (Array.isArray(obj.children)) return obj.children as RawSyllabusNode[]
  if ('code' in obj && ('en_label' in obj || 'cn_label' in obj)) {
    return [obj as RawSyllabusNode]
  }
  throw new Error('考纲内容缺少节点数组')
}

// 将考纲树展开为保留父子关系和同级顺序的记录，供事务同步使用。
export function normalizeSyllabusNodes(input: unknown): FlatSyllabusNode[] {
  const roots = getSyllabusRoots(input)
  const flat: FlatSyllabusNode[] = []
  const seen = new Set<string>()

  // 递归校验节点编码唯一性及子节点结构，避免导入后出现歧义映射。
  function visit(node: RawSyllabusNode, parentCode: string | null, order: number): void {
    const code = typeof node.code === 'string' ? node.code.trim() : ''
    const { enLabel, cnLabel } = readSyllabusLabels(node)
    if (!code) throw new Error('考纲节点必须包含 code')
    if (seen.has(code)) throw new Error(`考纲节点编码重复：${code}`)
    seen.add(code)
    flat.push({ code, enLabel, cnLabel, parentCode, order })

    if (node.children === undefined) return
    if (!Array.isArray(node.children)) throw new Error(`节点 ${code} 的 children 必须是数组`)
    node.children.forEach((child, index) => visit(child as RawSyllabusNode, code, index))
  }

  roots.forEach((node, index) => visit(node, null, index))
  if (!flat.length) throw new Error('考纲至少需要一个节点')
  return flat
}

// 旧 JSON 字段解析失败时返回空值，由调用入口决定缺省展示或拒绝请求。
export function safeParseJson(value: unknown): unknown {
  return parseJsonField<unknown>(value, null)
}

// 列表分页参数使用正整数默认值，并按接口上限限制查询规模。
export function parsePositiveInt(value: unknown, fallback: number, max?: number): number {
  const parsed = Number.parseInt(String(value ?? ''), 10)
  const safeValue = Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
  return max ? Math.min(safeValue, max) : safeValue

}

// 学生作答数据不得提前下发正确答案或题目解析，完整结构仅供管理员预览和交卷后报告使用。
export function formatQuestionForAttempt(row: any): Record<string, any> {
  const question = formatQuestionRow({
    ...row,
    solution: { answer: [] },
  })
  const contentBlocks: Array<Record<string, unknown>> = Array.isArray(question.content_blocks)
    ? question.content_blocks.flatMap((block: any): Array<Record<string, unknown>> => {
        if (block?.type === 'paragraph' && typeof block.text === 'string') {
          return [{
            type: 'paragraph',
            text: block.text,
            ...(block.align === 'center' ? { align: 'center' } : {}),
            ...(block.inline === true ? { inline: true } : {}),
          }]
        }
        if (block?.type === 'image_ref' && typeof block.image_id === 'string') {
          return [{
            type: 'image_ref',
            image_id: block.image_id,
            ...(typeof block.alt === 'string' ? { alt: block.alt } : {}),
          }]
        }
        return []
      })
    : []
  const options = Array.isArray(question.options)
    ? question.options.map((option: any) => ({
        label: typeof option?.label === 'string' ? option.label : '',
        text: typeof option?.text === 'string' ? option.text : '',
        ...(typeof option?.image_id === 'string' ? { image_id: option.image_id } : {}),
      }))
    : []
  const images: Array<Record<string, unknown>> = Array.isArray(question.images)
    ? question.images.flatMap((image: any): Array<Record<string, unknown>> => {
        if (image?.type === 'svg' && typeof image.svg === 'string') {
          return [{
            id: String(image.id || ''),
            type: 'svg',
            svg: image.svg,
            alt: typeof image.alt === 'string' ? image.alt : '',
          }]
        }
        if (image?.type === 'image' && typeof image.src === 'string') {
          return [{
            id: String(image.id || ''),
            type: 'image',
            src: image.src,
            alt: typeof image.alt === 'string' ? image.alt : '',
          }]
        }
        return []
      })
    : []
  const knowledgePoints = Array.isArray(question.knowledge_points)
    ? question.knowledge_points.map((point: any) => ({
        code: typeof point?.code === 'string' ? point.code : '',
        label: typeof point?.label === 'string'
          ? point.label
          : typeof point?.name === 'string'
            ? point.name
            : '',
        ...(typeof point?.role === 'string'
          ? { role: point.role }
          : typeof point?.is_primary === 'boolean'
            ? { role: point.is_primary ? 'primary' : 'secondary' }
            : {}),
      }))
    : []
  return {
    ...(row.content?.cn ? { localizations: Object.fromEntries(['cn', 'en'].map(key => {
      const safe = formatQuestionForAttempt({ ...row, title: row.content[key].title, content: row.content[key] })
      return [key, { title: safe.title, content_blocks: safe.content_blocks, options: safe.options, images: safe.images }]
    })) } : {}),
    id: question.id,
    uniqueCode: question.uniqueCode,
    code: question.code,
    number: question.number,
    module_code: question.module_code,
    module_order: question.module_order,
    module_question_number: question.module_question_number,
    title: question.title,
    content_blocks: contentBlocks,
    options,
    images,
    examType: question.examType,
    source_examType: question.source_examType,
    year: question.year,
    question_type: question.question_type,
    difficulty: question.difficulty,
    subject: question.subject,
    subject_code: question.subject_code,
    topic: question.topic,
    topic_code: question.topic_code,
    knowledge_points: knowledgePoints,
  }
}

// 真题卷允许免费/会员直接访问，并保留已创建 attempt 的继续作答权限；题库卷仍走次数额度。
export async function hasStudentPaperEntitlement(
  userId: string,
  paper: { id?: string; paperType: string; examType: string; accessTier?: string | null },
  questionCount: number,
): Promise<boolean> {
  const normalizedPaperType = normalizePaperType(paper.paperType)
  if (isRealPaperType(normalizedPaperType)) {
    if (await hasDiagnosticPaperAccess(userId, paper)) return true
    if (!paper.id) return false
    const activeAttempt = await prisma.examRecord.findFirst({
      where: { userId, paperId: paper.id, status: 'in_progress' },
      select: { id: true },
    })
    return Boolean(activeAttempt)
  }
  const action = QUESTION_BANK_PAPER_TYPES.includes(normalizedPaperType as any)
    ? 'question-bank'
    : null
  if (!action) return false

  const entitlement = await checkMemberAccess(
    userId,
    action,
    paper.examType,
    Math.max(1, questionCount),
  )
  return entitlement.allowed
}

// 启用考纲前核对独立题目的分类引用，再在同一事务中同步节点与题目标签。
export async function applySyllabusToTree(syllabus: { id: string; examType: string; sourceJson: unknown }) {
  const content = parseSyllabusJson(syllabus.sourceJson)
  const nodes = normalizeSyllabusNodes(content)
  const nodeDefinitionMap = new Map(nodes.map((node) => [node.code, node]))
  // 分类归属沿考纲 code 父链判断，名称调整不会改变原有映射身份。
  const hasAncestor = (nodeCode: string, ancestorCode: string): boolean => {
    let current = nodeDefinitionMap.get(nodeCode)
    const visited = new Set<string>()
    while (current?.parentCode && !visited.has(current.code)) {
      if (current.parentCode === ancestorCode) return true
      visited.add(current.code)
      current = nodeDefinitionMap.get(current.parentCode)
    }
    return false
  }

  await prisma.$transaction(async (tx) => {
    const standaloneQuestions = await tx.question.findMany({
      where: { paperId: null, examType: syllabus.examType },
      select: {
        id: true,
        sourceQuestionCode: true,
        subject: true,
        subjectCode: true,
        topic: true,
        topicCode: true,
        knowledgePoints: true,
      },
    })
    const questionClassifications = standaloneQuestions.map((question) => {
      const subjectNode = question.subjectCode ? nodeDefinitionMap.get(question.subjectCode) : null
      const topicNode = question.topicCode ? nodeDefinitionMap.get(question.topicCode) : null
      if (!subjectNode) {
        throw new Error(`新考纲不再匹配题目 ${question.sourceQuestionCode || question.id} 的学科节点`)
      }
      if (!topicNode || !question.subjectCode || !hasAncestor(topicNode.code, question.subjectCode)) {
        throw new Error(`新考纲不再匹配题目 ${question.sourceQuestionCode || question.id} 的主题节点`)
      }
      const points = parseJsonArray<
        Record<string, unknown> & { code?: unknown; label?: unknown; role?: unknown }
      >(question.knowledgePoints)
      let knowledgePointLabelChanged = false
      const syncedPoints = points.map((point) => {
        const code = typeof point.code === 'string' ? point.code : ''
        const node = nodeDefinitionMap.get(code)
        if (!node || !question.topicCode || !hasAncestor(code, question.topicCode)) {
          throw new Error(`新考纲不再匹配题目 ${question.sourceQuestionCode || question.id} 的知识点 ${code}`)
        }
        const nodeLabel = formatSyllabusLabel(node)
        if (point.label !== nodeLabel) knowledgePointLabelChanged = true
        return {
          ...point,
          label: nodeLabel,
        }
      })
      const subjectLabel = formatSyllabusLabel(subjectNode)
      const topicLabel = formatSyllabusLabel(topicNode)
      return {
        questionId: question.id,
        subjectLabel,
        topicLabel,
        syncedPoints,
        labelChanged:
          question.subject !== subjectLabel
          || question.topic !== topicLabel
          || knowledgePointLabelChanged,
        links: syncedPoints.map((point) => ({
          questionId: question.id,
          code: typeof point.code === 'string' ? point.code : '',
          role: point.role === 'secondary' ? 'secondary' : 'primary',
        })),
      }
    })
    const linkSnapshots = questionClassifications.flatMap((classification) => classification.links)
    const previousNodes = await tx.syllabusNode.findMany({
      where: { examType: syllabus.examType },
      select: { id: true },
    })

    // 正式考纲和历史版本永久保留；切换版本时只更新启用状态，不删除 Syllabus 或 sourceJson。
    await tx.syllabus.updateMany({
      where: { examType: syllabus.examType },
      data: { isActive: false },
    })
    await tx.syllabus.update({
      where: { id: syllabus.id },
      data: { isActive: true },
    })
    // 节点 code 是分类身份；考纲换名时同步题目中的冗余展示文案，不改变题目归属。
    for (const classification of questionClassifications) {
      if (!classification.labelChanged) continue
      await tx.question.update({
        where: { id: classification.questionId },
        data: {
          subject: classification.subjectLabel,
          topic: classification.topicLabel,
          knowledgePoints: classification.syncedPoints as Prisma.InputJsonValue,
        },
      })
    }
    if (previousNodes.length) {
      await tx.questionKnowledgePoint.deleteMany({
        where: { syllabusNodeId: { in: previousNodes.map((node) => node.id) } },
      })
    }
    await tx.syllabusNode.deleteMany({ where: { examType: syllabus.examType } })
    await tx.syllabusNode.createMany({
      data: nodes.map((node) => ({
        code: node.code,
        enLabel: node.enLabel,
        cnLabel: node.cnLabel,
        examType: syllabus.examType,
        parentCode: node.parentCode,
        order: node.order,
      })),
    })
    if (linkSnapshots.length) {
      const createdNodes = await tx.syllabusNode.findMany({
        where: { examType: syllabus.examType },
        select: { id: true, code: true },
      })
      const createdNodeMap = new Map(createdNodes.map((node) => [node.code, node.id]))
      await tx.questionKnowledgePoint.createMany({
        data: linkSnapshots.map((link) => ({
          questionId: link.questionId,
          syllabusNodeId: createdNodeMap.get(link.code)!,
          role: link.role,
        })),
      })
    }
  })
}
