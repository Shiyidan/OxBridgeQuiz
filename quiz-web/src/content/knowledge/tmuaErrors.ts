// TMUA 逻辑与证明 证明错误识别讲义，按考纲节点组织方法与推理。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaErrorsFocus } from './tmuaErrorsFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '233001',
    title: '识别证明错误',
    summary: '从最后可信的一行出发，找出第一次缺少依据的推断，并给出修正。',
    conceptFlow: {
      eyebrow: '识别证明错误',
      title: '从两个相等的数，怎么会推出 2 = 1？',
      lead: '令 $a=b\\ne0$。结论显然荒唐，但指出荒唐之处还没有回答题目。我们要找的是第一处无法从上文得到的式子。',
      visualPrompt: '点击你认为最先出错的一行，核对它使用了什么条件。',
      observations: [
        {
          title: '保留条件',
          text: '乘以 a 后，原条件 $a=b$ 依然有效。因此后面出现的 $a-b$ 已知等于零。',
        },
        {
          title: '检查依据',
          text: '把公因式写出来完全合法。要把它从等式两边消去，还需证明它非零。',
        },
      ],
      steps: [
        {
          label: '定位 01',
          title: '逐行检验时，先把后文遮住',
          paragraphs: [
            '对第 $k$ 行，暂时只接受题设和前 $k-1$ 行。问能否让这些条件全部成立，却让第 $k$ 行不成立。找得到这样的取值，就定位了推理断点。',
            '取 $a=b=1$。分解后等式为 $2\\cdot0=1\\cdot0$，约去零却得到 $2=1$。这个取值同时验证了上行和否定了下行。',
          ],
          takeaway: '==首错看相邻两步的依据，不能只看最后一个假结论。==',
        },
        {
          label: '辨别 02',
          title: '后面算对了，能挽救前面的错误吗？',
          paragraphs: [
            '若把 $(x+1)^2$ 展开成 $x^2+1$，再从两边减去 1，第二个动作本身合规。真正遗漏的是展开时的交叉项 $2x$。',
            '取 $x=0$ 恰好看不出问题。取 $x=1$ 则左边为 4，错误展开式为 2。特例可以揭示错误，碰巧相等却无法验证恒等式。',
          ],
          takeaway: '==分开检查代数运算是否正确、输入的等式是否已经成立。==',
        },
        {
          label: '边界 03',
          title: '证明所有情形时，谁被悄悄排除了？',
          paragraphs: [
            '有人从 $x^2=x$ 两边除以 $x$ 得到 $x=1$。如果命题只说“1 是一个解”，代入即可。若声称“只有一个解”，就必须追查零值。',
            '把原式写成 $x(x-1)=0$，两支分别给出 0 和 1。若原题另有 $x>0$，相同的除法就有了依据。',
          ],
          takeaway: '==同一行是否有效取决于已有条件和要证明的范围。==',
        },
        {
          visual: 'tmua-proof-practice',
          label: '方向 04',
          title: '结论碰巧正确，证明仍可能失败',
          paragraphs: [
            '有人说“4 的倍数都是偶数，8 是偶数，所以 8 是 4 的倍数”。三个陈述都真，问题出在把充分条件反向使用。',
            '把 8 换成 6，前两句话仍真，最后一句变假。这说明仅凭偶数身份不够。原结论可以独立地由 $8=4\\times2$ 证明。',
          ],
          takeaway: '==反例可以推翻推理规则，同时保留原题的具体结论。==',
        },
        {
          label: '修正 05',
          title: '如何判断修正是否完成？',
          paragraphs: [
            '回到开头的错误证明。如果补上 $a\\ne b$，虽能约分，却与题设矛盾。这样没有解决原问题。',
            '保留 $a=b$，分解后的式子只给出 $0=0$，无法比较剩余因子。至此应停止推导。若题目给出了待证猜想，另行判断它是否有反例。',
          ],
          takeaway: '==修正必须与原题设相容，并说明还能得到什么。==',
        },
      ],
    },
    memory: ['定位首错时只使用此前已成立的结论。', '结论真假和论证有效性要分别判断。'],
    pitfalls: ['把明显荒唐的末行当成第一处错误。', '补上一个与题设冲突的条件来挽救除法。'],
  },
  {
    code: '233002',
    title: '常见数学谬误',
    summary: '追踪每次变形对解集的影响，辨认增根、漏根和误用逆命题。',
    conceptFlow: {
      eyebrow: '常见数学谬误',
      title: '平方之后得到两个根，原方程也有两个解吗？',
      lead: '求解 $\\sqrt{x+2}=x$。平方给出候选值，判断解的个数还要看原式对两边符号的要求。',
      visualPrompt: '选择最先出错的一行，观察负值在哪一步被误收。',
      observations: [
        {
          title: '必要条件',
          text: '原式左边取非负平方根，所以任何真解都满足 $x\\ge0$。',
        },
        {
          title: '反向检查',
          text: '$x=-1$ 时两边平方后都为 1，原式两边却分别为 1 和 $-1$。',
        },
      ],
      steps: [
        {
          label: '解集 01',
          title: '把每一次变形看成两个方向',
          paragraphs: [
            '记原式的解集为 $S$，变形后为 $T$。若原式成立必有新式成立，则 $S\\subseteq T$。解新式可以找全候选值，仍可能多收。',
            '反过来，若只知道新式能推出原式，则 $T\\subseteq S$。此时逐一验算新解都正确，也可能没有找全。',
          ],
          takeaway: '==要声称解集完全相同，需要两个方向都成立。==',
        },
        {
          label: '增根 02',
          title: '平方什么时候可以直接写等价？',
          paragraphs: [
            '实数 $A^2=B^2$ 表示 $A=B$ 或 $A=-B$。已知两边均非负时，可以排除异号造成的额外可能。',
            '因此开头的原方程等价于 $x^2=x+2$ 且 $x\\ge0$。由 $(x-2)(x+1)=0$ 得唯一解 2。若先平方再验根，同样有效。',
          ],
          takeaway: '==平方推到候选式合法，未经检查把候选值全部收下才有问题。==',
        },
        {
          label: '漏根 03',
          title: '为什么代回检验找不回被约掉的解？',
          paragraphs: [
            '例如 $x(x-3)=2(x-3)$。直接约分只剩 $x=2$，代回确实成立。但那一步已经丢掉 $x=3$，后面便不会检验它。',
            '移项得到 $(x-2)(x-3)=0$，或先分 $x=3$ 与 $x\\ne3$ 两种情况。若原式分母含 $x-3$，则先按定义域排除 3。',
          ],
          takeaway: '==验根能剔除多收的值，找漏根要回看被排除的分支。==',
        },
        {
          visual: 'tmua-proof-practice',
          label: '不等式 04',
          title: '除数符号未知时，方向也未知',
          paragraphs: [
            '从 $x(x-2)>0$ 推出 $x>2$，隐含了 $x>0$。取 $x=-1$，原式左侧为 3，能立即揭示遗漏。',
            '若 $x<0$，除以负数要反向，得 $x-2<0$，这一支所有负数都满足。若 $x>0$，得到 $x>2$。零不满足严格不等式。',
          ],
          takeaway: '==分支内取交集，最后把各分支的解取并集。==',
        },
        {
          label: '函数 05',
          title: '两边函数值相同，输入就相同吗？',
          paragraphs: [
            '由 $f(a)=f(b)$ 推出 $a=b$，需要函数在允许的输入范围内一一对应。例如 $\\sin30^\\circ=\\sin150^\\circ$，两个角并不相同。',
            '若两角都限制在 $[-90^\\circ,90^\\circ]$，正弦严格递增，便可反推相等。平方函数限制在非负半轴上也有同样的性质。',
          ],
          takeaway: '==检查反向推理时，先找允许范围内能否有两个输入对应同一输出。==',
        },
      ],
    },
    memory: ['真解都能推出的方程可用来找候选值。', '若操作可能删去解，单靠验根无法证明完整性。'],
    pitfalls: ['见到平方就认定该行必错。', '从平方大于 1 直接推出原数大于 1。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaErrors: KnowledgeLesson = {
  code: '233000',
  partial: false,
  title: 'Identifying Errors in Proofs · 证明错误识别',
  subtitle: '定位首错、检验条件与修正论证',
  intro: '沿着推理逐步核对依据，区分命题真假、证明有效性和解集变化。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-errors',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaErrorsFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '证明错误识别的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '证明错误识别与数学推理。',
    },
    {
      id: 'tmua-logic',
      title: 'UAT-UK · Notes on Logic and Proof',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2025/06/25160507/Notes_on_Logic_and_Proof_June2025.pdf',
      note: '推理方向、验证与反例。',
    },
    {
      id: 'tmua-archive',
      title: 'UAT-UK · TMUA 官方试题与练习材料',
      url: 'https://esat-tmua.ac.uk/tmua-preparation-materials/',
      note: '参考两卷的数学应用与推理。',
    },
  ],
}
