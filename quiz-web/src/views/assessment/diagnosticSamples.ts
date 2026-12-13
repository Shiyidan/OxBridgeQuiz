// 访客诊断页和错题本共用的 ESAT 2022 公开题面及诊断报告用时。
import trapezium from '@/assets/assessment/esat-2022-maths1-11.svg?raw'
import trapeziumChinese from '@/assets/assessment/esat-2022-maths1-11-cn.svg?raw'
import circuit from '@/assets/assessment/esat-2022-physics-09.svg?raw'
import type { EsatModuleCode, Question, QuestionLanguage, QuestionLocalization } from '@/types'

// 首页和诊断介绍页共用数学 2 的用时、错题和知识点统计。
export const esatSeconds = [47, 61, 54, 50, 68, 64, 133, 59, 72, 116, 75]
export const esatMistakes = [7, 10]
export const esatTopics = [
  ['函数与图像', 2, 4],
  ['代数', 3, 3],
  ['数列', 2, 2],
  ['微分', 2, 2],
] as const

interface TrialItem {
  code: EsatModuleCode
  label: string
  knowledgeLabel: string
  totalQuestions: number
  durationSeconds: number
  answer: string
  reason: Record<QuestionLanguage, string>
  options: QuestionLocalization['options']
  en: Omit<QuestionLocalization, 'options'>
  cn: Omit<QuestionLocalization, 'options'>
}

