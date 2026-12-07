// 双语题目回归：文档往返、翻译约束、两种语言作答过滤及有历史记录时的原位回填。
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { validateQuestionLocalization, validateTranslationCopy, questionSolution, repairQuestionTranslationText } from '../src/utils/questionLocalization.js'
import { buildQuestionStorage, canonicalQuestionToInput, formatQuestionDocument, getQuestionAnswer } from '../src/utils/questionDocument.js'
import { formatQuestionForAttempt, attemptQuestionSelect } from '../src/routes/papers-shared.js'
import { formatQuestionRow, syncPaperQuestions } from '../src/utils/questionSync.js'
import { prisma } from '../src/services/prisma.js'
import { config } from '../src/config.js'
import { localizeQuestionMathText, normalizeQuestionMathText } from '../src/utils/questionMathLocalization.js'

const sourceContent = { blocks: [{ type: 'paragraph', text: 'Find $x$.' }], options: [{ label: 'A', text: 'Yes' }, { label: 'B', text: 'No' }], images: [] }
const sourceSolution = { correctSolution: 'SECRET $x=2$.', examFocus: 'Equations', commonErrorCauses: ['Signs'], reviewGuidance: 'Review algebra.' }
const content = { original: sourceContent,
  cn: { title: '求未知数', blocks: [{ type: 'paragraph', text: '求 $x$。' }], options: [{ label: 'A', text: '是' }, { label: 'B', text: '否' }], images: [] },
  en: { title: 'Find x', ...sourceContent },
}
const solution = { answer: ['A'], original: sourceSolution,
  cn: { correctSolution: 'SECRET $x=2$。', examFocus: '方程', commonErrorCauses: ['符号'], reviewGuidance: '复习代数。' },
  en: sourceSolution,
}
validateQuestionLocalization(content, solution)
validateTranslationCopy({ title: 'Find x', ...sourceContent }, content.cn)
validateTranslationCopy({ text: 'Which is $a$ simplification of $x+1$?' }, { text: '以下哪个是 $x+1$ 的化简结果？' })
validateTranslationCopy({ text: 'This is \\(a\\) positive constant: \\(k\\).' }, { text: '这是一个正常数：\\(k\\)。' })
const malformed = 'Let \\(c=\\cos(\\)theta); then \\(\\tan(\\)theta\\()\\sin(\\)theta\\()=(1-c^2)/c\\).'
const repaired = 'Let \\(c=\\cos\\theta\\); then \\(\\tan\\theta\\sin\\theta=(1-c^2)/c\\).'
assert.equal(repairQuestionTranslationText(malformed), repaired)
validateTranslationCopy({ correctSolution: malformed }, { correctSolution: repaired }, 'solution')
const tmuaMalformed = '\\(p=2（\\) \\(rtheta=6\\) \\(x_(n+1)=(x_n+p)/(x_n+q)\\) \\(100-(1+2+\\cdot s+100)=100-100(101)/2=-4950\\) \\(\\sin(n\\pi+\\theta)=(-1)^n\\ sin\\theta\\) \\(XY:YZ=\\sqrt{3a}:a=\\sqrt{3}:1\\) \\(dx=4(16-9)=28\\) \\(0.overline{0011}_2\\) \\(u_(n+2)=u_n+u_(n+1)\\) \\(I_(p,q)\\) \\(I_(-1,1)=0\\)'
const tmuaRepaired = '\\(p=2\\)（ \\(r\\theta=6\\) \\(x_{n+1}=(x_n+p)/(x_n+q)\\) \\(100-(1+2+\\cdots+100)=100-100(101)/2=-4950\\) \\(\\sin(n\\pi+\\theta)=(-1)^n\\sin\\theta\\) \\(XY:YZ=\\sqrt{3}a:a=\\sqrt{3}:1\\) \\(\\int_9^{16}4\\,dx=4(16-9)=28\\) \\(0.\\overline{0011}_2\\) \\(u_{n+2}=u_n+u_{n+1}\\) \\(I_{p,q}\\) \\(I_{-1,1}=0\\)'
assert.equal(repairQuestionTranslationText(tmuaMalformed), tmuaRepaired)
validateTranslationCopy({ correctSolution: tmuaMalformed }, { correctSolution: tmuaRepaired }, 'solution')
assert.throws(() => validateTranslationCopy({ correctSolution: tmuaMalformed }, { correctSolution: tmuaRepaired.replace('4(16-9)=28', '4(16-9)=29') }, 'solution'), /公式/)
const exponentBefore = '\\(2^(x/2)<2^x<2^(\\sqrt{x})\\); \\(x=z^(1/(xz))\\); \\(2^-3+2^-4=3/16\\); \\(bsin30^\\circ<a\\)'
const exponentAfter = '\\(2^{x/2}<2^x<2^{\\sqrt{x}}\\); \\(x=z^{1/(xz)}\\); \\(2^{-3}+2^{-4}=3/16\\); \\(b\\sin30^\\circ<a\\)'
assert.equal(repairQuestionTranslationText(exponentBefore), exponentAfter)
validateTranslationCopy({ correctSolution: exponentBefore }, { correctSolution: exponentAfter }, 'solution')
assert.throws(() => validateTranslationCopy({ correctSolution: exponentBefore }, { correctSolution: exponentAfter.replace('2^{x/2}', '2^{x/3}') }, 'solution'), /公式/)
const splitExponentBefore = '\\(z=yˣ=(xᶻ)ˣ=x\\) 的 xz 次方；\\(aₙ\\le max\\ b+max\\) c；min \\(b+min\\) c'
const splitExponentAfter = '\\(z=y^x=(x^z)^x=x^{xz}\\)；\\(a_n\\le\\max b+\\max c\\)；\\(\\min b+\\min c\\)'
assert.equal(repairQuestionTranslationText(splitExponentBefore), splitExponentAfter)
validateTranslationCopy({ reviewGuidance: splitExponentBefore }, { reviewGuidance: splitExponentAfter }, 'solution')
const incorrectCounterexample = { correctSolution: 'At \\(k=3\\), \\(2k+1=7\\). Use \\(2k+1\\).' }
const correctedCounterexample = { correctSolution: 'Compare the original implication and its converse. Use \\(2^k+1\\).' }
validateTranslationCopy(incorrectCounterexample, correctedCounterexample, 'solution', '92c872dd-d310-4b12-bbe1-d93943ca36e2')
assert.throws(() => validateTranslationCopy(incorrectCounterexample, correctedCounterexample, 'solution', 'another-question'), /公式/)
const mathTable = '$\\begin{array}{cc}\\text{volume of gas}&x\\\\\\text{carbon dioxide concentration is}&4\\pi\\end{array}$'
const cnMathTable = localizeQuestionMathText(mathTable, 'cn')
assert.notEqual(cnMathTable, mathTable)
assert.match(cnMathTable, /二氧化碳/)
assert.equal(normalizeQuestionMathText(cnMathTable), normalizeQuestionMathText(mathTable))
validateTranslationCopy({ text: mathTable }, { text: cnMathTable })
assert.throws(() => validateTranslationCopy({ text: mathTable }, { text: cnMathTable.replace('4\\pi', '5\\pi') }), /公式/)
assert.equal(localizeQuestionMathText('$\\mathrm{mol} + x$', 'cn'), '$\\mathrm{mol} + x$')
assert.equal(localizeQuestionMathText('Plain \\text{volume of gas}', 'cn'), 'Plain \\text{volume of gas}')
const waveBefore = { correctSolution: '周期 \\(T=4.0/500=0.0080\\ s=8.0\\) ms。' }
const waveAfter = { correctSolution: 'The period is \\(T=2.0/500=0.0040\\ s=4.0\\) ms.' }
validateTranslationCopy(waveBefore, waveAfter, 'solution', '8d8b0369-83a2-42b7-b564-6d84b1f2a152')
assert.throws(() => validateTranslationCopy(waveBefore, waveAfter, 'solution', 'another-question'), /公式/)
assert.throws(() => validateTranslationCopy({ text: waveBefore.correctSolution }, { text: waveAfter.correctSolution }, 'content', '8d8b0369-83a2-42b7-b564-6d84b1f2a152'), /公式/)
const distanceBefore = { correctSolution: '\\(\\,\\mathrm{nm}=2.0\\ imes10^{-8}\\,\\mathrm{m}\\)' }
const distanceAfter = { correctSolution: '\\(20\\,\\mathrm{nm}=2.0\\times10^{-8}\\,\\mathrm{m}\\)' }
validateTranslationCopy(distanceBefore, distanceAfter, 'solution', '5ba9ca2f-c75b-41c1-925b-788bd2ad4ed0')
assert.throws(() => validateTranslationCopy(distanceBefore, distanceAfter, 'solution', 'another-question'), /公式/)
const processingBefore = { correctSolution: 'Masses \\(g<234\\). \\(scope_mapping.rationale\\): \\(needs_review\\)' }
const processingAfter = { correctSolution: '质量比较 \\(g<234\\)。' }
validateTranslationCopy(processingBefore, processingAfter, 'solution', '366825a1-4390-4082-834a-f53626883df1')
assert.throws(() => validateTranslationCopy(processingBefore, { correctSolution: '质量比较 \\(g<235\\)。' }, 'solution', '366825a1-4390-4082-834a-f53626883df1'), /公式/)
assert.throws(() => validateTranslationCopy(processingBefore, processingAfter, 'solution', 'another-question'), /公式/)
assert.throws(() => validateTranslationCopy(sourceContent, { ...sourceContent, blocks: [{ type: 'paragraph', text: '求 $y$。' }] }), /公式/)
assert.throws(() => validateTranslationCopy(sourceContent, { ...sourceContent, options: [{ label: 'B', text: '是' }, { label: 'A', text: '否' }] }), /非文案/)
assert.throws(() => validateQuestionLocalization({ ...content, en: { ...content.en, options: [{ label: 'A', text: 'Yes' }] } }, solution))
assert.throws(() => validateQuestionLocalization(content, { ...solution, answer: ['Z'] }), /答案/)
assert.throws(() => validateQuestionLocalization(content, { ...solution, cn: { ...solution.cn, answer: ['B'] } }), /重复保存答案/)
assert.throws(() => validateTranslationCopy({ svg: '<svg><text>Force</text><path d="M0 0"/></svg>' }, { svg: '<svg><text>力</text><path d="M1 1"/></svg>' }), /SVG/)
validateTranslationCopy({ svg: '<svg><text>Force</text><path d="M0 0"/></svg>' }, { svg: '<svg><text>力</text><path d="M0 0"/></svg>' })

