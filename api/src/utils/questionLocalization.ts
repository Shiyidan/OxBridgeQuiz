// 诊断题目双语存储的结构校验、原文保护与统一语言投影。
import { isDeepStrictEqual } from 'node:util'
import { normalizeQuestionMathText } from './questionMathLocalization.js'

export const QUESTION_LANGUAGES = ['cn', 'en'] as const
export type QuestionLanguage = typeof QUESTION_LANGUAGES[number]
type ObjectValue = Record<string, any>

// 按原图和完整题干审定的解析修正限定题目身份及原公式，其他题目仍逐字核对。
const reviewedSolutionFormulas: Record<string, Record<string, string | null>> = {
  // TMUA 2023 Paper 2 第11题：移除旧解析误用的 k=3 反例，恢复原题的指数表达式。
  '92c872dd-d310-4b12-bbe1-d93943ca36e2': {
    '\\(k=3\\)': null,
    '\\(2k+1=7\\)': null,
    '\\(2k+1\\)': '\\(2^k+1\\)',
  },
  '8d8b0369-83a2-42b7-b564-6d84b1f2a152': {
    '\\(λ=4.0\\)': '\\(λ=2.0\\)',
    '\\(T=4.0/500=0.0080\\ s=8.0\\)': '\\(T=2.0/500=0.0040\\ s=4.0\\)',
    '\\(ms=7T/8\\)': '\\(ms=7T/4\\)',
    '\\(ms=7T/8\\ \\rightarrow\\)': '\\(ms=7T/4\\ \\rightarrow\\)',
    '\\(315^\\circ\\)': '\\(630^\\circ\\)',
  },
  // ESAT 2023 第89题原题明确45cm和20nm，旧解析漏数字并损坏乘号。
  '5ba9ca2f-c75b-41c1-925b-788bd2ad4ed0': {
    '\\(\\,\\mathrm{cm}=0.45\\,\\mathrm{m}\\)': '\\(45\\,\\mathrm{cm}=0.45\\,\\mathrm{m}\\)',
    '\\(\\,\\mathrm{nm}=2.0\\ imes10^{-8}\\,\\mathrm{m}\\)': '\\(20\\,\\mathrm{nm}=2.0\\times10^{-8}\\,\\mathrm{m}\\)',
  },
  // ESAT 2023 第59题旧解析误把处理字段当公式，学生解析只保留真实化学计算。
  '366825a1-4390-4082-834a-f53626883df1': {
    '\\(scope_mapping.rationale\\)': null,
    '\\(needs_review\\)': null,
  },
}