// 访客试答使用前端静态数据，保留双语题干和原图，每题精选五个选项并在本地核对。
export const samples: TrialItem[] = [
  {
    code: 'maths1',
    label: '数学 1',
    knowledgeLabel: 'Right-triangle trigonometry (直角三角形三角比)',
    totalQuestions: 20,
    durationSeconds: 2400,
    answer: 'E',
    reason: {
      cn: '在直角三角形 QRS 中，QR = 40 × 5/8 = 25。过 Q 作 PS 的垂线，垂足到 P 的距离为 40 ÷ tan 30° = 40√3，所以 PS = 25 + 40√3 米。',
      en: 'In triangle QRS, QR = 40 × 5/8 = 25. Drop a perpendicular from Q to PS. Its foot is 40 ÷ tan 30° = 40√3 metres from P, so PS = 25 + 40√3 metres.',
    },
    options: [
      { label: 'A', text: '\\(45\\)' },
      { label: 'B', text: '\\(65\\)' },
      { label: 'C', text: '\\(80\\)' },
      { label: 'D', text: '\\(25+\\frac{40\\sqrt3}{3}\\)' },
      { label: 'E', text: '\\(25+40\\sqrt3\\)' },
    ],
    en: {
      title: 'PQRS is a trapezium as shown.',
      content_blocks: [
        { type: 'paragraph', text: 'PQRS is a trapezium as shown.', inline: true },
        {
          type: 'image_ref',
          image_id: 'ESAT_LEGACY_2022_NSAA_Q011_IMG01',
          alt: 'Trapezium PQRS with angle QPS equal to 30 degrees and RS equal to 40 metres',
        },
        { type: 'paragraph', text: '\\(\\tan RSQ=\\frac58\\).', inline: true },
        { type: 'paragraph', text: 'What is the length of PS, in metres?', inline: true },
      ],
      images: [
        {
          id: 'ESAT_LEGACY_2022_NSAA_Q011_IMG01',
          type: 'svg',
          svg: trapezium,
          alt: 'Trapezium PQRS with right angles at R and S, angle QPS equal to 30 degrees, and RS equal to 40 metres',
        },
      ],
    },
    cn: {
      title: 'PQRS 是如图所示的梯形。',
      content_blocks: [
        { type: 'paragraph', text: 'PQRS 是如图所示的梯形。', inline: true },
        {
          type: 'image_ref',
          image_id: 'ESAT_LEGACY_2022_NSAA_Q011_IMG01',
          alt: '梯形 PQRS 中，角 QPS 为 30 度，RS 长 40 米',
        },
        { type: 'paragraph', text: '\\(\\tan RSQ=\\frac58\\).', inline: true },
        { type: 'paragraph', text: 'PS 的长度是多少米？', inline: true },
      ],
      images: [
        {
          id: 'ESAT_LEGACY_2022_NSAA_Q011_IMG01',
          type: 'svg',
          svg: trapeziumChinese,
          alt: '梯形 PQRS 在 R、S 处为直角，角 QPS 为 30 度，RS 长 40 米',
        },
      ],
    },
  },
  {
    code: 'physics',
    label: '物理',
    knowledgeLabel: 'Electric circuits (电路)',
    totalQuestions: 20,
    durationSeconds: 2400,
    answer: 'B',
    reason: {
      cn: '通过 3.0 Ω 电阻的电流为 3.3 − 1.8 = 1.5 A。两支路电压相同，均为 1.5 × 3.0 = 4.5 V，因此 R = 4.5 ÷ 1.8 = 2.5 Ω。',
      en: 'The 3.0 Ω branch carries 3.3 − 1.8 = 1.5 A. Both branches have the same voltage, 1.5 × 3.0 = 4.5 V. Hence R = 4.5 ÷ 1.8 = 2.5 Ω.',
    },
    options: [
      { label: 'A', text: '\\(0.40 Ω\\)' },
      { label: 'B', text: '\\(2.5 Ω\\)' },
      { label: 'C', text: '\\(3.0 Ω\\)' },
      { label: 'D', text: '\\(3.6 Ω\\)' },
      { label: 'E', text: '\\(5.5 Ω\\)' },
    ],
    en: {
      title:
        'The diagram shows a circuit that includes two ammeters and a resistor R. The readings on the ammeters are shown.',
      content_blocks: [
        {
          type: 'paragraph',
          text: 'The diagram shows a circuit that includes two ammeters and a resistor R. The readings on the ammeters are shown.',
          inline: true,
        },
        {
          type: 'image_ref',
          image_id: 'ESAT_LEGACY_2022_NSAA_Q029_IMG01',
          alt: 'Circuit with two ammeters, a 3.0 ohm resistor and resistor R',
        },
        { type: 'paragraph', text: 'What is the resistance of resistor R?', inline: true },
      ],
      images: [
        {
          id: 'ESAT_LEGACY_2022_NSAA_Q029_IMG01',
          type: 'svg',
          svg: circuit,
          alt: 'Circuit with two ammeters, a 3.0 ohm resistor and resistor R',
        },
      ],
    },
    cn: {
      title: '图中所示电路含有两个电流表和电阻R。电流表的示数已标出。',
      content_blocks: [
        {
          type: 'paragraph',
          text: '图中所示电路含有两个电流表和电阻R。电流表的示数已标出。',
          inline: true,
        },
        {
          type: 'image_ref',
          image_id: 'ESAT_LEGACY_2022_NSAA_Q029_IMG01',
          alt: '含两个电流表、一个3.0欧姆电阻和电阻R的电路',
        },
        { type: 'paragraph', text: '电阻R的阻值是多少？', inline: true },
      ],
      images: [
        {
          id: 'ESAT_LEGACY_2022_NSAA_Q029_IMG01',
          type: 'svg',
          svg: circuit,
          alt: '含两个电流表、一个3.0欧姆电阻和电阻R的电路',
        },
      ],
    },
  },
  {
    code: 'biology',
    label: '生物',
    knowledgeLabel: 'Monohybrid crosses and pedigrees (单基因杂交与家系图)',
    totalQuestions: 20,
    durationSeconds: 2400,
    answer: 'C',
    reason: {
      cn: '女儿未表现该病，在可能的三种等概率遗传组合 AA、Aa、aA 中，有两种是杂合子。她是携带者的概率为 2/3。若双方均为杂合子，孩子患病的概率是 1/4，因此总概率为 2/3 × 1/4 = 1/6。',
      en: 'Among the three equally likely unaffected outcomes (AA, Aa, aA), two are carriers. The daughter has a 2/3 chance of being a carrier. Two carriers have a 1/4 chance of an affected child, so the probability is 2/3 × 1/4 = 1/6.',
    },
    options: [
      { label: 'A', text: '\\(\\frac{1}{12}\\)' },
      { label: 'B', text: '\\(\\frac18\\)' },
      { label: 'C', text: '\\(\\frac16\\)' },
      { label: 'D', text: '\\(\\frac34\\)' },
      { label: 'E', text: '\\(\\frac{11}{12}\\)' },
    ],
    en: {
      title:
        'Two parents are heterozygous for a recessive condition that is controlled by a single autosomal gene with one dominant and one recessive allele. They have a daughter who does not display the condition.',
      content_blocks: [
        {
          type: 'paragraph',
          text: 'Two parents are heterozygous for a recessive condition that is controlled by a single autosomal gene with one dominant and one recessive allele. They have a daughter who does not display the condition.',
          inline: true,
        },
        {
          type: 'paragraph',
          text: 'This daughter has a child with a heterozygous man.',
          inline: true,
        },
        {
          type: 'paragraph',
          text: 'What is the probability that this child displays the condition?',
          inline: true,
        },
        { type: 'paragraph', text: '(Assume no mutations.)', inline: true },
      ],
      images: [],
    },
    cn: {
      title:
        '父母双方均为某种隐性疾病的杂合子携带者，该病由一对显性和隐性等位基因组成的单个常染色体基因控制。他们有一名未表现该病的女儿。',
      content_blocks: [
        {
          type: 'paragraph',
          text: '父母双方均为某种隐性疾病的杂合子携带者，该病由一对显性和隐性等位基因组成的单个常染色体基因控制。他们有一名未表现该病的女儿。',
          inline: true,
        },
        { type: 'paragraph', text: '女儿与一名杂合子男性生育一个孩子。', inline: true },
        { type: 'paragraph', text: '该孩子表现出该病的概率是多少？', inline: true },
        { type: 'paragraph', text: '（假设不发生突变。）', inline: true },
      ],
      images: [],
    },
  },
]

