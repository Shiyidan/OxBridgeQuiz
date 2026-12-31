// TMUA 以整场考试为范围。数学两科共用逐项核对过的数学关系，另补逻辑、证明和跨科应用。
import { maths1KnowledgeGraph } from './maths1'
import { maths2KnowledgeGraph } from './maths2'
import { maths1Overview } from './maths1Overview'
import { maths2Overview } from './maths2Overview'
import { createGraphOverview } from './overview'
import { tmuaLink, tmuaMathLinks, tmuaReasoning } from './tmuaRelations'
import type { KnowledgeGraph, KnowledgeGraphChapter, KnowledgeGraphNode } from './types'

export const tmuaSubjects = [
  { code: '210000', title: '数学1', shortTitleEn: 'Maths 1' },
  { code: '220000', title: '数学2', shortTitleEn: 'Maths 2' },
  { code: '230000', title: '逻辑与证明', shortTitleEn: 'Logic & Proof' },
] as const

// 对应章节中知识点顺序、中英文名称均一致。明确列出章节映射，不用标题相似度推测跨考试关系。
const chapters = new Map([
  ['110100', '211000'],
  ['110200', '212000'],
  ['110300', '213000'],
  ['110400', '214000'],
  ['110500', '215000'],
  ['110600', '216000'],
  ['110700', '217000'],
  ['120100', '221000'],
  ['120200', '222000'],
  ['120300', '223000'],
  ['120400', '224000'],
  ['120500', '225000'],
  ['120600', '226000'],
  ['120700', '227000'],
  ['120800', '228000'],
])

// 相同数学方法保留在各自考试的独立编号下，点亮和练习请求始终使用 TMUA 编号。
function mathGraph(math: KnowledgeGraph, subjectCode: string): KnowledgeGraph {
  const codes = new Map(
    math.nodes.map((node) => [
      node.code,
      chapters.get(node.chapterCode)!.slice(0, 4) + node.code.slice(-2),
    ]),
  )
  return {
    examType: 'TMUA',
    subjectCode,
    title: tmuaSubjects.find((item) => item.code === subjectCode)!.title,
    version: 1,
    chapters: math.chapters.map((chapter) => ({ ...chapter, code: chapters.get(chapter.code)! })),
    nodes: math.nodes.map((node) => ({
      ...node,
      code: codes.get(node.code)!,
      chapterCode: chapters.get(node.chapterCode)!,
    })),
    relations: math.relations.map((edge) =>
      tmuaLink(codes.get(edge.source)!, codes.get(edge.target)!, edge.type, edge.explanation),
    ),
  }
}

const logicChapters: KnowledgeGraphChapter[] = [
  { code: '231000', title: '论证逻辑', titleEn: 'The Logic of Arguments' },
  { code: '232000', title: '数学证明', titleEn: 'Mathematical Proof' },
  { code: '233000', title: '证明错误识别', titleEn: 'Identifying Errors in Proofs' },
]
const logicNodes: KnowledgeGraphNode[] = [
  {
    code: '231001',
    title: '数学逻辑基础',
    titleEn: 'Mathematical logic basics',
    chapterCode: '231000',
  },
  {
    code: '231002',
    title: '必要条件与充分条件',
    titleEn: 'Necessary and sufficient conditions',
    chapterCode: '231000',
  },
  { code: '231003', title: '量词', titleEn: 'Quantifiers', chapterCode: '231000' },
  { code: '231004', title: '命题否定', titleEn: 'Negation of statements', chapterCode: '231000' },
  { code: '232001', title: '证明方法', titleEn: 'Proof techniques', chapterCode: '232000' },
  { code: '232002', title: '推理演绎', titleEn: 'Deduce implications', chapterCode: '232000' },
  {
    code: '232003',
    title: '归纳猜想与证明',
    titleEn: 'Conjectures from small cases',
    chapterCode: '232000',
  },
  { code: '232004', title: '证明步骤排序', titleEn: 'Proof sequencing', chapterCode: '232000' },
  {
    code: '232005',
    title: '复杂推理链',
    titleEn: 'Sophisticated reasoning chains',
    chapterCode: '232000',
  },
  {
    code: '233001',
    title: '识别证明错误',
    titleEn: 'Identify proof errors',
    chapterCode: '233000',
  },
  {
    code: '233002',
    title: '常见数学谬误',
    titleEn: 'Common mathematical fallacies',
    chapterCode: '233000',
  },
]

const first = mathGraph(maths1KnowledgeGraph, '210000')
const second = mathGraph(maths2KnowledgeGraph, '220000')
const logic: KnowledgeGraph = {
  examType: 'TMUA',
  subjectCode: '230000',
  title: '逻辑与证明',
  version: 1,
  chapters: logicChapters,
  nodes: logicNodes,
  relations: tmuaReasoning.filter(
    (edge) => edge.source.startsWith('23') && edge.target.startsWith('23'),
  ),
}

