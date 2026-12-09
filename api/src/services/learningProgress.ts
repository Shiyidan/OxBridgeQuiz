// 知识图谱练习进度：按当前账号已交卷的题库作答汇总，各知识点内按题目去重。
import { prisma } from './prisma.js'
import { ANSWER_RECORD_STATE, EXAM_RECORD_STATUS, QUESTION_BANK_PAPER_TYPES } from '../constants/domain.js'

// 同一题在知识点及各级章节内均只计一次；归档题保留已完成的历史贡献。
export async function getCompletedQuestionCounts(userId: string, examType: string) {
  const [nodes, links] = await Promise.all([
    prisma.syllabusNode.findMany({
      where: { examType },
      select: { id: true, code: true, parentCode: true },
      orderBy: { code: 'asc' },
    }),
    prisma.questionKnowledgePoint.findMany({
      where: {
        syllabusNode: { examType },
        question: {
          examType,
          paperId: null,
          answerRecords: {
            some: {
              answerState: ANSWER_RECORD_STATE.ANSWERED,
              selectedAnswer: { not: null },
              NOT: { selectedAnswer: '' },
              examRecord: {
                userId,
                examType,
                status: EXAM_RECORD_STATUS.SUBMITTED,
                paper: { paperType: { in: [...QUESTION_BANK_PAPER_TYPES] } },
              },
            },
          },
        },
      },
      select: { questionId: true, syllabusNodeId: true },
    }),
  ])
  const byId = new Map(nodes.map(node => [node.id, node]))
  const byCode = new Map(nodes.map(node => [node.code, node]))
  const completed = new Map(nodes.map(node => [node.code, new Set<string>()]))
  for (const link of links) {
    let node = byId.get(link.syllabusNodeId)
    while (node) {
      completed.get(node.code)!.add(link.questionId)
      node = node.parentCode ? byCode.get(node.parentCode) : undefined
    }
  }
  return Object.fromEntries(nodes.map(node => [node.code, completed.get(node.code)!.size]))
}
