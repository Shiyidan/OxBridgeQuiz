// 诊断题目人工双语资源回填：整卷校验、保留原文和历史关联，不调用任何外部翻译服务。
import 'dotenv/config'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { prisma } from '../src/services/prisma.js'
import { DIAGNOSTIC_ASSEMBLY } from '../src/constants/domain.js'
import { syncPaperQuestions } from '../src/utils/questionSync.js'
import { questionSolution, validateQuestionLocalization, validateTranslationCopy, repairQuestionTranslationText } from '../src/utils/questionLocalization.js'
import { localizeQuestionMathText } from '../src/utils/questionMathLocalization.js'

type Language = 'cn' | 'en'
type Translation = Partial<Record<Language, string>>
type Resource = {
  paperId: string
  sourceHash: string
  review: { status: string; notes: string[] }
  translations: Record<string, Translation>
  questionOverrides?: Record<string, Record<string, Translation>>
}
const args = process.argv.slice(2)
const apply = args.includes('--apply')
const paperId = args.find(v => v.startsWith('--paper='))?.slice('--paper='.length)
const directory = resolve('resources/diagnostic-localizations')
const mathPattern = /\$\$[\s\S]*?\$\$|\$[^$]*?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g

// 单题可仅修正一个语种；逐语言合并，避免局部覆盖意外丢失另一语种的已审校译文。
function mergeTranslations(...dictionaries: Array<Record<string, Translation> | undefined>): Record<string, Translation> {
  const merged: Record<string, Translation> = {}
  for (const dictionary of dictionaries) {
    for (const [source, translation] of Object.entries(dictionary ?? {})) merged[source] = { ...merged[source], ...translation }
  }
  return merged
}

// 指纹绑定原始正文，源题变化时必须重新审校译文。
function sourceHash(rows: any[]): string {
  return createHash('sha256').update(JSON.stringify(rows.map(row => ({ id: row.id, title: row.title,
    content: row.content.original ?? row.content, solution: row.solution.original ?? questionSolution(row.solution), answer: row.solution.answer })))).digest('hex')
}

// 纯公式、变量和数值可直接共用；任何自然语言都需要目标语种译文。
function needsTranslation(text: string, language: Language): boolean {
  const prose = text.replace(mathPattern, '')
  return language === 'en' ? /[\u3400-\u9fff]/.test(prose) : /[a-zA-Z]{2,}/.test(prose)
}

// 按原有换行逐行翻译，公式占位与选项身份不参与替换。
function translateText(text: string, language: Language, dictionary: Record<string, Translation>): string {
  return text.split('\n').map(line => {
    const explicit = dictionary[line]?.[language]
    if (typeof explicit === 'string' && explicit.trim()) {
      if (language === 'en' && /[\u3400-\u9fff]/.test(explicit.replace(mathPattern, ''))) throw new Error(`英文译文仍包含中文：${line.slice(0, 80)}`)
      return explicit
    }
    if (!needsTranslation(line, language)) return line
    throw new Error(`缺少 ${language} 译文：${line.slice(0, 100)}`)
  }).join('\n')
}

// SVG 只翻译文本节点并保留几何和 XML 属性；位图原资源保持可追溯。
function render(value: any, path: string, language: Language, dictionary: Record<string, Translation>): any {
  if (typeof value === 'string') {
    if (path.endsWith('.svg')) return value.replace(/(<(?:text|tspan|title|desc)\b[^>]*>)([^<>]+)/g, (whole, opening: string, text: string) => {
      const translated = translateText(text, language, dictionary)
      return translated === text ? whole : `${opening}${translated.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}`
    })
    return /\.(title|text|alt)$/.test(path) || path.startsWith('solution.')
      ? localizeQuestionMathText(repairQuestionTranslationText(translateText(value, language, dictionary)), language)
      : value
  }
  if (Array.isArray(value)) return value.map((item, index) => render(item, `${path}.${index}`, language, dictionary))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, render(item, `${path}.${key}`, language, dictionary)]))
  return value
}