// 仅还原已逐题核实的旧导入公式排版，完整原文保留在 original，判分答案不参与处理。
export function repairQuestionTranslationText(text: string): string {
  const repairs: Array<[string, string]> = [
    ['\\(c=\\cos(\\)theta)', '\\(c=\\cos\\theta\\)'],
    ['\\(\\tan(\\)theta\\()\\sin(\\)theta\\()=(1-c^2)/c\\)', '\\(\\tan\\theta\\sin\\theta=(1-c^2)/c\\)'],
    ['\\(\\tan(\\)theta\\()\\sin(\\)theta)', '\\(\\tan\\theta\\sin\\theta\\)'],
    ['\\(\\sin^2(\\)theta)', '\\(\\sin^2\\theta\\)'],
    ['\\(100pi/3\\)', '\\(100\\pi/3\\)'],
    ['\\(100(3\\sqrt{3}-pi)/3\\)', '\\(100(3\\sqrt{3}-\\pi)/3\\)'],
    ['\\(120-\\)degree', '\\(120\\)-degree'],
    ['\\(120-\\)', '\\(120\\)'],
    ['$(-b/2,,2-b^2/4)$', '$(-b/2,2-b^2/4)$'],
    ['\\(7.5 ×1014Hz\\)', '\\(7.5 \\times 10^{14}\\,\\mathrm{Hz}\\)'],
    ['\\(7.5 × 1014Hz\\)', '\\(7.5 \\times 10^{14}\\,\\mathrm{Hz}\\)'],
    ['\\(7.5 x 10^{14} Hz\\)', '\\(7.5 \\times 10^{14}\\,\\mathrm{Hz}\\)'],
    ['\\(F (\\)', '\\(F\\)'],
    ['\\(N)\\)', '\\(N\\)'],
    ['\\(v (\\)', '\\(v\\)'],
    ['\\(\\mathrm{m\\,s}^{-1})\\)', '\\(\\mathrm{m\\,s}^{-1}\\)'],
    ['\\(k (\\)', '\\(k\\)'],
    ['\\(\\mathrm{N\\,m}^{-2}\\mathrm{s}^2)\\)', '\\(\\mathrm{N\\,m}^{-2}\\mathrm{s}^2\\)'],
    ['\\(T_2 (\\)', '\\(T_2\\)'],
    ['\\(T_1>T_2)\\)', '\\(T_1>T_2\\)'],
    ['\\(M_r(\\)CuSO\\(4) = 160\\)', '\\(M_r(\\mathrm{CuSO_4}) = 160\\)'],
    ['\\(M_r(\\)CuSO\\(4.5H2O) = 160 + 5(18) = 250\\)', '\\(M_r(\\mathrm{CuSO_4\\cdot5H_2O}) = 160 + 5(18) = 250\\)'],
    ['\\(a 1:1\\)', '\\(1:1\\)'],
    ["\\('s R_f\\)", "'s \\(R_f\\)"],
    ['\\(a 1:2\\)', '\\(1:2\\)'],
    ['\\((A_r\\)', '\\(A_r\\)'],
    ['\\(H=1.0)\\)', '\\(H=1.0\\)'],
    // TMUA 2022/2023 逐题核验确认的旧解析排版损坏，原始数据仍保留在 original。
    ['\\(p=2（\\)', '\\(p=2\\)（'],
    ['\\(rtheta=6\\)', '\\(r\\theta=6\\)'],
    ['\\(x_(n+1)=(x_n+p)/(x_n+q)\\)', '\\(x_{n+1}=(x_n+p)/(x_n+q)\\)'],
    ['\\(100-(1+2+\\cdot s+100)=100-100(101)/2=-4950\\)', '\\(100-(1+2+\\cdots+100)=100-100(101)/2=-4950\\)'],
    ['\\(\\sin(n\\pi+\\theta)=(-1)^n\\ sin\\theta\\)', '\\(\\sin(n\\pi+\\theta)=(-1)^n\\sin\\theta\\)'],
    ['\\(XY:YZ=\\sqrt{3a}:a=\\sqrt{3}:1\\)', '\\(XY:YZ=\\sqrt{3}a:a=\\sqrt{3}:1\\)'],
    ['\\(dx=4(16-9)=28\\)', '\\(\\int_9^{16}4\\,dx=4(16-9)=28\\)'],
    ['\\(0.overline{0011}_2\\)', '\\(0.\\overline{0011}_2\\)'],
    ['\\(u_(n+2)=u_n+u_(n+1)\\)', '\\(u_{n+2}=u_n+u_{n+1}\\)'],
    ['I_(p,q)', 'I_{p,q}'],
    ['I_(-1,1)', 'I_{-1,1}'],
    ['\\(bsin30^\\circ<a\\)', '\\(b\\sin30^\\circ<a\\)'],
    ['3^(1-n)', '3^{1-n}'],
    ['2^(\\sqrt{x})', '2^{\\sqrt{x}}'],
    ['2^(x/2)', '2^{x/2}'],
    ['x^(xz)', 'x^{xz}'],
    ['z^(1/(xz))', 'z^{1/(xz)}'],
    ['2^(12-k)', '2^{12-k}'],
    ['2^(12−k)', '2^{12−k}'],
    ['2^(2x)', '2^{2x}'],
    ['x^(\\sqrt{y})', 'x^{\\sqrt{y}}'],
    ['2^(\\sqrt{8})', '2^{\\sqrt{8}}'],
    ['2^(2\\sqrt{2})', '2^{2\\sqrt{2}}'],
    ['1^(\\sqrt{16})', '1^{\\sqrt{16}}'],
    ['3^(\\sqrt{4})', '3^{\\sqrt{4}}'],
    ['a^(2x)', 'a^{2x}'],
    ['2^-3', '2^{-3}'],
    ['2^-4', '2^{-4}'],
    ['2^-8', '2^{-8}'],
    ['\\(z=yˣ=(xᶻ)ˣ=x\\) 的 xz 次方', '\\(z=y^x=(x^z)^x=x^{xz}\\)'],
    ['\\(z=yˣ=(xᶻ)ˣ=x\\) to the power xz', '\\(z=y^x=(x^z)^x=x^{xz}\\)'],
    ['\\(z=x\\) 的 xz 次方', '\\(z=x^{xz}\\)'],
    ['\\(z=x\\) to the power xz', '\\(z=x^{xz}\\)'],
    ['\\(z=(xᶻ)ˣ=x\\) 的 xz 次方', '\\(z=(x^z)^x=x^{xz}\\)'],
    ['\\(z=(xᶻ)ˣ=x\\) to the power xz', '\\(z=(x^z)^x=x^{xz}\\)'],
    ['\\(aₙ\\le max\\ b+max\\) c', '\\(a_n\\le\\max b+\\max c\\)'],
    ['\\(aₙ\\le bₙ+cₙ\\le max\\ b+max\\) c', '\\(a_n\\le b_n+c_n\\le\\max b+\\max c\\)'],
    ['min \\(b+min\\) c', '\\(\\min b+\\min c\\)'],
    ['min \\(a=100>0=min\\ b+min\\) c', '\\(\\min a=100>0=\\min b+\\min c\\)'],
    ['min \\(a=0<2=min\\ b+min\\) c', '\\(\\min a=0<2=\\min b+\\min c\\)'],
    ["\\(x=1'\\)", '\\(x=1\\)'],
    ["\\(x\\le1'\\)", '\\(x\\le1\\)'],
    ["\\(y=x'\\)", '\\(y=x\\)'],
    ["\\(I=0'\\)", '\\(I=0\\)'],
    ['\\(n−2,n,n+2(n\\)', '\\(n−2,n,n+2\\)'],
    ['\\(x=\\pm√(\\)', '\\(x=\\pm\\sqrt{y}\\)'],
    ['\\(2 \\sin^3(\\)theta\\() = \\sin(\\)theta)', '\\(2 \\sin^3\\theta = \\sin\\theta\\)'],
    ['\\(\\sin^2(\\)theta\\() = 1/2\\)', '\\(\\sin^2\\theta = 1/2\\)'],
    ['\\(= -pi/4, pi/4\\)', '\\(= -\\pi/4, \\pi/4\\)'],
    ['\\(3pi/4\\)', '\\(3\\pi/4\\)'],
  ]
  for (const [source, target] of repairs) text = text.replaceAll(source, target)
  return text
    .replace(/(\b(?:is|In|in|of|by|has|be|produce|for|to|with|gives|absorbed by|emits) )(?:\$a\$|\\\(a\\\))(?= (?:simplification|population|convergent|positive|factor|hundred|volume|solid|plastic|density|solution|reaction|tangent|number|second|circle|uranium|bromine|lanthanum|beta|constant|mixture|higher|minimum|maximum)\b)/g, '$1a')
    .replace(/([,;] )(?:\$a\$|\\\(a\\\))(?= lanthanum\b)/g, '$1a')
    .replace(/(^|\n)((?:- |\d+\. )?)(?:\$A\$|\\\(A\\\)) (?=(?:nuclide|cuboid|radius|sector|skydiver|neutron|student|table|gas|shorter)\b)/g, '$1$2A ')
    .replace(/(?:\$A\$|\\\(A\\\)) (?=shorter wavelength\b)/g, 'A ')
    .replace(/Sun(?:\$'s\$|\\\('s\\\)) (?=life)/g, "Sun's ")
}

