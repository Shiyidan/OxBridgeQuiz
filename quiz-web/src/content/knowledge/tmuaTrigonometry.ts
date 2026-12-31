// TMUA 三角讲义，按考纲节点组织推导、图解与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaTrigFocus } from './tmuaTrigFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '224001',
    title: '正弦/余弦定理与三角形面积',
    summary: '先看已知角夹在哪两边之间，再判断能否唯一确定三角形。',
    conceptFlow: {
      eyebrow: '正弦/余弦定理与三角形面积',
      title: '两边和一个角，为什么可能画出两个三角形？',
      lead: '约定 $a,b,c$ 分别对角 $A,B,C$。固定 $A$ 和 $AC=b$ 后，点 $B$ 必须同时在射线 $AB$ 上和以 $C$ 为圆心、$a$ 为半径的圆上。',
      visualPrompt: '改变 a，数一数圆与射线有几个交点。与 A 重合的点不能作为顶点 B。',
      observations: [
        {
          title: '临界距离',
          text: '取 $A=30^\\circ,b=6$。从 $C$ 到射线的距离 $h=b\\sin A=3$。当 $a<3$ 时无解，$a=3$ 时有一个直角三角形。',
        },
        {
          title: '两种位置',
          text: '当 $3<a<6$ 时，垂足两侧各有一个可行点。当 $a\\ge6$ 时，靠近射线起点的交点落在 $A$ 或其后方，只剩一个解。',
        },
      ],
      steps: [
        {
          label: '选式 01',
          title: '有对边先找正弦，有夹角可用余弦',
          paragraphs: [
            '用同一条高表示两次，得 $b\\sin A=a\\sin B$。因此 $a/\\sin A=b/\\sin B=c/\\sin C$。知道一组对边与角时，可以直接求另一边或另一角。',
            '若给出两边及夹角，沿一边作投影，得 $a^2=(c-b\\cos A)^2+(b\\sin A)^2=b^2+c^2-2bc\\cos A$。给三边时反解 $\\cos A$，在 $(0,\\pi)$ 内唯一确定角。',
          ],
          takeaway: '==正弦定理求角时，还要试补角并检查内角和。==',
        },
        {
          label: '面积 02',
          title: '面积给出的是哪个角的正弦？',
          paragraphs: [
            '以 $c$ 为底，高为 $b\\sin A$，所以 $S=\\tfrac12bc\\sin A$。若 $b=4,c=6,S=6$，则 $\\sin A=1/2$，可能是 $30^\\circ$ 或 $150^\\circ$。',
          ],
          takeaway: '==两边固定时，最大面积为 $bc/2$，在夹角为直角时取得。==',
        },
        {
          label: '范围 03',
          title: '用最长边判断角的范围',
          paragraphs: [
            '若 $a$ 最长，比较 $a^2$ 与 $b^2+c^2$。前者较大时 $\\cos A<0$，故 $A$ 为钝角。',
            '参数题先保留 $|b-c|<a<b+c$。等号对应三点共线，即使代入余弦式能得到数值，也不能取到。',
          ],
          takeaway: '==在三角形内，余弦值越小，对应角越大。==',
        },
      ],
    },
    memory: ['正弦配对边，面积用夹角。', '两边及非夹角可能有两解。'],
    pitfalls: ['把边长与相邻角配对。', '反求正弦对应角时只保留锐角。', '把退化三角形计入解数。'],
  },
  {
    code: '224002',
    title: '弧度制',
    summary: '用弧长和半径的比表示角，分清弧长、周长与面积。',
    conceptFlow: {
      eyebrow: '弧度制',
      title: '同一个圆心角，半径改变时什么保持不变？',
      lead: '弧度数 $\\theta=s/r$，其中 $s$ 是所对弧长。整圆的弧长为 $2\\pi r$，所以一周为 $2\\pi$ 弧度。',
      visualPrompt: '固定圆心角为 1 弧度，改变半径，比较弧长和面积的变化。',
      observations: [
        {
          title: '长度',
          text: '当 $\\theta=1$ 时，弧长恰好等于半径。半径加倍，弧长也加倍。',
        },
        {
          title: '面积',
          text: '同一角度占整圆的比例固定，半径加倍时，扇形面积变为四倍。',
        },
      ],
      steps: [
        {
          label: '换算 01',
          title: '只转换表示角的数',
          paragraphs: [
            '由 $180^\\circ=\\pi$ 弧度，角度数乘 $\\pi/180$ 得弧度数。例如 $150^\\circ=5\\pi/6$。反向换算乘 $180/\\pi$。',
            '若 $x=\\pi/3$，则 $x\\cos x=(\\pi/3)\\cos60^\\circ=\\pi/6$。外面的 $x$ 是数值因子，仍取 $\\pi/3$。',
          ],
          takeaway: '==没有度数符号的 $\\sin 1$ 表示 1 弧度的正弦。==',
        },
        {
          label: '扇形 02',
          title: '用圆心角占整周的比例',
          paragraphs: [
            '扇形占整圆的 $\\theta/(2\\pi)$。分别乘圆周长和圆面积，得 $s=r\\theta$、$S=\\tfrac12r^2\\theta$。',
            '消去角得 $S=rs/2$。若已知周长 $P$，先用 $s=P-2r$ 求弧长。',
          ],
          takeaway: '==弧长和面积公式中的角必须用弧度。==',
        },
        {
          label: '弓形 03',
          title: '直边换成弦，面积怎样算？',
          paragraphs: [
            '对 $0<\\theta<\\pi$，小弓形由扇形去掉两条半径夹出的三角形，面积为 $\\tfrac12r^2(\\theta-\\sin\\theta)$。',
            '弦长为 $2r\\sin(\\theta/2)$。题目问弓形周长时，将弦长与弧长相加。',
          ],
          takeaway: '==先看边界是两条半径，还是一条弦。==',
        },
      ],
    },
    memory: ['$180^\\circ=\\pi$ 弧度。', '$s=r\\theta$，$S=rs/2$。'],
    pitfalls: [
      '把度数直接代入弧长公式。',
      '换算三角函数的输入时连外部系数也改了。',
      '由扇形周长反求弧长时只减一条半径。',
    ],
  },
  {
    code: '224003',
    title: '三角函数精确值',
    summary: '先用特殊三角形确定大小，再用单位圆确定符号。',
    conceptFlow: {
      eyebrow: '三角函数精确值',
      title: '同一个参考角，哪些值会变号？',
      lead: '单位圆上角 $\\theta$ 的终点为 $P(\\cos\\theta,\\sin\\theta)$。横坐标给余弦，纵坐标给正弦，横坐标非零时二者之比 $y/x$ 给正切。',
      visualPrompt: '依次选择四个象限的角，观察点的投影。它们与横轴的锐角都是 30°。',
      observations: [
        {
          title: '左右对称',
          text: '$30^\\circ$ 与 $150^\\circ$ 的纵坐标相等，横坐标相反，故正弦相同、余弦异号。',
        },
        {
          title: '对径点',
          text: '角增加 $180^\\circ$，两个坐标同时变号，正切保持不变。',
        },
      ],
      steps: [
        {
          label: '特殊角 01',
          title: '从两种直角三角形恢复精确值',
          paragraphs: [
            '将边长为 2 的等边三角形沿高平分，得到边长比 $1:\\sqrt3:2$。因此 $\\sin30^\\circ=1/2$，$\\cos30^\\circ=\\sqrt3/2$，$\\tan30^\\circ=\\sqrt3/3$。换到 $60^\\circ$，对边和邻边互换。',
            '等腰直角三角形的边长比为 $1:1:\\sqrt2$，故 $\\sin45^\\circ=\\cos45^\\circ=\\sqrt2/2$，$\\tan45^\\circ=1$。',
          ],
          takeaway: '==在坐标轴上直接读坐标。$\\cos\\theta=0$ 时正切无定义。==',
        },
        {
          label: '还原 02',
          title: '只给正切，怎样恢复坐标？',
          paragraphs: [
            '若 $\\tan\\theta=-3/4$，终点可能沿 $(-4,3)$ 或 $(4,-3)$ 方向。两向量长度都为 5，除以 5 即得单位圆坐标。',
            '将角限制在第二象限，便得到 $\\cos\\theta=-4/5$，$\\sin\\theta=3/5$。',
          ],
          takeaway: '==正切的符号只能确定一对象限。==',
        },
        {
          label: '平移 03',
          title: '先去掉整周，再找参考角',
          paragraphs: [
            '例如 $\\sin(-7\\pi/6)=\\sin(5\\pi/6)=1/2$。第一步加 $2\\pi$，第二步利用关于纵轴的对称性。',
            '若要求 $\\cos(\\pi/2-\\theta)$，直接用余角关系得到 $\\sin\\theta$。',
          ],
          takeaway: '==正弦和余弦每隔半周变号，每隔整周复原。==',
        },
      ],
    },
    memory: ['单位圆坐标按余弦、正弦排列。', '正切等于纵坐标除以横坐标。'],
    pitfalls: [
      '把参考角的正值直接当成原角的值。',
      '把 $\\sqrt{\\cos^2\\theta}$ 写成 $\\cos\\theta$，漏掉绝对值。',
    ],
  },
  {
    code: '224004',
    title: '三角图像、对称与周期',
    summary: '用中线、振幅和周期定位图像，用峰谷位置确定对称轴。',
    conceptFlow: {
      eyebrow: '三角图像、对称与周期',
      title: '横向压缩后，对称轴在哪里？',
      lead: '对 $y=\\sin(Bx)$，自变量 $x$ 增加 $2\\pi/B$ 时，括号内的角恰好增加一周。这里取 $B>0$。',
      visualPrompt: '比较两条曲线在同一横轴范围内的完整波数。虚线标出了第一条正的竖直对称轴。',
      observations: [
        {
          title: '周期',
          text: '从一个峰到下一个峰是完整周期。从峰到相邻谷只有半个周期。',
        },
        {
          title: '对称轴',
          text: '正弦在相位 $\\pi/2+k\\pi$ 处达到峰或谷。因此第一条正对称轴为 $x=\\pi/(2B)$。',
        },
      ],
      steps: [
        {
          label: '定位 01',
          title: '先读纵向范围，再处理括号中的角',
          paragraphs: [
            '对 $y=A\\sin(Bx+C)+D$，若 $A,B\\ne0$，中线为 $y=D$，振幅为 $|A|$，最小正周期为 $2\\pi/|B|$。余弦型同理。',
            '把 $Bx+C$ 写成 $B(x+C/B)$，水平位移为 $-C/B$。例如 $\\sin(2x-\\pi/3)$ 向右移 $\\pi/6$，周期为 $\\pi$。',
          ],
          takeaway: '==从图像读周期，要找两个同方向穿过中线的相邻点。==',
        },
        {
          label: '对称 02',
          title: '区分对称轴和对称中心',
          paragraphs: [
            '正弦图像关于每个峰、谷所在的竖直线对称，关于每个穿过中线的点中心对称。余弦的峰谷出现在相位 $k\\pi$。',
            '正切周期为 $\\pi$，在 $\\pi/2+k\\pi$ 处无定义。相邻分支之间的竖线是渐近线。',
          ],
          takeaway: '==正切图像不能跨越渐近线连线。==',
        },
        {
          label: '变形 03',
          title: '平方后为什么周期可能缩短？',
          paragraphs: [
            '因为 $\\sin(x+\\pi)=-\\sin x$，平方后负号消失，$\\sin^2x$ 的最小正周期为 $\\pi$。它和 $|\\sin x|$ 的零点及峰值相同。',
            '在 $x=\\pi/6$ 处，前者为 $1/4$，后者为 $1/2$，可用这个点区分图像。',
          ],
          takeaway: '==周期相同不代表图像相同。==',
        },
      ],
    },
    memory: ['正弦、余弦看整周，正切看半周。', '对称轴经过峰谷，对称中心在中线上。'],
    pitfalls: ['把相邻零点之间的距离直接当成周期。', '忽略括号内的倍率，误读平移距离。'],
  },
  {
    code: '224005',
    title: '三角恒等式',
    summary: '从平方和与商的关系出发，统一变量，并保留原式的定义域。',
    conceptFlow: {
      eyebrow: '三角恒等式',
      title: '两个平方项为什么可以合成 1？',
      lead: '单位圆圆心到终点的距离为 1。把横、纵坐标的长度作为正方形的边长，两块面积相加恒为 1。',
      visualPrompt: '切换角度，比较两块面积。角度互余时，正弦平方和余弦平方交换位置。',
      observations: [
        {
          title: '平方和',
          text: '$\\sin^2x+\\cos^2x=1$，所以 $1-\\sin^2x=\\cos^2x$。',
        },
        {
          title: '商的关系',
          text: '若 $\\cos x\\ne0$，两边同除以 $\\cos^2x$ 得 $1+\\tan^2x=1/\\cos^2x$。',
        },
      ],
      steps: [
        {
          label: '化简 01',
          title: '怎样选择保留正弦还是余弦？',
          paragraphs: [
            '先找没有平方的项。若有一次项 $\\sin x$，用 $1-\\sin^2x$ 替换 $\\cos^2x$，就能把式子写成关于 $\\sin x$ 的多项式。',
            '例如 $\\cos^2x+2\\sin x=2-(\\sin x-1)^2$。因 $-1\\le\\sin x\\le1$，最大值为 2，最小值为 $-2$。',
          ],
          takeaway: '==换元后先写新变量的范围，再求最值。==',
        },
        {
          label: '约分 02',
          title: '等式在哪些点成立？',
          paragraphs: [
            '将 $\\sin^2x/(1-\\cos x)$ 的分子写成 $(1-\\cos x)(1+\\cos x)$，可化成 $1+\\cos x$。',
            '原式要求 $\\cos x\\ne1$。化简后的值能接近 2，却不能达到 2。',
          ],
          takeaway: '==约分不会补回原来无定义的点。==',
        },
        {
          label: '开方 03',
          title: '从平方回到原式时为什么要分段？',
          paragraphs: [
            '$\\sqrt{1-\\sin^2x}=|\\cos x|$。在 $[0,\\pi/2]$ 上取 $\\cos x$，在 $[\\pi/2,\\pi]$ 上取 $-\\cos x$。',
            '检验一个声称对所有角成立的恒等式，可以先试符号发生变化的象限。',
          ],
          takeaway: '==一个反例足以否定恒等式，几个特例不能证明它。==',
        },
      ],
    },
    memory: ['平方和为 1，商式先排除零分母。', '平方再开方得到绝对值。'],
    pitfalls: [
      '把平方和等于 1 误记成正弦与余弦之和等于 1。',
      '化简后忘记原分母的限制，误把上确界当成可取最大值。',
    ],
  },
  {
    code: '224006',
    title: '三角方程',
    summary: '先求允许的函数值，再回到题设区间，逐个数出不同的角。',
    conceptFlow: {
      eyebrow: '三角方程',
      title: '为什么同一个方程会有零个、一个或多个解？',
      lead: '在 $[0,2\\pi]$ 上解 $\\sin x=k$，就是数正弦曲线与水平线 $y=k$ 的公共点。',
      visualPrompt: '比较水平线穿过波峰、与波峰相切和越过波峰时的解数，最后检查 k 为零的情形。',
      observations: [
        {
          title: '相切',
          text: '当 $0<k<1$ 时有两个解。到 $k=1$ 时两个解合并，$k>1$ 时无解。',
        },
        {
          title: '端点',
          text: '当 $k=0$ 时，$0,\\pi,2\\pi$ 都是解。若右端点不包含，则只剩两个解。',
        },
      ],
      steps: [
        {
          label: '区间 01',
          title: '复合角要先变换整个区间',
          paragraphs: [
            '例如 $\\sin(2x-\\pi/3)=1/2$，其中 $0\\le x<\\pi$。令 $u=2x-\\pi/3$，则 $-\\pi/3\\le u<5\\pi/3$。',
            '在此范围内 $u=\\pi/6$ 或 $5\\pi/6$。代回 $x=(u+\\pi/3)/2$，得 $x=\\pi/4$ 或 $7\\pi/12$。',
          ],
          takeaway:
            '==正弦同值的两族角为 $\\alpha+2k\\pi$ 与 $\\pi-\\alpha+2k\\pi$，其中 $k$ 为整数。==',
        },
        {
          label: '分支 02',
          title: '含有公共因子的方程',
          paragraphs: [
            '把 $\\sin x\\cos x=\\sin x$ 化为 $\\sin x(\\cos x-1)=0$。在 $[0,2\\pi]$ 内第一支给出 $0,\\pi,2\\pi$，第二支的解都已出现。',
            '若直接除以 $\\sin x$，就会丢掉 $\\pi$。',
          ],
          takeaway: '==先取各分支解集的并集，再去重。==',
        },
        {
          label: '计数 03',
          title: '余弦与正切怎样列全解？',
          paragraphs: [
            '$\\cos x=\\cos\\alpha$ 给出 $x=2k\\pi\\pm\\alpha$。当 $\\alpha=0$ 或 $\\pi$ 时，两族重合。',
            '正切有定义时，$\\tan x=\\tan\\alpha$ 给出 $x=\\alpha+k\\pi$。用区间确定整数 $k$ 的范围。',
          ],
          takeaway: '==换元得到的根数与原方程的角数可能不同。==',
        },
      ],
    },
    memory: ['先变区间，再列角，最后还原。', '乘积为零分支求解，重复角只计一次。'],
    pitfalls: [
      '将超出 $[-1,1]$ 的数保留为正弦或余弦值。',
      '忽略区间开闭，或在极值处把同一个角计两次。',
    ],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaTrigonometry: KnowledgeLesson = {
  code: '224000',
  partial: false,
  title: 'Trigonometry · 三角',
  subtitle: '三角形、弧度、精确值、图像、恒等式与方程',
  intro: '从三角形与单位圆出发，用对称和周期求值、化简与解方程。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-trigonometry',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaTrigFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '三角的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '三角关系与函数图像。',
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
