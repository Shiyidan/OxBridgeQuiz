// TMUA 积分讲义，按考纲节点组织推导、图解与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaIntegrationFocus } from './tmuaIntegrationFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '227001',
    title: '定积分与面积',
    summary:
      '先判断题目求带符号的累积量，还是几何面积。两条曲线围成的区域，还要检查上下位置是否交换。',
    conceptFlow: {
      eyebrow: '定积分与面积',
      title: '同两块区域，为什么会得到两个答案？',
      lead: '在 $[0,3]$ 上，直线 $y=2x-2$ 与横轴交于 $x=1$。左边的三角形面积为 1，右边的三角形面积为 4。',
      visualPrompt: '比较两种算法，观察横轴下方的部分怎样计入结果。',
      observations: [
        {
          title: '定积分',
          text: '横轴下方记负，上方记正。因此 $\\int_0^3(2x-2)\\,dx=-1+4=3$。',
        },
        {
          title: '总面积',
          text: '两块面积都取正，所以 $\\int_0^3|2x-2|\\,dx=1+4=5$。',
        },
      ],
      steps: [
        {
          label: '分段 01',
          title: '零点、交点和绝对值的分界点各有什么用？',
          paragraphs: [
            '求曲线与横轴之间的面积时，先解 $f(x)=0$，检查每一段的符号。若曲线穿过横轴，需要分别取正再相加。若只是相切且没有变号，就不必拆开。',
            '含绝对值时先看绝对值包住了什么。例如 $|x|(1-x)$ 在 $x=0$ 处要换表达式，在 $x=1$ 处才由正变负。',
          ],
          takeaway: '==只有整个被积函数取绝对值，才保证所有区域都按正面积计算。==',
        },
        {
          label: '两曲线 02',
          title: '用竖直小条判断谁减谁',
          paragraphs: [
            '固定一个 $x$，小条的高度等于上方函数值减下方函数值。若 $f$ 和 $g$ 在区间内交换位置，总面积为 $\\int_a^b|f(x)-g(x)|\\,dx$。',
            '例如 $y=x$ 与 $y=x^2$ 在 0 和 1 相交。区间内 $x>x^2$，故面积为 $1/2-1/3=1/6$。',
          ],
          takeaway: '==即使两条曲线都在横轴下方，仍按上减下求高度。==',
        },
        {
          label: '比较 03',
          title: '不能直接求原函数时怎样比较积分？',
          paragraphs: [
            '在同一个区间 $[a,b]$ 上，若始终有 $f(x)\\ge g(x)$，则差函数的积分非负，所以 $\\int_a^b f(x)\\,dx\\ge\\int_a^b g(x)\\,dx$。',
            '例如 $0<x<1$ 时 $x^2<x<\\sqrt x$，因此同底数 2 的指数函数也保持这个顺序，在 $[0,1]$ 上积分后大小关系不变。',
          ],
          takeaway: '==先统一积分区间，再比较同一横坐标处的高度。==',
        },
      ],
    },
    memory: ['净值允许抵消，总面积逐段取正。', '两曲线之间的面积按上减下计算。'],
    pitfalls: [
      '对整个积分结果取绝对值，漏掉已抵消的面积。',
      '只凭图形位置猜测交点，没有核对区间。',
    ],
  },
  {
    code: '227002',
    title: '幂函数积分',
    summary: '从求导法则反推原函数。根式和分式先写成幂，积分后用求导检查系数。',
    conceptFlow: {
      eyebrow: '幂函数积分',
      title: '为什么指数加 1 后，还要除以新指数？',
      lead: '对 $x>0$，$x^{n+1}$ 的导数是 $(n+1)x^n$。要让导数恰好等于 $x^n$，需把前面的倍数除掉。',
      visualPrompt: '改变指数，比较区间 $[0,1]$ 上的曲线与面积。为什么指数越大，面积反而越小？',
      observations: [
        {
          title: '从图像看',
          text: '当 $0<x<1$ 时，$n$ 越大，$x^n$ 越小。几条曲线经过相同的端点，中间的高度却不同。',
        },
        {
          title: '从公式看',
          text: '图中 $n>0$，代入上下限得 $\\int_0^1 x^n\\,dx=1/(n+1)$，与图像一致。',
        },
      ],
      steps: [
        {
          label: '逆运算 01',
          title: '先写原函数，再决定是否保留常数',
          paragraphs: [
            '在幂函数可用的区间上，对 $n\\ne-1$ 有',
            '$$\\int cx^n\\,dx=\\frac{c}{n+1}x^{n+1}+C.$$',
            '例如 $\\int 6x^2\\,dx=2x^3+C$。任意常数的导数都是零，所以不定积分表示一族原函数。定积分上下限相减时，同一个常数会消去。',
          ],
          takeaway: '==当 $n=-1$ 时分母为零，不能使用这条公式。==',
        },
        {
          label: '整理 02',
          title: '根式分母先改写成负指数',
          paragraphs: [
            '在 $x>0$ 时，$(x+2)/\\sqrt x=x^{1/2}+2x^{-1/2}$，积分得 $\\tfrac23x^{3/2}+4x^{1/2}+C$。',
            '若分母含变量，先检查它在区间内是否为零。不能直接跨过无定义的点代入两端。',
          ],
          takeaway: '==负指数也要加 1。例如 $-3/2+1=-1/2$，新系数会变号。==',
        },
        {
          label: '系数 03',
          title: '括号内还有一次项怎么办？',
          paragraphs: [
            '把 $(3x+1)^2$ 展开成 $9x^2+6x+1$ 可逐项积分。也可以观察到 $(3x+1)^3$ 的导数是 $9(3x+1)^2$。',
            '因此一个原函数是 $(3x+1)^3/9$。与展开后得到的 $3x^3+3x^2+x$ 相比，两者只差常数。',
          ],
          takeaway: '==检验候选原函数时求一次导，留意括号内一次项的系数。==',
        },
      ],
    },
    memory: [
      '指数加 1，系数除以新指数，排除 $n=-1$。',
      '不定积分保留 $C$，定积分用上限值减下限值。',
    ],
    pitfalls: [
      '只改指数，漏掉系数。',
      '把积分的商写成两个积分的商。',
      '对负指数项忘记检查区间内的零分母。',
    ],
  },
  {
    code: '227003',
    title: '微积分基本定理',
    summary: '一个方向由变化率求累积量，另一个方向由累积函数恢复当前的变化率。',
    conceptFlow: {
      eyebrow: '微积分基本定理',
      title: '积分上限移动时，新增的面积由什么决定？',
      lead: '设 $A(x)=\\int_0^x 2t\\,dt=x^2$。横坐标从 $x$ 增加到 $x+h$ 时，新增区域是一条窄梯形。',
      visualPrompt: '固定 x 为 1，逐步缩小 h。比较新增区域的平均高度和左端高度。',
      observations: [
        {
          title: '平均高度',
          text: '新增面积为 $(1+h)^2-1=2h+h^2$，除以宽度 $h$，平均高度为 $2+h$。',
        },
        {
          title: '瞬时变化率',
          text: '当 $h\\to0$，平均高度趋向 2。这个值正是被积函数在 $t=1$ 处的高度。',
        },
      ],
      steps: [
        {
          label: '两个方向 01',
          title: '怎样把微分和积分连起来？',
          paragraphs: [
            "若 $f$ 在区间上连续，令 $A(x)=\\int_a^x f(t)\\,dt$，则 $A'(x)=f(x)$。因为差商 $[A(x+h)-A(x)]/h$ 是一小段上的平均值，区间缩小时它趋向 $f(x)$。",
            "反过来，若 $F'=f$，则 $A$ 与 $F$ 只差常数。又因 $A(a)=0$，故 $A(x)=F(x)-F(a)$，从而 $\\int_a^b f(t)\\,dt=F(b)-F(a)$。",
          ],
          takeaway: '==积分变量 $t$ 只在积分内部使用，决定累积量如何变化的是端点 $x$。==',
        },
        {
          label: '端点 02',
          title: '上限每次移动多远？',
          paragraphs: [
            "若 $A(x)=\\int_1^{3x}f(t)\\,dt$，当 $x$ 增加 $h$，上限就增加 $3h$。因此 $A'(x)=3f(3x)$。",
            "若变量在下限，先反转方向。例如 $B(x)=\\int_x^4 f(t)\\,dt$，则 $B'(x)=-f(x)$。",
          ],
          takeaway: '==两端都变化时，上端贡献减下端贡献，各自乘以端点的变化率。==',
        },
        {
          label: '读图 03',
          title: '累积量何时到达峰值？',
          paragraphs: [
            '对 $A(x)=\\int_a^x f(t)\\,dt$，若 $f$ 从正变负，则 $A$ 从递增变为递减，在变号处出现极大值。',
            '若 $f$ 仅与横轴相切而不变号，$A$ 的切线会水平，但增减方向保持不变。',
          ],
          takeaway: '==判断累积函数的增减，看被积函数的正负。==',
        },
      ],
    },
    memory: ["$F'=f$ 时，积分给出 $F(b)-F(a)$。", '变上限看移动速度，变下限还要变号。'],
    pitfalls: ['把积分的值和被积函数的端点值混为一谈。', '将变上限直接代入，忽略其变化率。'],
  },
  {
    code: '227004',
    title: '合并积分',
    summary: '同一函数先看区间能否首尾相接，同一区间再看被积式能否相加或抵消。',
    conceptFlow: {
      eyebrow: '合并积分',
      title: '折返经过同一段，积分怎样抵消？',
      lead: '记 $I(a,b)=\\int_a^b f(x)\\,dx$。只要相关积分存在，$I(a,b)+I(b,c)=I(a,c)$，中间点不必夹在两端之间。',
      visualPrompt: '先从 0 到 2，再改变终点 b。观察第二段折返时，哪些区间被抵消。',
      observations: [
        {
          title: '顺向',
          text: '若 $b=4$，两段首尾相接，$I(0,2)+I(2,4)=I(0,4)$。',
        },
        {
          title: '反向',
          text: '若 $b=1$，则 $I(2,1)=-I(1,2)$。原来经过的 $[1,2]$ 被扣除，只留 $I(0,1)$。',
        },
      ],
      steps: [
        {
          label: '区间 01',
          title: '重叠的部分到底算了几次？',
          paragraphs: [
            '若已知 $I(0,5)=9$、$I(0,2)=4$，则 $I(2,5)=9-4=5$。若要计算 $I(0,3)+I(2,5)$，区间 $[2,3]$ 被计算了两次。',
            '因此 $I(0,3)+I(2,5)=I(0,5)+I(2,3)$。仅知道全段的积分还不够。',
          ],
          takeaway: '==把所有端点按大小标出，再逐段记录方向和次数。==',
        },
        {
          label: '线性 02',
          title: '同区间先化简再计算',
          paragraphs: [
            '同上下限的积分可以按常数系数合并。例如 $(u+v)^2-(u-v)^2=4uv$，若 $u=\\sqrt x,v=1/\\sqrt x$，两项相减后只剩 4。',
            '若区间为 $[1,3]$，积分结果就是 $4(3-1)=8$，无需分别处理每个平方项。',
          ],
          takeaway: '==积分对加减和常数倍具有线性，不能把乘积的积分拆成积分的乘积。==',
        },
        {
          label: '对称 03',
          title: '平移或反射后检查区间',
          paragraphs: [
            '在 $\\int_0^2 f(x+3)\\,dx$ 中，输入从 3 走到 5，故结果为 $I(3,5)$。若输入是 $2x$，输入走得快一倍，积分需乘 $1/2$。',
            '在对称区间 $[-a,a]$ 上，可积奇函数的积分为 0，可积偶函数的积分是右半段的两倍。',
          ],
          takeaway: '==只有函数和区间同时满足对应的对称条件，才能直接抵消或翻倍。==',
        },
      ],
    },
    memory: ['交换上下限，积分变号。', '同函数拼区间，同区间合并被积式。'],
    pitfalls: ['重复计算重叠区间。', '只改变函数输入，忘记同步改变上下限和宽度。'],
  },
  {
    code: '227005',
    title: '梯形法则',
    summary: '用相邻采样点之间的弦代替曲线，先算宽度和权重，再判断估计偏大还是偏小。',
    conceptFlow: {
      eyebrow: '梯形法则',
      title: '增加梯形个数，为什么估计值变小？',
      lead: '用等宽梯形估算 $\\int_0^2x^2\\,dx$。每一段的弦都在抛物线上方，因此梯形总面积比精确值 $8/3$ 大。',
      visualPrompt: '增加分段数，观察弦与曲线之间的间隙。比较两次估计时保持积分区间不变。',
      observations: [
        {
          title: '一个梯形',
          text: '两端高度为 0 和 4，宽为 2，估计值为 $2(0+4)/2=4$。',
        },
        {
          title: '两个梯形',
          text: '中点高度为 1，分段后估计值为 $(0+1)/2+(1+4)/2=3$，仍然偏大。',
        },
      ],
      steps: [
        {
          label: '权重 01',
          title: '为什么中间的高度要乘 2？',
          paragraphs: [
            '将 $[a,b]$ 等分为 $n$ 段，令 $h=(b-a)/n$，$y_i=f(a+ih)$。每段贡献 $h(y_i+y_{i+1})/2$。',
            '$$T_n=\\frac h2\\left(y_0+2\\sum_{i=1}^{n-1}y_i+y_n\\right).$$',
            '首尾各属于一个梯形，内部每个点同时是前一段的右端和后一段的左端。若各段不等宽，就分别计算各段贡献。',
          ],
          takeaway: '==有 $n$ 个梯形，就有 $n+1$ 个采样点。==',
        },
        {
          label: '偏差 02',
          title: '递增函数一定被高估吗？',
          paragraphs: [
            '$x^2$ 与 $\\sqrt x$ 在 $[0,1]$ 都递增。前者的弦在曲线上方，后者的弦在下方，估计方向相反。',
            "若整个区间上 $f''(x)\\ge0$，梯形估计不低于积分值。若 $f''(x)\\le0$，估计不高于积分值。",
          ],
          takeaway: '==看弦与曲线的相对位置。若弯曲方向改变，局部误差可能互相抵消。==',
        },
        {
          label: '变换 03',
          title: '哪些变换会翻转误差？',
          paragraphs: [
            '在同一组采样点下，常数函数的梯形估计精确。将 $f$ 换为 $f+c$，估计值与真实积分都增加 $c(b-a)$。',
            '若改为 $c-f$，原来的误差变为相反数。因此可以由一条曲线的高估直接推出另一条曲线的低估。',
          ],
          takeaway: '==比较误差时先确认区间、节点和权重是否对应。==',
        },
      ],
    },
    memory: ['等宽时首尾各一次，中间各两次。', '弦在上方则高估，在下方则低估。'],
    pitfalls: ['把采样点数当成梯形数。', '用函数的增减方向判断误差。', '把估计值当成精确积分。'],
  },
  {
    code: '227006',
    title: '微分方程',
    summary: '已知变化率只含自变量时，积分恢复函数，再用初始条件确定唯一的曲线。',
    conceptFlow: {
      eyebrow: '微分方程',
      title: '为什么同一个变化率能对应不同的曲线？',
      lead: '若 $dy/dx=2x$，则 $y=x^2+C$。所有解在相同横坐标处有相同斜率，但可以处在不同高度。',
      visualPrompt: '改变初值，比较曲线在 0 和 1 两处的高度。哪一个量始终不变？',
      observations: [
        {
          title: '初值',
          text: '在 $x=0$ 代入得 $C=y(0)$。若给的是 $y(1)=4$，则要解 $1+C=4$，所以 $C=3$。',
        },
        {
          title: '变化量',
          text: '无论初值是多少，$y(1)-y(0)=\\int_0^1 2x\\,dx=1$。',
        },
      ],
      steps: [
        {
          label: '初值 01',
          title: '只求另一个时刻的值，可以直接算增量',
          paragraphs: [
            "若 $y'=g(x)$ 且 $y(a)=b$，在变化率连续的区间内，有 $y(x)=b+\\int_a^x g(t)\\,dt$。用已知点作下限，起始值自动满足。",
            "例如 $y'=4-2x$，$y(1)=5$。从 1 到 3 的变化量为 $[4x-x^2]_1^3=0$，所以 $y(3)=5$。中途先增加再减少，两段变化抵消。",
          ],
          takeaway: '==变化率积分得到净变化量。求最终值还要加初始值。==',
        },
        {
          label: '分段 02',
          title: '变化率含绝对值时，如何接好两段？',
          paragraphs: [
            "若 $y'=|x-1|$，$y(0)=0$，则 $x\\le1$ 时 $y=x-x^2/2$，所以 $y(1)=1/2$。",
            '从 1 继续积分，$x>1$ 时 $y=1/2+(x-1)^2/2$。两段在分界点相接，且导数都趋向零。',
          ],
          takeaway: '==先求分界点的函数值，再把它作为下一段的初值。==',
        },
        {
          label: '验证 03',
          title: '怎样排除看似正确的候选解？',
          paragraphs: [
            '先对候选式求导，看是否在题设区间内处处等于给定变化率。若两个候选式只差一个常数，求导无法区分它们，就代入初值。',
            "若 $y'\\ge0$，解应当不下降。可先用这一点排除方向错误的图像。",
          ],
          takeaway: '==验证特解要同时满足微分方程和初始条件。==',
        },
      ],
    },
    memory: ['只求终值时，初值加变化率的定积分。', '分段解要在分界点衔接。'],
    pitfalls: [
      '把初始函数值直接当成积分常数。',
      '把净变化量当成最终值。',
      '对绝对值不分段就直接积分。',
    ],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaIntegration: KnowledgeLesson = {
  code: '227000',
  partial: false,
  title: 'Integration · 积分',
  subtitle: '面积、幂函数积分、微积分基本定理、合并积分、梯形法则与微分方程',
  intro: '从带符号的面积出发，理解累积量与变化率的关系，选择精确计算或数值估算。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-integration',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaIntegrationFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '积分的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '积分与变化率。',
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
