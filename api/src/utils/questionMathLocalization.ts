// 诊断题目数学文本宏的审校词典投影与比较归一化，供双语正文渲染和公式保护使用。
import { existsSync, readFileSync } from 'node:fs'

type MathLanguage = 'cn' | 'en'
type Translation = { cn: string; en: string; canonical?: string }
type MathTextResource = { version: number; macros: string[]; entries: Record<string, Translation> }

// 源码使用 api/resources，独立构建包回退到 dist/resources；加载一次后，转换期间不访问文件或数据库。
const sourceResourceUrl = new URL('../../resources/diagnostic-localizations/math-text.json', import.meta.url)
const buildResourceUrl = new URL('../resources/diagnostic-localizations/math-text.json', import.meta.url)
const resource = JSON.parse(readFileSync(existsSync(sourceResourceUrl) ? sourceResourceUrl : buildResourceUrl, 'utf8')) as MathTextResource
const supportedMacros = new Set(resource.macros)
const translations = new Map<string, Translation>()
const canonicalTexts = new Map<string, string>()

// 原文优先匹配；目标语言别名仅补充反向切换，归一化冲突必须在加载阶段显式暴露。
for (const [source, translation] of Object.entries(resource.entries)) translations.set(source.trim(), translation)
for (const [source, translation] of Object.entries(resource.entries)) {
  const canonical = (translation.canonical ?? translation.en).trim()
  for (const alias of [source, translation.cn, translation.en]) {
    const key = alias.trim()
    const previous = canonicalTexts.get(key)
    if (previous !== undefined && previous !== canonical) throw new Error(`数学文案归一化规则存在歧义：${key}`)
    canonicalTexts.set(key, canonical)
    if (!translations.has(key)) translations.set(key, translation)
  }
}

// 通过反斜杠奇偶数识别转义，避免把货币符号或转义花括号视作结构边界。
function escapedAt(text: string, index: number): boolean {
  let slashes = 0
  for (let i = index - 1; i >= 0 && text[i] === '\\'; i--) slashes++
  return slashes % 2 === 1
}

// 只在四种项目支持的数学定界符内投影，普通正文中的同名宏不参与替换。
function mapMathBlocks(text: string, transform: (formula: string) => string): string {
  let result = ''
  let copiedUntil = 0
  let index = 0
  while (index < text.length) {
    let opening: string | undefined
    let closing: string | undefined
    if (!escapedAt(text, index)) {
      if (text.startsWith('\\(', index)) { opening = '\\('; closing = '\\)' }
      else if (text.startsWith('\\[', index)) { opening = '\\['; closing = '\\]' }
      else if (text[index] === '$') { opening = text[index + 1] === '$' ? '$$' : '$'; closing = opening }
    }
    if (!opening || !closing) { index++; continue }
    let end = index + opening.length
    while (end < text.length && !(text.startsWith(closing, end) && !escapedAt(text, end))) end++
    if (end >= text.length) { index += opening.length; continue }
    const after = end + closing.length
    result += text.slice(copiedUntil, index) + transform(text.slice(index, after))
    copiedUntil = after
    index = after
  }
  return result + text.slice(copiedUntil)
}

// 使用平衡花括号读取完整宏参数，保留嵌套的度数、上下标和转义括号，不用平面正则截断公式。
function closingBrace(text: string, opening: number): number {
  let depth = 1
  for (let i = opening + 1; i < text.length; i++) {
    if (escapedAt(text, i)) continue
    if (text[i] === '{') depth++
    else if (text[i] === '}' && --depth === 0) return i
  }
  return -1
}

// 仅替换完整命中审校词典的参数内容；未知外层宏中的已知内层文本宏仍可独立投影。
function mapTextMacros(text: string, project: (body: string) => string | undefined): string {
  let result = ''
  let copiedUntil = 0
  let index = 0
  while (index < text.length) {
    if (text[index] !== '\\' || escapedAt(text, index)) { index++; continue }
    let nameEnd = index + 1
    while (nameEnd < text.length && /[A-Za-z]/.test(text[nameEnd]!)) nameEnd++
    const name = text.slice(index + 1, nameEnd)
    if (!supportedMacros.has(name)) { index = Math.max(index + 1, nameEnd); continue }
    let opening = nameEnd
    if (text[opening] === '*') opening++
    while (opening < text.length && /\s/.test(text[opening]!)) opening++
    if (text[opening] !== '{') { index = opening; continue }
    const end = closingBrace(text, opening)
    if (end === -1) break
    const body = text.slice(opening + 1, end)
    const leading = body.match(/^\s*/)?.[0] ?? ''
    const trailing = body.match(/\s*$/)?.[0] ?? ''
    const core = body.slice(leading.length, body.length - trailing.length)
    const translated = core ? project(core) : undefined
    const replacement = translated === undefined ? mapTextMacros(body, project) : leading + translated + trailing
    result += text.slice(copiedUntil, opening + 1) + replacement + '}'
    copiedUntil = end + 1
    index = end + 1
  }
  return result + text.slice(copiedUntil)
}

// 中英文题目共用已审校数学文案，变量、单位、化学式、宏名和数学结构保持原样。
export function localizeQuestionMathText(text: string, language: MathLanguage): string {
  return mapMathBlocks(text, formula => mapTextMacros(formula, body => translations.get(body)?.[language]))
}

// 将词典中的中英宏文案归一为约定原英文；公式保护比较仍会识别任意运算、变量、单位或未知文字的变化。
export function normalizeQuestionMathText(text: string): string {
  return mapMathBlocks(text, formula => mapTextMacros(formula, body => canonicalTexts.get(body)))
}
