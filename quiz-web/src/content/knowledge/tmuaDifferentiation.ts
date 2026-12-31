// TMUA 微分讲义，按考纲节点组织推导、图解与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaDifferentiationFocus } from './tmuaDifferentiationFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '226001',
    title: '导数作为斜率/变化率',
    summary: '从两点间的平均变化率过渡到一点的瞬时变化率，再用斜率确定切线与法线。',
    conceptFlow: {
      eyebrow: '导数作为斜率/变化率',
      title: '两点越来越近，割线的斜率趋向多少？',
      lead: '在 $y=x^2$ 上固定 $P(1,1)$，另取 $Q(1+h,(1+h)^2)$。割线 $PQ$ 的斜率是纵坐标的变化量除以横坐标的变化量。',
      visualPrompt:
        '改变 h 的大小和正负，比较割线与切线。从左右两侧靠近 P 时，斜率有什么共同趋势？',
      observations: [
        {
          title: '割线',
          text: '当 $h\\ne0$ 时，斜率为 $[(1+h)^2-1]/h=2+h$。例如向右走 1，斜率为 3；向左走 1，斜率为 1。',
        },
        {
          title: '切线',
          text: "当 $h\\to0$ 时，两侧的斜率都趋向 2。因此 $f'(1)=2$，切线是 $y-1=2(x-1)$。",
        },
      ],
      steps: [
        {
          label: '定义 01',
          title: '为什么要先化简差商，再让间隔趋于零？',
          paragraphs: [
            '在 $x=a$ 附近取两点，先用非零间隔 $h$ 计算平均变化率。若两侧的差商趋于同一个有限值，就得到导数。',
            "$$f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}.$$",
            '例如 $f(x)=|x|$ 在原点的差商是 $|h|/h$。右侧为 1，左侧为 $-1$，所以图像虽连续，在这里却没有导数。',
          ],
          takeaway: '==直接令 $h=0$ 会得到 $0/0$。导数取的是差商的极限。==',
        },
        {
          label: '几何 02',
          title: '已知斜率，怎样找切点？',
          paragraphs: [
            "设切点为 $(a,f(a))$，切线满足 $y-f(a)=f'(a)(x-a)$。若题目给出整条直线，除了斜率相等，还要验证切点在直线上。",
            "当 $f'(a)\\ne0$ 时，法线斜率为 $-1/f'(a)$。若切线水平，法线为 $x=a$。",
          ],
          takeaway: '==平行只限制方向，相切还要经过同一点。==',
        },
        {
          label: '变化率 03',
          title: '函数值和变化率分别描述什么？',
          paragraphs: [
            "若水量为 $V(t)=12+3t-t^2$ 升，时间以分钟计，则 $V(2)=14$ 升，而 $V'(2)=-1$ 升/分钟，表示此刻水量正在减少。",
            '在第 1 至第 2 分钟之间，$V(1)=V(2)=14$，平均变化率却是零。',
          ],
          takeaway: '==区间看两端的差，某一时刻看该点的导数。==',
        },
      ],
    },
    memory: ["切线经过 $(a,f(a))$，斜率为 $f'(a)$。", '导数的单位是输出量单位除以输入量单位。'],
    pitfalls: [
      '把 $f(a)=0$ 当成切线水平的条件。',
      '把区间平均变化率直接当成端点导数。',
      '水平切线对应竖直法线，不能用零作分母。',
    ],
  },
  {
    code: '226002',
    title: '幂函数求导',
    summary: '先把根式、分式与乘积整理成幂的和，再逐项处理系数和指数。',
    conceptFlow: {
      eyebrow: '幂函数求导',
      title: '同过一个点，为什么切线不同？',
      lead: "在 $x>0$ 上，幂函数 $y=x^n$ 满足 $y'=nx^{n-1}$。所有这些曲线都经过 $(1,1)$，但在该点的斜率恰好是 $n$。",
      visualPrompt: '切换指数，比较切线方向。负指数与正分数指数分别怎样影响斜率？',
      observations: [
        {
          title: '负指数',
          text: '$x^{-1}$ 的导数是 $-x^{-2}$，在 $x=1$ 处斜率为 $-1$。',
        },
        {
          title: '分数指数',
          text: '$\\sqrt{x}=x^{1/2}$ 的导数是 $\\tfrac12x^{-1/2}$，在 $x=1$ 处斜率为 $1/2$。',
        },
      ],
      steps: [
        {
          label: '推导 01',
          title: '系数为什么乘上原指数？',
          paragraphs: [
            '对正整数 $n$，展开 $(x+h)^n$。减去 $x^n$ 后，每一项都含 $h$。其中恰好含一次 $h$ 的项为 $nx^{n-1}h$，因为可以从 $n$ 个因子中的任意一个取出 $h$。',
            '用 $h$ 除后，其余各项仍含 $h$，在 $h\\to0$ 时消失，留下 $nx^{n-1}$。因此 $cx^n$ 的导数是 $cnx^{n-1}$，常数项的导数为零。',
          ],
          takeaway:
            '==这个展开解释了正整数幂的情形。分数幂和负幂使用同一求导法则时，要检查定义域。==',
        },
        {
          label: '整理 02',
          title: '分母是单项式时，先逐项相除',
          paragraphs: [
            '例如 $x>0$ 时，$(x^2-3)/\\sqrt x=x^{3/2}-3x^{-1/2}$。分别求导，得到 $\\tfrac32x^{1/2}+\\tfrac32x^{-3/2}$。',
            '第二项系数变正，是因为 $-3$ 乘以 $-1/2$。指数从 $-1/2$ 减 1 得到 $-3/2$。',
          ],
          takeaway: '==只有分母是单项式时，才能直接逐项用指数相减。==',
        },
        {
          label: '二阶导数 03',
          title: '第二次求导要用哪个指数？',
          paragraphs: [
            "若 $f(x)=2x^3-4x+7$，则 $f'(x)=6x^2-4$，$f''(x)=12x$。一般地，$x>0$ 时，$cx^n$ 的二阶导数为 $cn(n-1)x^{n-2}$。",
            "若题目求 $f''(2)$，应先保留变量求导两次，最后代入 2，得 24。",
          ],
          takeaway: '==二阶导数描述切线斜率的变化率，不能把一阶导数的数值再平方。==',
        },
      ],
    },
    memory: ['幂次乘到系数上，指数减 1。', '二次求导的系数依次乘 $n$ 和 $n-1$。'],
    pitfalls: [
      '把 $x^{-2}$ 的导数写成 $-2x^{-1}$。',
      '把分子与分母各自求导后直接相除。',
      '原式存在不代表导数存在，例如根号函数在零点没有有限导数。',
    ],
  },
  {
    code: '226003',
    title: '导数应用',
    summary: '用导数符号确定增减，再根据题目比较函数值、判断极值或统计不同实根。',
    conceptFlow: {
      eyebrow: '导数应用',
      title: '曲线竖直平移，为什么驻点横坐标不变，零点个数却会变？',
      lead: "设 $f(x)=x^3-3x+c$。常数项求导后消失，所以 $f'(x)=3(x-1)(x+1)$，两个驻点的横坐标始终是 $-1$ 和 1。",
      visualPrompt: '改变 c，观察峰、谷相对横轴的位置。曲线恰好与横轴相切时，怎样统计不同实根？',
      observations: [
        {
          title: '看增减',
          text: '导数符号从左到右依次为正、负、正。故 $x=-1$ 处为极大值 $c+2$，$x=1$ 处为极小值 $c-2$。',
        },
        {
          title: '看交点',
          text: '当 $-2<c<2$ 时，峰在横轴上方、谷在下方，三个单调区间各有一个零点。若 $c=\\pm2$，相切处只算一个不同实根。',
        },
      ],
      steps: [
        {
          label: '判别 01',
          title: '导数为零还需要检查什么？',
          paragraphs: [
            "先解 $f'(x)=0$，再看每个候选点两侧的导数符号。由正变负是极大，由负变正是极小。若两侧同号，函数继续沿原方向变化。",
            "也可用二阶导数。在驻点 $a$ 处，$f''(a)>0$ 表示极小，$f''(a)<0$ 表示极大。若等于零，比较 $x^3$ 与 $x^4$ 在原点的表现，前者没有极值，后者有极小值。",
          ],
          takeaway: '==二阶导数为零时，回到一阶导数的符号。==',
        },
        {
          label: '最值 02',
          title: '闭区间上为什么还要代端点？',
          paragraphs: [
            '在 $[-2,3]$ 上求 $g(x)=x^3-3x$ 的最大值。驻点给出 $g(-1)=2$、$g(1)=-2$，端点给出 $g(-2)=-2$、$g(3)=18$。',
            '因此最大值为 18。若右端点改为开端点，函数能任意接近 18，却取不到它。',
          ],
          takeaway: '==闭区间内处处可导时，比较所有内部驻点与两端点的函数值。==',
        },
        {
          label: '建模 03',
          title: '最短距离可以先优化平方',
          paragraphs: [
            '设曲线上一点为 $(x,x^2)$，到 $(0,1)$ 的距离平方是 $D^2=x^2+(x^2-1)^2$。距离非负，平方保持大小顺序。',
            '求导得 $2x(2x^2-1)$。比较三个驻点，$x=0$ 时距离平方为 1，$x=\\pm1/\\sqrt2$ 时为 $3/4$。两端趋于无穷，最短距离为 $\\sqrt3/2$。',
          ],
          takeaway: '==先限定变量范围，最后把优化的量还原为题目所求。==',
        },
      ],
    },
    memory: [
      '驻点看导数是否为零，极值看两侧是否变号。',
      '闭区间最值别漏端点，实根个数别重复计相切点。',
    ],
    pitfalls: [
      "由 $f'(a)=0$ 直接断定有极值。",
      '把局部极大值当成整个区间上的最大值。',
      '用导数方程的根数代替原方程的根数。',
    ],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaDifferentiation: KnowledgeLesson = {
  code: '226000',
  partial: false,
  title: 'Differentiation · 微分',
  subtitle: '导数的意义、幂函数求导与导数应用',
  intro: '从割线与切线理解瞬时变化率，利用导数的符号判断函数的增减、最值与零点。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-differentiation',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaDifferentiationFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '微分的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '导数与函数的变化。',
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
