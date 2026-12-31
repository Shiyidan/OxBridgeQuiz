// TMUA 指数与对数讲义，按考纲节点组织推导、图解与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaLogarithmFocus } from './tmuaLogarithmFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '225001',
    title: '指数函数与图像',
    summary: '看底数判断增减，读出指数的范围，再确定函数值能否取到边界。',
    conceptFlow: {
      eyebrow: '指数函数与图像',
      title: '底数变大，函数值就一定变大吗？',
      lead: '对 $a>0$，$a^0=1$，所以图像都经过 $(0,1)$。在 $x=1$ 处读到的是底数 $a$，在 $x=-1$ 处读到的却是 $1/a$。',
      visualPrompt: '切换底数，比较两个标记点的高度。把底数换成倒数时，图像关于哪条轴对称？',
      observations: [
        {
          title: '左右对照',
          text: '当 $x>0$ 时，底数越大，$a^x$ 越大。当 $x<0$ 时，$a^x=1/a^{-x}$，大小关系反过来。',
        },
        {
          title: '倒数底数',
          text: '$(1/a)^x=a^{-x}$，两图关于纵轴对称。取 $a=1$ 时图像退化为水平直线 $y=1$。',
        },
      ],
      steps: [
        {
          label: '单调性 01',
          title: '向右走相同的距离，函数值乘同一个数',
          paragraphs: [
            '横坐标增加 $h>0$ 时，$a^{x+h}/a^x=a^h$。若 $a>1$，倍率大于 1，函数递增。若 $0<a<1$，倍率小于 1，函数递减。',
            '例如 $(1/3)^{2x-1}>1/9$。右边写成 $(1/3)^2$，由于底数小于 1，得到 $2x-1<2$，即 $x<3/2$。',
          ],
          takeaway: '==同底比较指数前，先看底数在 1 的哪一侧。==',
        },
        {
          label: '平移 02',
          title: '怎样从图像读出取值范围？',
          paragraphs: [
            '当 $a\\ne1$ 时，$a^x$ 遍历所有正数。图像无限接近横轴，但始终在横轴上方。',
            '例如 $y=3-2^{x-1}$，先右移 1，再关于横轴反射，最后上移 3。水平渐近线为 $y=3$，值域为 $(-\\infty,3)$。',
          ],
          takeaway: '==证明有上界后，还要判断是否能取到，才能说有最大值。==',
        },
        {
          label: '复合 03',
          title: '指数有上下界时，先确定换元范围',
          paragraphs: [
            '若 $-1\\le u\\le2$，则 $1/2\\le 2^u\\le4$。令 $t=2^u$ 后，二次式只需在这段区间内研究。',
            '例如 $t^2-10t=(t-5)^2-25$。顶点 $t=5$ 在区间外，最小值在最靠近 5 的端点 $t=4$ 取得，为 $-24$。',
          ],
          takeaway: '==只有原指数能取到对应值，换元后的极值才有效。==',
        },
      ],
    },
    memory: ['$a^x>0$，图像经过 $(0,1)$。', '底数在 0 与 1 之间时，指数越大，函数值越小。'],
    pitfalls: [
      '把底数大小和函数随横坐标的增减混为一谈。',
      '把渐近线当成可以取到的极值。',
      '换元后直接使用二次函数顶点，忽略新变量范围。',
    ],
  },
  {
    code: '225002',
    title: '对数律',
    summary: '从指数的逆运算理解对数，先检查底数与真数，再决定拆分、合并还是换底。',
    conceptFlow: {
      eyebrow: '对数律',
      title: '为什么乘法取对数后变成加法？',
      lead: '当 $a>0$ 且 $a\\ne1$ 时，$\\log_a u=p$ 等价于 $a^p=u$，其中 $u>0$。对数给出的是指数。',
      visualPrompt: '改变起点 u。上排的数每次乘 2，下排的指数就向右移动一格。',
      observations: [
        {
          title: '乘法变加法',
          text: '写成 $u=a^p,v=a^q$，则 $uv=a^{p+q}$，所以 $\\log_a(uv)=\\log_a u+\\log_a v$。',
        },
        {
          title: '加法不能拆',
          text: '$\\log_2(2+4)=\\log_2 6$，而 $\\log_2 2+\\log_2 4=3$。右边对应的真数是 8。',
        },
      ],
      steps: [
        {
          label: '运算 01',
          title: '商与幂怎样化简？',
          paragraphs: [
            '对 $u,v>0$，指数相减对应相除，故 $\\log_a(u/v)=\\log_a u-\\log_a v$。指数相乘对应乘方，故 $\\log_a(u^k)=k\\log_a u$。',
            '若只知道 $x\\ne0$，应写 $\\log_a(x^2)=2\\log_a|x|$。例如 $x=-3$ 时左边有意义，但 $\\log_a(-3)$ 在实数范围内无定义。',
          ],
          takeaway: '==拆成多个对数时，每个新真数都必须为正。==',
        },
        {
          label: '换底 02',
          title: '底数与真数交替出现时怎样消去？',
          paragraphs: [
            '设 $p=\\log_a b$。对 $a^p=b$ 两边取相同底数的对数，得 $p=\\log b/\\log a$。',
            '于是 $\\log_a b\\cdot\\log_b c=\\log_a c$。若 $c=a$，乘积为 1，说明 $\\log_a b$ 与 $\\log_b a$ 互为倒数。',
          ],
          takeaway: '==作为底数的量必须为正且不等于 1。==',
        },
        {
          label: '定义域 03',
          title: '先合并再求解会多出哪些根？',
          paragraphs: [
            '解 $\\log_2(x-1)+\\log_2(x-3)=3$，原式要求 $x>3$。合并后得到 $(x-1)(x-3)=8$。',
            '整理为 $(x-5)(x+1)=0$。当 $x=-1$ 时两个负数的积为正，但两个对数均无定义，故只取 $x=5$。',
          ],
          takeaway: '==同底对数相等可比较真数。比较大小时，底数小于 1 要反向。==',
        },
      ],
    },
    memory: ['乘积变和，商变差，正真数的幂可提指数。', '换底时真数在分子，底数在分母。'],
    pitfalls: [
      '用乘积法则拆分真数中的加法。',
      '把 $(\\log_a x)^2$ 当成 $\\log_a(x^2)$。',
      '合并对数后只检查乘积为正。',
    ],
  },
  {
    code: '225003',
    title: '指数方程',
    summary: '能同底就比较指数。遇到倍指数或互为倒数的项，换元后先筛根，再还原。',
    conceptFlow: {
      eyebrow: '指数方程',
      title: '换元后的两个根一定对应两个实数解吗？',
      lead: '解 $2^x+2^{-x}=k$，令 $t=2^x>0$。每个正的 $t$ 恰好对应一个实数 $x$，因此只数曲线 $y=t+1/t$ 在 $t>0$ 上与水平线的交点。',
      visualPrompt: '移动水平线，比较它在最低点上下的交点个数。注意图中横轴是 t。',
      observations: [
        {
          title: '为什么最低为 2？',
          text: '$t+1/t-2=(t-1)^2/t\\ge0$，且仅在 $t=1$ 时取等号，对应 $x=0$。',
        },
        {
          title: '为什么解成对？',
          text: '将 $t$ 换为 $1/t$，函数值不变。两个不同正根互为倒数，还原得到的两个指数互为相反数。',
        },
      ],
      steps: [
        {
          label: '同底 01',
          title: '先分清指数里的加法和指数项之间的加法',
          paragraphs: [
            '当 $a>0,a\\ne1$ 时，$a^u=a^v$ 等价于 $u=v$。例如 $8^{x-1}=4^{x+1}$ 可化成 $3x-3=2x+2$，得 $x=5$。',
            '若是 $2^{x+1}+2^x=12$，先提出 $2^x$，得到 $3\\cdot2^x=12$，故 $x=2$。',
          ],
          takeaway: '==同底幂相乘才能直接加指数。==',
        },
        {
          label: '换元 02',
          title: '怎样选出共同的指数项？',
          paragraphs: [
            '看到 $9^x$ 和 $3^x$，令 $t=3^x$。例如 $9^x-3^x-6=0$ 化为 $(t-3)(t+2)=0$。',
            '代数根为 3 和 $-2$。只有 3 属于 $3^x$ 的值域，所以原方程只有 $x=1$。',
          ],
          takeaway: '==判别式只告诉你代数实根数，还要筛选正根并去重。==',
        },
        {
          label: '还原 03',
          title: '求解的和，有时不必逐个求根',
          paragraphs: [
            '若 $t=a^x$ 的两个不同正根为 $t_1,t_2$，则 $x_1+x_2=\\log_a(t_1t_2)$。根的乘积可由二次方程的系数直接得到。',
            '若换元改为 $t=a^{2x}$，还原时要除以 2。若求最大解且 $0<a<1$，应选较小的正根。',
          ],
          takeaway: '==先确认题目要求的是原变量还是换元后的量。==',
        },
      ],
    },
    memory: ['$t=a^x$ 时只保留正根，且 $a\\ne1$。', '互为倒数的正根对应互为相反数的指数。'],
    pitfalls: [
      '两边取对数时把和式拆成对数之和。',
      '重根计两次，或将零当成指数函数值。',
      '令 $t=a^{2x}$ 后忘记把对数值除以 2。',
    ],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaLogarithms: KnowledgeLesson = {
  code: '225000',
  partial: false,
  title: 'Exponentials and logarithms · 指数与对数',
  subtitle: '指数函数与图像、对数律、指数方程',
  intro: '用图像判断取值范围，从逆运算推导对数律，再用换元和等价变形分析解数。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-logarithms',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaLogarithmFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '指数与对数的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '指数函数与对数运算。',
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