const row = { id: 'q', uniqueCode: 'code', title: 'Find x', content, solution, meta: { source: {} }, examType: 'ESAT', questionType: 'single_choice', difficulty: 'easy', knowledgePoints: [] }
assert.equal(formatQuestionRow(row, 'cn').options[0].text, '是')
assert.equal(formatQuestionRow(row, 'en').options[0].text, 'Yes')
assert.equal(formatQuestionRow(row).localizations.en.learning_analysis.correct_solution, sourceSolution.correctSolution)
const roundtrip = buildQuestionStorage(canonicalQuestionToInput(formatQuestionDocument(row)))
assert.deepEqual(roundtrip.content, content)
assert.deepEqual(roundtrip.solution, solution)
assert.deepEqual(getQuestionAnswer({ solution }), ['A'])
assert.equal(Object.hasOwn(attemptQuestionSelect, 'solution'), false)
const hostile = structuredClone(content)
for (const language of ['cn', 'en'] as const) {
  Object.assign(hostile[language].blocks[0]!, { answer: 'SECRET' })
  Object.assign(hostile[language].options[0]!, { isCorrect: true, explanation: 'SECRET' })
}
const safe = formatQuestionForAttempt({ ...row, content: hostile })
assert.equal(JSON.stringify(safe).includes('SECRET'), false)
assert.equal(Object.hasOwn(safe, 'answer'), false)
for (const language of ['cn', 'en']) {
  assert.equal(Object.hasOwn(safe.localizations[language], 'learning_analysis'), false)
  assert.equal(Object.hasOwn(safe.localizations[language].options[0], 'isCorrect'), false)
}