export const tmuaKnowledgeGraph: KnowledgeGraph = {
  examType: 'TMUA',
  subjectCode: '200000',
  title: 'TMUA',
  version: 1,
  chapters: [...first.chapters, ...second.chapters, ...logicChapters],
  nodes: [...first.nodes, ...second.nodes, ...logicNodes],
  relations: [...first.relations, ...second.relations, ...tmuaMathLinks, ...tmuaReasoning],
}

// 窄屏先展示各范围内相连的代表点，其余核心点在方法层随原有关系展开。
export const tmuaCompactCore: Record<string, string[]> = {
  '200000': ['215010', '214016', '214008', '221003', '221005', '233001', '231002', '231004'],
  '210000': ['214007', '214010', '214015', '214016', '215007', '215010', '216003', '217003'],
  '220000': ['221003', '223002', '224006', '226003', '227001', '228005', '228006', '228007'],
  '230000': ['231001', '231002', '231003', '231004', '232001', '232002', '233001', '233002'],
}

// 主图只选实际存在的边。缩放后才展开更多直接联系，省略中间点时不补捷径。
const overview = createGraphOverview({
  coreCodes: [
    '215007',
    '215010',
    '214010',
    '212006',
    '214016',
    '214008',
    '214015',
    '221003',
    '228007',
    '221005',
    '226003',
    '228005',
    '231002',
    '231004',
    '233001',
    '232001',
  ],
  corePairs: [
    ['215007', '215010'],
    ['215010', '214010'],
    ['214010', '214015'],
    ['215010', '214016'],
    ['212006', '215007'],
    ['212006', '214016'],
    ['214016', '214008'],
    ['214008', '214015'],
    ['214016', '221003'],
    ['214016', '231002'],
    ['214008', '231002'],
    ['214015', '228007'],
    ['228007', '221005'],
    ['221003', '221005'],
    ['221003', '226003'],
    ['221003', '231002'],
    ['221005', '226003'],
    ['226003', '228005'],
    ['228005', '233001'],
    ['221005', '233001'],
    ['221005', '231004'],
    ['231002', '231004'],
    ['231002', '233001'],
    ['231004', '232001'],
    ['233001', '232001'],
  ],
  methodCodes: [
    '211002',
    '212003',
    '212007',
    '212009',
    '212012',
    '213004',
    '213009',
    '213010',
    '213011',
    '214005',
    '214006',
    '214007',
    '214011',
    '214014',
    '214017',
    '214019',
    '215009',
    '215014',
    '215017',
    '215018',
    '216003',
    '217003',
    '217007',
    '221001',
    '221004',
    '221006',
    '221007',
    '222001',
    '222003',
    '223001',
    '223002',
    '224004',
    '224006',
    '225001',
    '226001',
    '227001',
    '227003',
    '228006',
    '231001',
    '231003',
    '232002',
    '232003',
    '232005',
    '233002',
  ],
  chapterCoreCodes: {},
})

const logicOverview = createGraphOverview({
  coreCodes: logicNodes.map((node) => node.code),
  methodCodes: [],
  corePairs: logic.relations.map((edge) => [edge.source, edge.target]),
  chapterCoreCodes: {
    '231000': ['231001', '231002', '231003', '231004'],
    '232000': ['232001', '232002', '232003', '232004', '232005'],
    '233000': ['233001', '233002'],
  },
})

// 各数学科保留独立的章节骨干。沿用相同内容的层级，转换过程只映射已核对的编号。
function mathLevels(math: KnowledgeGraph, mapped: KnowledgeGraph, source: typeof maths1Overview) {
  const pairs = mapped.nodes.map((node, index) => [node, math.nodes[index]!] as const)
  const coreCodes = pairs
    .filter(([, node]) => source.nodeDetailLevel(node.code) === 0)
    .map(([node]) => node.code)
  const methodCodes = pairs
    .filter(([, node]) => source.nodeDetailLevel(node.code) === 1)
    .map(([node]) => node.code)
  const chapterCoreCodes = Object.fromEntries(
    math.chapters.map((chapter) => {
      const { nodeLevels } = source.scopeDetailLevels(math.nodes, math.relations, chapter.code)
      return [
        chapters.get(chapter.code)!,
        pairs
          .filter(
            ([, node]) => node.chapterCode === chapter.code && nodeLevels.get(node.code) === 0,
          )
          .map(([node]) => node.code),
      ]
    }),
  )
  return createGraphOverview({
    coreCodes,
    methodCodes,
    chapterCoreCodes,
    corePairs: mapped.relations.flatMap((edge, i) => {
      const original = math.relations[i]!
      return source.edgeDetailLevel(original.source, original.target) === 0
        ? [[edge.source, edge.target] as const]
        : []
    }),
  })
}

export const tmuaDefinitions = [
  { graph: tmuaKnowledgeGraph, overview },
  { graph: first, overview: mathLevels(maths1KnowledgeGraph, first, maths1Overview) },
  { graph: second, overview: mathLevels(maths2KnowledgeGraph, second, maths2Overview) },
  { graph: logic, overview: logicOverview },
] as const