// 一套卷子的所有译文、公式与引用都通过检查后，才允许一次事务写入整卷。
async function main(): Promise<void> {
  const target = new URL(process.env.DATABASE_URL || '')
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(target.hostname) || target.port !== '3307' || !args.includes('--environment=local')) throw new Error('本脚本仅支持显式选择的本地开发库 --environment=local')
  if (apply && !args.includes('--confirm=LOCALIZE_DIAGNOSTICS')) throw new Error('写入必须提供 --confirm=LOCALIZE_DIAGNOSTICS')
  const common = JSON.parse(readFileSync(resolve(directory, 'common.json'), 'utf8')) as Record<string, Translation>
  const papers = await prisma.paper.findMany({ where: { assemblyType: DIAGNOSTIC_ASSEMBLY.ANNUAL, status: 'published', ...(paperId ? { id: paperId } : {}) }, orderBy: [{ year: 'desc' }, { examType: 'asc' }], include: { questionsRel: { orderBy: { number: 'asc' } } } })
  if (!papers.length) throw new Error('未找到符合范围的已发布年度诊断试卷')
  let missing = 0
  for (const paper of papers) {
    const resourcePath = resolve(directory, `${paper.examType.toLowerCase()}-${paper.year}.json`)
    const resource = existsSync(resourcePath) ? JSON.parse(readFileSync(resourcePath, 'utf8')) as Resource : undefined
    if (!resource) { missing++; console.log(JSON.stringify({ paper: paper.title, status: 'awaiting-translation', questions: paper.questionsRel.length })); continue }
    if (resource.paperId !== paper.id) throw new Error(`${paper.title} 翻译资源对应的是另一版本试卷`)
    if (resource.sourceHash !== sourceHash(paper.questionsRel)) throw new Error(`${paper.title} 原文指纹变化，请重新审校`)
    const questionNumbers = new Set(paper.questionsRel.map(row => String(row.number)))
    if (Object.keys(resource.questionOverrides ?? {}).some(number => !questionNumbers.has(number))) throw new Error(`${paper.title} 单题修正引用了不存在的题号`)
    const patches = paper.questionsRel.map(row => {
      // 相同原文行在不同题中可能有不同语境，逐题审校修正优先于整卷复用词条。
      const dictionary = mergeTranslations(common, resource.translations, resource.questionOverrides?.[String(row.number)])
      const original = (row.content as any).original ?? row.content
      const originalSolution = (row.solution as any).original ?? questionSolution(row.solution)
      const source = { content: { title: row.title, ...original }, solution: originalSolution }
      const content = { original, cn: render(source.content, 'content', 'cn', dictionary), en: render(source.content, 'content', 'en', dictionary) }
      const solution = { answer: (row.solution as any).answer, original: originalSolution, cn: render(source.solution, 'solution', 'cn', dictionary), en: render(source.solution, 'solution', 'en', dictionary) }
      validateQuestionLocalization(content, solution)
      for (const language of ['cn', 'en'] as const) {
        validateTranslationCopy(source.content, content[language], `content.${language}`, row.id)
        validateTranslationCopy(source.solution, solution[language], `solution.${language}`, row.id)
      }
      return { id: row.id, expectedContent: row.content, expectedSolution: row.solution, content, solution }
    })
    if (apply) {
      if (resource.review.status !== 'verified') throw new Error(`${paper.title} 尚未完成逐题语义与通顺度审校`)
      await prisma.$transaction(tx => syncPaperQuestions(paper.id, patches, tx, { mode: 'localization' }), { timeout: 120000 })
    }
    console.log(JSON.stringify({ paper: paper.title, questions: patches.length, status: apply ? 'applied' : 'validated', review: resource.review.status }))
  }
  console.log(JSON.stringify({ papers: papers.length, missing, apply }))
  if (missing) process.exitCode = 2
}

main().catch(error => { console.error(error.message); process.exitCode = 1 }).finally(() => prisma.$disconnect())