// 错题本在三道诊断题之外收录同卷的化学题，诊断试答仍只使用原来的三科。
export const mistakeSamples: TrialItem[] = [
  ...samples,
  {
    code: 'chemistry',
    label: '化学',
    knowledgeLabel: 'Relative atomic mass (相对原子质量)',
    totalQuestions: 20,
    durationSeconds: 2400,
    answer: 'D',
    reason: {
      cn: '每个氟原子有 9 个电子，所以 X 的质子数为 32 − 3 × 9 = 5。两种同位素分别有 5 和 6 个中子，质量数为 10 和 11。较重的同位素占 80%，所以相对原子质量为 10 × 0.20 + 11 × 0.80 = 10.8。',
      en: 'Each fluorine atom has 9 electrons, so X has 32 − 3 × 9 = 5 protons. The isotopes have 5 and 6 neutrons, giving mass numbers of 10 and 11. The heavier isotope accounts for 80%, so the relative atomic mass is 10 × 0.20 + 11 × 0.80 = 10.8.',
    },
    options: [
      { label: 'A', text: '\\(5.2\\)' },
      { label: 'B', text: '\\(5.8\\)' },
      { label: 'C', text: '\\(10.2\\)' },
      { label: 'D', text: '\\(10.8\\)' },
      { label: 'E', text: '\\(14.2\\)' },
    ],
    en: {
      title: 'What is the relative atomic mass of element X?',
      content_blocks: [
        {
          type: 'paragraph',
          text: 'An element X forms a fluoride with the formula \\(\\mathrm{XF_3}\\). Each molecule of \\(\\mathrm{XF_3}\\) has 32 electrons in total.',
          inline: true,
        },
        {
          type: 'paragraph',
          text: 'Element X has two isotopes. One isotope has the same number of neutrons as protons and the other isotope has a number of neutrons one greater than the number of protons.',
          inline: true,
        },
        {
          type: 'paragraph',
          text: 'The relative abundance of the heavier isotope is 0.80 (80%).',
          inline: true,
        },
        { type: 'paragraph', text: 'What is the relative atomic mass of element X?', inline: true },
      ],
      images: [],
    },
    cn: {
      title: '元素 X 的相对原子质量是多少？',
      content_blocks: [
        {
          type: 'paragraph',
          text: '元素 X 形成化学式为 \\(\\mathrm{XF_3}\\) 的氟化物。每个 \\(\\mathrm{XF_3}\\) 分子共含 32 个电子。',
          inline: true,
        },
        {
          type: 'paragraph',
          text: '元素 X 有两种同位素。一种同位素的中子数与质子数相同，另一种的中子数比质子数多 1。',
          inline: true,
        },
        { type: 'paragraph', text: '较重同位素的相对丰度为 0.80（80%）。', inline: true },
        { type: 'paragraph', text: '元素 X 的相对原子质量是多少？', inline: true },
      ],
      images: [],
    },
  },
]

// 各页按各自的题序编号，由正式题卡按 image_ref 关联对应语言的图形。
export function trialQuestion(item: TrialItem, index: number): Question {
  const number = index + 1
  const localizations = {
    en: { ...item.en, options: item.options },
    cn: { ...item.cn, options: item.options },
  }
  return {
    ...localizations.en,
    localizations,
    id: 'visitor-ESAT-2022-' + item.code,
    number,
    module_code: item.code,
    module_question_number: number,
    examType: 'ESAT',
    source_examType: 'ESAT',
    year: 2022,
    question_type: 'single_choice',
    answer: [item.answer],
  }
}