// 数据库测试使用独立 UUID 命名并整体回滚，验证真实关联且不留下测试记录。
if (process.argv.includes('--database')) {
  assert.equal(config.runtimeEnv, 'local')
  assert.ok(['127.0.0.1', 'localhost'].includes(new URL(process.env.DATABASE_URL!).hostname))
  const marker = `localization-${randomUUID()}`
  const rollback = new Error('expected-test-rollback')
  try {
    await prisma.$transaction(async tx => {
      await tx.paper.create({ data: { id: marker, title: marker, year: 2025, duration: 60, examType: 'ESAT' } })
      const [questionId] = await syncPaperQuestions(marker, [{ code: marker, title: 'Find x', content_blocks: sourceContent.blocks, options: sourceContent.options, images: [], answer: ['A'], learning_analysis: { correct_solution: sourceSolution.correctSolution, exam_focus: sourceSolution.examFocus, common_error_causes: sourceSolution.commonErrorCauses, review_guidance: sourceSolution.reviewGuidance } }], tx)
      const before = await tx.question.findUniqueOrThrow({ where: { id: questionId } })
      await tx.user.create({ data: { id: marker, username: marker, email: `${marker}@example.test`, password: 'unused' } })
      await tx.examRecord.create({ data: { id: marker, userId: marker, paperId: marker, examType: 'ESAT', totalQuestions: 1, startedAt: new Date() } })
      await tx.answerRecord.create({ data: { id: marker, examRecordId: marker, questionId: questionId!, selectedAnswer: 'A', isCorrect: true } })
      const localizedContent = { ...content, original: before.content }
      const localizedSolution = { ...solution, original: questionSolution(before.solution) }
      const patch = { id: questionId, expectedContent: before.content, expectedSolution: before.solution, content: localizedContent, solution: localizedSolution }
      await syncPaperQuestions(marker, [patch], tx, { mode: 'localization' })
      const after = await tx.question.findUniqueOrThrow({ where: { id: questionId } })
      assert.equal(after.id, before.id)
      assert.equal(after.uniqueCode, before.uniqueCode)
      assert.deepEqual(after.updatedAt, before.updatedAt)
      assert.deepEqual(getQuestionAnswer(after), ['A'])
      assert.equal((await tx.answerRecord.findUniqueOrThrow({ where: { id: marker } })).questionId, questionId)
      await assert.rejects(syncPaperQuestions(marker, [patch], tx, { mode: 'localization' }), /原文已变化/)
      throw rollback
    }, { timeout: 15000 })
  } catch (error) { if (error !== rollback) throw error }
  finally { await prisma.$disconnect() }
}
console.log('question localization: bilingual roundtrip, shared grading, formula and identity protection, safe attempts and history-preserving writes passed')
