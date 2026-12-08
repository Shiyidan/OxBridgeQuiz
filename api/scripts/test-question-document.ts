// 纯内存回归覆盖新文档往返、历史内容迁移、冲突拦截与作答嵌套白名单。
import assert from 'node:assert/strict'
import { buildQuestionStorage, canonicalQuestionToInput, formatQuestionDocument, getQuestionAnswer, resolveQuestionLanguage, solutionToLearningAnalysis } from '../src/utils/questionDocument.js'
import { formatQuestionRow } from '../src/utils/questionSync.js'
import { formatQuestionForAttempt, attemptQuestionSelect } from '../src/routes/papers-shared.js'
import { migrateQuestionContent, verifyQuestionContent } from './lib/questionContentMigration.js'

const legacy = {
  id: 'stable-id', uniqueCode: 'stable-code', sourceQuestionCode: 'source-code',
  paperId: 'paper', title: 'Find x.', examType: 'ESAT', number: 20,
  moduleCode: 'physics', moduleOrder: 2, moduleQuestionNumber: 1,
  questionType: 'single_choice', difficulty: 'easy', subject: 'Physics', subjectCode: 'physics',
  knowledgePoints: [{ code: 'p1', label: 'Force' }], syllabusPoints: [{ code: 'p1', label: 'Force' }],
  options: [{ label: 'A', text: '1', secret: 'SECRET' }], answer: ['A'],
  meta: {
    code: 'source-code', source_examType: 'ENGAA', year: 2023, extension: { original: true },
    content_blocks: [{ type: 'paragraph', text: 'Find x.', inline: true, answer: 'SECRET' }],
    images: [{ id: 'f', type: 'svg', svg: '<svg/>', explanation: 'SECRET' }],
    learning_analysis: { correct_solution: 'SECRET', exam_focus: 'Force', review_guidance: 'Review', common_error_causes: ['Units'], custom: ['preserve'] },
  },
  updatedAt: new Date('2020-01-01T00:00:00Z'), content: null, solution: null,
}
const migrated = migrateQuestionContent(legacy)
const row = { ...legacy, ...migrated }
verifyQuestionContent(legacy, row)
assert.deepEqual(migrateQuestionContent(row), migrated)
assert.deepEqual(migrated.meta.extension, legacy.meta.extension)
assert.deepEqual(migrated.meta.source, { questionCode: 'source-code', examType: 'ENGAA', year: 2023 })
assert.equal(Object.hasOwn(migrated.meta, 'content_blocks'), false)
assert.equal(Object.hasOwn(migrated.meta, 'learning_analysis'), false)
assert.deepEqual(formatQuestionRow(row).learning_analysis, legacy.meta.learning_analysis)
const document = formatQuestionDocument(row)
assert.equal(document.code, legacy.uniqueCode)
assert.equal(document.meta.moduleQuestionNumber, 1)
assert.deepEqual(buildQuestionStorage(canonicalQuestionToInput(document)), { ...migrated, meta: { ...migrated.meta, revision: null } })
assert.deepEqual(getQuestionAnswer(row), ['A'])
assert.throws(() => getQuestionAnswer({ solution: {} }))
assert.throws(() => migrateQuestionContent({ ...legacy, content: { blocks: [] } }), /冲突/)
assert.throws(() => migrateQuestionContent({ ...legacy, syllabusPoints: [{ code: 'lost', label: 'Unknown' }] }), /未被/)
assert.throws(() => verifyQuestionContent(legacy, { ...row, updatedAt: new Date() }), /updatedAt/)
const safe = formatQuestionForAttempt(row)
assert.equal(JSON.stringify(safe).includes('SECRET'), false)
assert.equal(Object.hasOwn(safe, 'answer'), false)
assert.equal(Object.hasOwn(safe, 'learning_analysis'), false)
assert.equal(Object.hasOwn(attemptQuestionSelect, 'solution'), false)
assert.equal(safe.content_blocks[0]!.inline, true)

