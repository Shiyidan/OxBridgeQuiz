// TMUA 函数图像年度考法与例题推导，题干由题库提供。
import type { KnowledgeExamFocus } from './types'
export const tmuaGraphFocus: Record<string, KnowledgeExamFocus> = {
  '228001': {
    goal: '辨认图像时，先找定义域和必经点，再用对称性、增减和两端的走势排除选项。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 5 道。',
    pastPaperPatterns: [
      {
        form: '从式子辨认曲线',
        description: '比较函数值范围、对称关系和两端走势。',
        reference: '2020、2022 · Paper 2',
        sourceCodes: ['TMUA-2020-P2-Q005', 'TMUA_2022_P2_Q18'],
      },
      {
        form: '分段曲线的交点',
        description: '把直线斜率移入差函数，比较水平线与各段。',
        reference: '2021 · Paper 2',
        sourceCodes: ['TMUA_2021_P2_Q16'],
      },
      {
        form: '利用局部图形',
        description: '按周期或交点划分区间，比较各段。',
        reference: '2021 · Paper 1',
        sourceCodes: ['TMUA_2021_P1_Q15', 'TMUA_2021_P1_Q14'],
      },
    ],
    examples: [
      {
        title: '指数分式的两端趋向哪里？',
        source: {
          questionCode: 'TMUA-2020-P2-Q005',
          why: '用取值范围和单调性锁定图形。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A',
        steps: [
          '令 $t=2^x>0$，原式为 $1-1/(1+t)$，始终在 0 与 1 之间。',
          '随 $x$ 增大，$t$ 增大，减去的分数变小，曲线始终上升。向左趋近 0，向右趋近 1。',
          '代入 $x=0$ 得 $1/2$，且 $f(-x)=1-f(x)$，图像关于 $(0,1/2)$ 中心对称。',
        ],
        takeaway: '先看分式能取哪些值，再核对中间点。',
      },
      {
        title: '直线能与两段抛物线相交几次？',
        source: {
          questionCode: 'TMUA_2021_P2_Q16',
          why: '用极值给出上限，再构造每种可能。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，1、2 或 3 个',
        steps: [
          '写成 $h(x)=x|x|-px=q$。若 $p\\le0$，$h$ 严格递增且值域为全体实数，只有一解。',
          "若 $p>0$，由 $h'(x)=2|x|-p$ 得左侧极大值 $p^2/4$ 和右侧极小值 $-p^2/4$。三段单调，最多三解。",
          '取 $p=2$，极值为 $\\pm1$。令 $q=2,1,0$，依次得到一个、两个、三个不同交点。',
        ],
        takeaway: '证明可能性要给出实例，证明只有这些可能还需上界。',
      },
    ],
    checklist: ['定义域排除了哪些点？', '两端分别趋向哪里？'],
  },
  '228002': {
    goal: '追踪一个已知点，横坐标由内层方程反解，纵坐标按外层运算直接计算。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 8 道。',
    pastPaperPatterns: [
      {
        form: '平移与伸缩',
        description: '比较关键点的新坐标，或将变换写进同一个式子。',
        reference: '2017、2022、2023 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q018', 'TMUA_2023_P1_Q11', 'TMUA_2022_P1_Q10'],
      },
      {
        form: '连续变换的次序',
        description: '逐步追踪顶点和方向，保留上一步的全部结果。',
        reference: '2019、2020、2021 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2020-P1-Q010', 'TMUA-2019-P2-Q020', 'TMUA_2021_P1_Q18'],
      },
      {
        form: '变换后的根和极值',
        description: '检查变换是否改变零点数、极值高度或取值范围。',
        reference: '2018、2022 · Paper 2',
        sourceCodes: ['TMUA-2018-P2-Q015', 'TMUA_2022_P2_Q20'],
      },
    ],
    examples: [
      {
        title: '上移两个单位等价于怎样的横向伸缩？',
        source: {
          questionCode: 'TMUA-2017-P1-Q018',
          why: '区分横向倍率与输入系数。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$k=0.01$',
        steps: [
          '上移后为 $\\log_{10}x+2=\\log_{10}(100x)$。',
          '横坐标乘 $k$ 时，为取得原来的输出，新函数应写成 $f(x/k)$。',
          '于是 $1/k=100$。原零点 1 变成 $0.01$，与上移后的零点一致。',
        ],
        takeaway: '用零点核对横向倍率是否取反。',
      },
      {
        title: '反射后再拉伸，顶点在哪里？',
        source: {
          questionCode: 'TMUA-2020-P1-Q010',
          why: '跟踪整个括号，避免只改二次项。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$y=-x^2+12x-31$',
        steps: [
          '平移后得到 $4(x-3)^2-5$，顶点为 $(3,-5)$。',
          '关于横轴反射后为 $-4(x-3)^2+5$。水平拉伸两倍，将其中的 $x$ 换成 $x/2$。',
          '整理为 $-(x-6)^2+5$，展开即得答案。顶点变为 $(6,5)$。',
        ],
        takeaway: '用顶点核对平移量是否也随伸缩改变。',
      },
    ],
    checklist: ['横坐标是否反解？', '变换顺序正确吗？'],
  },
  '228003': {
    goal: '改变斜率时找固定点，改变截距时看平移。一般式还要单独检查竖直线。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 1 道。',
    pastPaperPatterns: [
      {
        form: '循环排列的直线系数',
        description: '将三条直线的斜率相乘，利用垂直条件确定剩余方向。',
        reference: '2023 · Paper 2',
        sourceCodes: ['TMUA_2023_P2_Q14'],
      },
    ],
    examples: [
      {
        title: '两条互相垂直，第三条方向确定吗？',
        source: {
          questionCode: 'TMUA_2023_P2_Q14',
          why: '用三个斜率的乘积一次覆盖所有配对。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，第三条直线平行于 $y=x$',
        steps: [
          '系数均非零，三条直线的斜率分别为 $-a/b,-b/c,-c/a$。',
          '相乘得 $-1$。任意一对垂直时，两斜率之积已为 $-1$，剩下的斜率必为 1。',
          '第三条线的常数项非零，不经过原点，因此与 $y=x$ 平行且不重合。',
        ],
        takeaway: '找到循环式的不变量，可以省去逐对讨论。',
      },
    ],
    checklist: ['斜率是否存在？', '是否可能重合？'],
  },
  '228004': {
    goal: '用配方分清开口、顶点和截距。参数同时改变两个坐标时，先写出顶点的运动轨迹。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 2 道。',
    pastPaperPatterns: [
      {
        form: '由参数比较顶点',
        description: '同时检查顶点移动方向、开口和公共点。',
        reference: '2017 · Paper 2',
        sourceCodes: ['TMUA-2017-P2-Q014'],
      },
      {
        form: '整族曲线的最低点',
        description: '先固定参数，再比较各条曲线的最低高度。',
        reference: '2022 · Paper 1',
        sourceCodes: ['TMUA_2022_P1_Q12'],
      },
    ],
    examples: [
      {
        title: '顶点向右移动，高度怎样变化？',
        source: {
          questionCode: 'TMUA-2017-P2-Q014',
          why: '用原图判断参数符号，避免错误比较平方。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F',
        steps: [
          '配方得 $(x-b)^2+c-b^2$。图中顶点在纵轴右边，所以 $b>0$。',
          '由 $B>b>0$ 得 $B^2>b^2$。新顶点 $(B,c-B^2)$ 在原顶点右下方。',
          '两式的二次项系数相同，又都经过 $(0,c)$，据此筛选图形。',
        ],
        takeaway: '若缺少正负条件，单凭 $B>b$ 无法比较平方。',
      },
      {
        title: '两次配方分别确定什么？',
        source: {
          questionCode: 'TMUA_2022_P1_Q12',
          why: '依次求单条曲线和整族曲线的最小值。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，$a+b=-7$',
        steps: [
          '整理为 $2(x-k/2)^2+k^2/2+4k+3$。固定 $k$，取 $x=k/2$。',
          '最低高度为 $(k+4)^2/2-5$，当 $k=-4$ 时达到 $-5$。',
          '代回 $x=k/2$ 得 $(a,b)=(-2,-5)$，故和为 $-7$。',
        ],
        takeaway: '把最优参数代回横坐标，避免把参数当成横坐标。',
      },
    ],
    checklist: ['顶点两个坐标如何变化？', '参数范围允许取到最值吗？'],
  },
  '228005': {
    goal: '从导数的正负读出原函数的增减，再看零点两侧是否变号。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 3 道。',
    pastPaperPatterns: [
      {
        form: '导数图上的符号变化',
        description: '从导数在横轴两侧的位置判断原函数极值。',
        reference: '2018 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q013'],
      },
      {
        form: '变换是否保留三个根',
        description: '比较变换前后的极值符号，用临界情形检验必然性。',
        reference: '2018 · Paper 2',
        sourceCodes: ['TMUA-2018-P2-Q015'],
      },
      {
        form: '常数项的允许范围',
        description: '令极大值和极小值分居横轴两侧。',
        reference: '2018 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q009'],
      },
    ],
    examples: [
      {
        title: '哪一个位置对应原函数的极小值？',
        source: {
          questionCode: 'TMUA-2018-P1-Q013',
          why: '读出穿轴方向。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C',
        steps: [
          '找出导数图与横轴相交或接触的位置，这些地方原曲线的切线水平。',
          '沿横轴从左向右，只有 C 处的导数从负变正。',
          '因此原函数在 C 对应的横坐标处先降后升。导数图本身的谷底只说明斜率在那里较小。',
        ],
        takeaway: '判断极小值要看导数从下方向上穿轴。',
      },
      {
        title: '哪两种变换一定保留三个不同实根？',
        source: {
          questionCode: 'TMUA-2018-P2-Q015',
          why: '用反例排除不一定成立的命题。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'G，仅 II 和 III',
        steps: [
          "$f'(x)=3x(x+2q)$。两个驻点的高度为 $2$ 和 $2+4q^3$。已有三个不同实根，故后者为负。",
          'II 水平平移不改变根数。III 左右反射后下移 1，两个高度变为 $1$ 与 $1+4q^3<0$，仍有三根。',
          '对 I 取 $q^3=-3/4$，原极小值为 $-1$。上移 1 后极小值恰为零，两根合并。',
        ],
        takeaway: '要推翻“一定成立”，只需构造一个满足原条件的反例。',
      },
    ],
    checklist: ['导数是否变号？', '极值的高度如何确定？'],
  },
  '228006': {
    goal: '先区分不同实根的个数与根的重数。观察曲线在零点附近是否穿过横轴。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 1 道。',
    pastPaperPatterns: [
      {
        form: '三次多项式的不同实根',
        description: '由两个驻点的高度确定常数项的开区间。',
        reference: '2018 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q009'],
      },
    ],
    examples: [
      {
        title: '为什么两个端点都要排除？',
        source: {
          questionCode: 'TMUA-2018-P1-Q009',
          why: '把不同实根的要求落实为严格不等式。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$-7<c<20$',
        steps: [
          "设左侧为 $P(x)$，则 $P'(x)=6(x-2)(x+1)$，符号依次为正、负、正。",
          '极大值 $P(-1)=c+7$，极小值 $P(2)=c-20$。曲线左端向下、右端向上，三次穿轴要求前者为正且后者为负。',
          '联立得到 $-7<c<20$。任一端点都会让一个驻点成为重根，只剩两个不同实根。',
        ],
        takeaway: '检查相等情形是否仍有题目要求的交点数。',
      },
    ],
    checklist: ['题目是否只数不同实根？', '临界值处有没有重根？'],
  },
  '228007': {
    goal: '在公共定义域内令两式相等。用差函数判断交点数，再把解代回找坐标。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 5 道。',
    pastPaperPatterns: [
      {
        form: '交点数反求系数',
        description: '先判断方程次数，再检查相切条件和可行范围。',
        reference: '2020、2021 · Paper 1',
        sourceCodes: ['TMUA_2021_P1_Q08', 'TMUA-2020-P1-Q017'],
      },
      {
        form: '分支与公共根',
        description: '找各分支或各参数下重复出现的根。',
        reference: '2022 · Paper 1',
        sourceCodes: ['TMUA_2022_P1_Q20', 'TMUA_2022_P1_Q18'],
      },
      {
        form: '限定交点位置',
        description: '在根数之外检查正负和所在区间。',
        reference: '2019 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q020'],
      },
    ],
    examples: [
      {
        title: '两条切线怎样确定同一条抛物线？',
        source: {
          questionCode: 'TMUA_2021_P1_Q08',
          why: '把两个唯一交点分别转成判别式条件。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$b-c=-9$',
        steps: [
          '与第一条直线联立得 $x^2+(b-2)x+c-3=0$，唯一交点给出 $(b-2)^2=4(c-3)$。',
          '同理 $(b-4)^2=4(c+2)$。前式减后式得 $4b-12=-20$，所以 $b=-2$。',
          '代回第一式得 $16=4(c-3)$，故 $c=7$，两者相减为 $-9$。',
        ],
        takeaway: '相减能同时消去平方项与公共常数参数。',
      },
      {
        title: '哪些根会在两支中重复？',
        source: {
          questionCode: 'TMUA_2022_P1_Q20',
          why: '同时处理退化情形和公共根。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，最小的不可能值为 2',
        steps: [
          '令 $s=a^2\\ge0$。拆绝对值得 $x(x-s)=0$ 或 $x^2+sx-2s=0$。若 $s=0$，只有 $x=0$。',
          '若 $s>0$，第一支有 $0,s$ 两根，第二支判别式 $s^2+8s>0$，也有两根，且 0 不在其中。',
          '将 $x=s$ 代入第二支得 $2s(s-1)=0$。仅 $s=1$ 时重复一根，得到三解，其余正值给四解。因此 1 可行，2 不可行。',
        ],
        takeaway: '分支根数相加后，要扣掉同时满足两支的解。',
      },
    ],
    checklist: ['是否满足公共定义域？', '两支有公共解吗？'],
  },
}