// 本工具只接受结构化对象，损坏内容必须显式暴露。
function object(value: unknown, name: string): ObjectValue {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${name} 必须是对象`)
  return value as ObjectValue
}

// 单语题沿用现有结构，完整双语题按指定语言读取。
export function questionContent(raw: unknown, language: QuestionLanguage = 'cn'): ObjectValue {
  const content = object(raw, 'content')
  return content.cn ? content[language] : content
}

// 判分答案只留在 solution 根节点，语言投影仅包含学习说明。
export function questionSolution(raw: unknown, language: QuestionLanguage = 'cn'): ObjectValue {
  const solution = object(raw, 'solution')
  const { answer: _answer, cn: _cn, en: _en, original: _original, ...legacy } = solution
  return solution.cn ? solution[language] : legacy
}

// 所有语言共用选项身份；重复标签、缺图、错误答案都在写入前拒绝。
export function validateQuestionLocalization(contentRaw: unknown, solutionRaw: unknown): void {
  const content = object(contentRaw, 'content')
  const solution = object(solutionRaw, 'solution')
  if (!Array.isArray(solution.answer) || !solution.answer.length || solution.answer.some((v: unknown) => typeof v !== 'string')) throw new Error('solution.answer 必须是非空字符串数组')
  let labels: string[] | undefined
  for (const language of QUESTION_LANGUAGES) {
    const c = object(content[language], `content.${language}`)
    const s = object(solution[language], `solution.${language}`)
    if (typeof c.title !== 'string' || !c.title.trim() || !Array.isArray(c.blocks) || !c.blocks.length
      || !Array.isArray(c.options) || c.options.length < 2 || !Array.isArray(c.images)) throw new Error(`${language} 题目内容不完整`)
    const imageIds = new Set<string>()
    for (const image of c.images) {
      if (!image || typeof image.id !== 'string' || imageIds.has(image.id)
        || !((image.type === 'svg' && typeof image.svg === 'string') || (image.type === 'image' && typeof image.src === 'string'))
        || (image.alt !== undefined && typeof image.alt !== 'string')) throw new Error(`${language} 图片结构不正确`)
      imageIds.add(image.id)
    }
    for (const block of c.blocks) {
      if (!block || !((block.type === 'paragraph' && typeof block.text === 'string')
        || (block.type === 'image_ref' && imageIds.has(block.image_id)))) throw new Error(`${language} 题干或图片引用不正确`)
    }
    const currentLabels = c.options.map((option: any) => {
      if (!option || typeof option.label !== 'string' || !option.label || typeof option.text !== 'string'
        || (!option.text.trim() && !option.image_id) || (option.image_id !== undefined && !imageIds.has(option.image_id))) throw new Error(`${language} 选项不正确`)
      return option.label
    })
    if (new Set(currentLabels).size !== currentLabels.length || (labels && !isDeepStrictEqual(labels, currentLabels))
      || solution.answer.some((label: string) => !currentLabels.includes(label))) throw new Error('中英文选项标签或正确答案不一致')
    labels = currentLabels
    if ('answer' in s || 'cn' in s || 'en' in s) throw new Error('语言解析不得重复保存答案或语言分组')
    for (const key of ['correctSolution', 'solution', 'examFocus', 'reviewGuidance']) {
      if (s[key] !== undefined && typeof s[key] !== 'string') throw new Error(`${language}.${key} 必须是文本`)
    }
    if (s.commonErrorCauses !== undefined && (!Array.isArray(s.commonErrorCauses) || s.commonErrorCauses.some((v: unknown) => typeof v !== 'string'))) throw new Error(`${language} 易错原因必须是文本数组`)
  }
}

// 自然语言和已审定修复之外的数学内容逐字保留，避免语言维护改变题意。
function formulas(text: string, sourceCorrections?: Record<string, string | null>): string[] {
  // 数学比较先归一已核实的旧导入排版问题，实际数值、变量与运算关系仍逐字核对。
  const proseFixed = normalizeQuestionMathText(repairQuestionTranslationText(text))
  return (proseFixed.match(/\$\$[\s\S]*?\$\$|\$[^$]*?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g) ?? [])
    .flatMap(formula => sourceCorrections?.[formula] === null ? [] : [sourceCorrections?.[formula] ?? formula])
}

// 仅允许白名单正文路径翻译，所有标签、图形结构、引用和扩展字段保持不变。
export function validateTranslationCopy(source: any, translated: any, path = 'content', questionId?: string): void {
  if (typeof source === 'string') {
    if (typeof translated !== 'string') throw new Error(`${path} 翻译类型发生变化`)
    const editable = /\.(title|text|alt)$/.test(path) || path.startsWith('solution.')
    if (path.endsWith('.svg')) {
      const withoutText = (svg: string) => svg.replace(/(<(?:text|tspan|title|desc)\b[^>]*>)([^<>]+)/g, '$1')
      if (withoutText(source) !== withoutText(translated)) throw new Error(`${path} 不得修改 SVG 结构`)
    } else if (!editable && source !== translated) throw new Error(`${path} 不得修改非文案字段`)
    const corrections = path.startsWith('solution.') && questionId ? reviewedSolutionFormulas[questionId] : undefined
    if (editable && !isDeepStrictEqual(formulas(source, corrections), formulas(translated))) throw new Error(`${path} 翻译改变了公式`)
    return
  }
  if (Array.isArray(source)) {
    if (!Array.isArray(translated) || source.length !== translated.length) throw new Error(`${path} 翻译改变了数组结构`)
    source.forEach((item, index) => validateTranslationCopy(item, translated[index], `${path}.${index}`, questionId))
    return
  }
  if (source && typeof source === 'object') {
    object(translated, path)
    if (!isDeepStrictEqual(Object.keys(source).sort(), Object.keys(translated).sort())) throw new Error(`${path} 翻译改变了字段`)
    for (const [key, value] of Object.entries(source)) validateTranslationCopy(value, translated[key], `${path}.${key}`, questionId)
    return
  }
  if (source !== translated) throw new Error(`${path} 翻译改变了值`)
}