// 双语题保持英文完整题面和中文解析，展示投影不得改写原文或提前泄漏答案。
const bilingual = {
  ...row,
  title: '索引标题',
  content: {
    en: {
      title: 'Find the charge.',
      blocks: [{ type: 'paragraph', text: 'A kettle uses 150 W.', inline: true, answer: 'SECRET' }, { type: 'image_ref', image_id: 'circuit' }],
      options: [{ label: 'A', text: '15000 C', explanation: 'SECRET' }, { label: 'B', text: '250 C' }],
      images: [{ id: 'circuit', type: 'svg', svg: '<svg/>', alt: 'Circuit', answer: 'SECRET' }],
    },
    cn: { title: '求电荷量。', blocks: [{ type: 'paragraph', text: '中文题干' }], options: [], images: [] },
    original: { blocks: [{ type: 'paragraph', text: 'Original stem' }], options: [], images: [] },
  },
  solution: {
    answer: ['A'],
    cn: { correctSolution: '先求电流，再求电荷量。', commonErrorCauses: ['分钟应换算为秒。'], reviewGuidance: '核对单位。' },
    en: { correctSolution: 'Find current, then charge.' },
    original: { correctSolution: 'Original solution' },
  },
}
const beforeProjection = structuredClone(bilingual)
const bilingualDisplay = formatQuestionRow(bilingual)
assert.equal(bilingualDisplay.title, 'Find the charge.')
assert.deepEqual(bilingualDisplay.content_blocks, bilingual.content.en.blocks)
assert.deepEqual(bilingualDisplay.options, bilingual.content.en.options)
assert.deepEqual(bilingualDisplay.images, bilingual.content.en.images)
assert.deepEqual(bilingualDisplay.learning_analysis, {
  correct_solution: '先求电流，再求电荷量。', common_error_causes: ['分钟应换算为秒。'], review_guidance: '核对单位。',
})
assert.deepEqual(solutionToLearningAnalysis(resolveQuestionLanguage(bilingual.solution, 'solution')), bilingualDisplay.learning_analysis)
// 合并后的双语入口可显式覆盖默认显示；完整语言数据供题卡切换，旧学习页面保持原有默认值。
for (const language of ['cn', 'en'] as const) {
  const localized = formatQuestionRow(bilingual, language)
  assert.equal(localized.title, bilingual.content[language].title)
  assert.deepEqual(localized.content_blocks, bilingual.content[language].blocks)
  assert.equal(localized.learning_analysis.correct_solution, bilingual.solution[language].correctSolution)
  assert.deepEqual(localized.learning_analysis, bilingualDisplay.localizations[language].learning_analysis)
  assert.deepEqual(localized.answer, ['A'])
}
const bilingualAttempt = formatQuestionForAttempt(bilingual)
assert.equal(bilingualAttempt.options.length, 2)
assert.equal(bilingualAttempt.content_blocks.length, 2)
assert.equal(bilingualAttempt.images.length, 1)
assert.equal(JSON.stringify(bilingualAttempt).includes('SECRET'), false)
assert.equal(Object.hasOwn(bilingualAttempt, 'answer'), false)
assert.equal(Object.hasOwn(bilingualAttempt, 'learning_analysis'), false)
assert.equal(Object.hasOwn(bilingualAttempt, 'cn'), false)
assert.deepEqual(getQuestionAnswer(bilingual), ['A'])
assert.deepEqual(bilingual, beforeProjection)
assert.deepEqual(formatQuestionDocument(bilingual).solution, bilingual.solution)
assert.deepEqual(resolveQuestionLanguage({ en: {}, original: bilingual.content.original, cn: bilingual.content.cn }, 'content'), bilingual.content.original)
assert.deepEqual(resolveQuestionLanguage({ cn: bilingual.content.cn }, 'content'), bilingual.content.cn)
assert.deepEqual(resolveQuestionLanguage({ answer: ['A'], cn: {}, original: bilingual.solution.original, en: bilingual.solution.en }, 'solution'), { answer: ['A'], ...bilingual.solution.original })
assert.deepEqual(resolveQuestionLanguage({ answer: ['A'], en: bilingual.solution.en }, 'solution'), { answer: ['A'], ...bilingual.solution.en })
console.log('question document: lossless migration, canonical roundtrip, bilingual display, grading and safe projection passed')
