// TMUA 三角的年度考法与例题推导，题干由题库提供。
import type { KnowledgeExamFocus } from './types'
export const tmuaTrigFocus: Record<string, KnowledgeExamFocus> = {
  '224001': {
    goal: '先看已知角夹在哪两边之间，再判断能否唯一确定三角形。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 6 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '两边和非夹角',
        description: '把未知顶点限制在射线上，按垂足距离与边长分情况。',
        reference: '2018、2022、2023 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2018-P2-Q014',
          'TMUA-2018-P1-Q019',
          'TMUA_2022_P1_Q17',
          'TMUA_2023_P1_Q08',
        ],
      },
      {
        form: '由三边限制角度',
        description: '先用三角不等式，再用余弦定理把边长范围转成角度范围。',
        reference: '2017 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q020'],
      },
      {
        form: '固定底边的面积',
        description: '由两边夹角求面积，再比较底边上的高。',
        reference: '2022 · Paper 1',
        sourceCodes: ['TMUA_2022_P1_Q14'],
      },
    ],
    examples: [
      {
        title: '怎样保证第三边唯一？',
        source: {
          questionCode: 'TMUA-2018-P2-Q014',
          why: '数射线上到定点距离为 p 的可行顶点。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，$p=1$ 或 $p\\ge2$',
        steps: [
          '从 $R$ 向射线 $PQ$ 作垂线，垂足为 $H$。$RH=2\\sin30^\\circ=1$，$PH=\\sqrt3$。',
          '若 $p<1$ 则无解，$p=1$ 时只有 $H$。若 $1<p<2$，则 $HQ=\\sqrt{p^2-1}<PH$，两侧各有一个解。',
          '当 $p=2$ 时较近的交点就是 $P$，不能构成三角形。$p>2$ 时该交点在反向延长线上，均只剩一个解。',
        ],
        takeaway: '相切与交点落在射线端点是两种不同的临界情形。',
      },
      {
        title: '最长边对角的取值范围',
        source: {
          questionCode: 'TMUA-2017-P1-Q020',
          why: '从三角形存在条件得到参数的另一侧界限。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，$120^\\circ<\\angle PRQ<180^\\circ$',
        steps: [
          '由 $a+(a+d)>a+2d$ 得 $d<a$，合并题设得 $2/3<d/a<1$。',
          '令 $R=\\angle PRQ$。余弦定理得 $\\cos R=[a^2+(a+d)^2-(a+2d)^2]/[2a(a+d)]=(a-3d)/(2a)$。',
          '于是 $-1<\\cos R<-1/2$。余弦在三角形内角范围内递减，故 $120^\\circ<R<180^\\circ$。',
        ],
        takeaway: '角度下界来自题设，上界来自三角形不能退化。',
      },
    ],
    checklist: ['所给角是否为夹角？', '补角是否也满足内角和？'],
  },
  '224002': {
    goal: '用弧长和半径的比表示角，分清弧长、周长与面积。',
    pastPaperSummary: '从角度模式下的函数求值，判断哪些量需要换算。',
    pastPaperPatterns: [
      {
        form: '角度制与弧度制',
        description: '先辨别表达式中哪些量是三角函数的角，哪些是外部系数。',
        reference: '2020 · Paper 2',
        sourceCodes: ['TMUA-2020-P2-Q009'],
      },
    ],
    examples: [
      {
        title: '同一个 4，为什么只换算一次？',
        source: {
          questionCode: 'TMUA-2020-P2-Q009',
          why: '把计算器的输入单位与函数定义中的数值区分开。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$4\\sin((720/\\pi)^\\circ)$',
        steps: [
          '按定义 $f(4)=4\\sin 4$，正弦的输入为 4 弧度。',
          '换算得到 $4\\times180/\\pi$ 度。角度模式下，正弦键接受这个数值。',
          '外面的乘数依旧是 4，所以计算式为 $4\\times\\sin(180\\times4\\div\\pi)$，其中正弦按度数计算。',
        ],
        takeaway: '单位转换只作用于作为角的输入。',
      },
    ],
    checklist: ['角的单位是什么？', '周长中有几条直边？'],
  },
  '224003': {
    goal: '先用特殊三角形确定大小，再用单位圆确定符号。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 2 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '由正切确定余弦',
        description: '先用象限排除错误符号，再用边长比求精确值。',
        reference: '2020 · Paper 2',
        sourceCodes: ['TMUA-2020-P2-Q002'],
      },
      {
        form: '特殊角与面积比',
        description: '把给出的特殊角转为高和投影，再比较两个可行底边。',
        reference: '2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q08'],
      },
    ],
    examples: [
      {
        title: '正切为正就能确定余弦为正吗？',
        source: {
          questionCode: 'TMUA-2020-P2-Q002',
          why: '用题设给出的半周缩小象限范围。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$-\\sqrt5/5$',
        steps: [
          '在 $180^\\circ<\\theta<360^\\circ$ 内，正切为正只能落在第三象限。',
          '取方向向量 $(-1,-2)$，满足纵横坐标之比为 2，长度为 $\\sqrt5$。',
          '归一化后横坐标为 $-1/\\sqrt5=-\\sqrt5/5$。',
        ],
        takeaway: '先定符号，再计算绝对值。',
      },
      {
        title: '两个三角形为何面积不同？',
        source: {
          questionCode: 'TMUA_2023_P1_Q08',
          why: '用同一条高，把面积比化成底边比。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$2:1$',
        steps: [
          '从 $Y$ 向射线 $XZ$ 作垂线，垂足为 $H$。由 $30^\\circ$ 得 $XH=3a/2$，$YH=\\sqrt3a/2$。',
          '由 $YZ=a$ 得 $HZ=\\sqrt{a^2-3a^2/4}=a/2$。',
          '两个可行的 $XZ$ 分别为 $2a$ 和 $a$，高均为 $YH$，故较大面积与较小面积之比为 $2:1$。',
        ],
        takeaway: '同高时面积比等于底边比。',
      },
    ],
    checklist: ['角的终边在哪个象限？', '正切是否有定义？'],
  },
  '224004': {
    goal: '用中线、振幅和周期定位图像，用峰谷位置确定对称轴。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 17 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '对称轴与图像识别',
        description: '先求相位到达峰谷的位置，再检查周期和对称性。',
        reference: '2017、2018、2022 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2018-P1-Q018', 'TMUA-2017-P2-Q012', 'TMUA_2022_P2_Q18'],
      },
      {
        form: '周期求和',
        description: '用最短的重复段分组，单独计算末尾不足一组的项。',
        reference: '2019、2020 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2019-P1-Q019', 'TMUA-2020-P2-Q015'],
      },
      {
        form: '区间内的交点',
        description: '用零点、极值和相位划分区间，区分穿过与相切。',
        reference: '2017、2018、2020、2021、2023 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2017-P1-Q008',
          'TMUA-2018-P1-Q006',
          'TMUA-2018-P2-Q004',
          'TMUA-2020-P1-Q012',
          'TMUA_2021_P1_Q14',
          'TMUA_2023_P1_Q09',
          'TMUA_2023_P2_Q12',
        ],
      },
      {
        form: '函数范围与符号',
        description: '对复合函数先限制内层范围。平方根化简时保留绝对值，检查角的可行性。',
        reference: '2021、2023 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA_2021_P1_Q06',
          'TMUA_2021_P2_Q05',
          'TMUA_2021_P2_Q18',
          'TMUA_2021_P2_Q19',
          'TMUA_2023_P1_Q15',
        ],
      },
    ],
    examples: [
      {
        title: '最靠近原点右侧的对称轴',
        source: {
          questionCode: 'TMUA-2018-P1-Q018',
          why: '把对称条件写成相位方程，允许负整数。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$5\\pi/12$',
        steps: [
          '峰谷要求 $2a-4\\pi/3=\\pi/2+k\\pi$，其中 $k$ 为整数。',
          '整理得 $a=11\\pi/12+k\\pi/2$。',
          '取 $k=-1$ 得 $5\\pi/12$，再减 $\\pi/2$ 就为负，因此这是最小正值。',
        ],
        takeaway: '最小正横坐标不一定来自非负的周期编号。',
      },
      {
        title: '从第 0 项开始的周期和',
        source: {
          questionCode: 'TMUA-2019-P1-Q019',
          why: '用半周变号让每四项抵消。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$\\sin100^\\circ$',
        steps: [
          '相邻项的角增加 $90^\\circ$，相隔两项的正弦互为相反数。每四项和为零。',
          '从 0 到 90 共有 91 项，前 88 项分为 22 组。',
          '剩下三项等于 $\\sin10^\\circ+\\sin100^\\circ+\\sin190^\\circ$，首尾抵消。',
        ],
        takeaway: '项数要把起点也算进去。',
      },
    ],
    checklist: ['横轴用度还是弧度？', '比较的两点是否相隔完整周期？'],
  },
  '224005': {
    goal: '从平方和与商的关系出发，统一变量，并保留原式的定义域。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 5 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '互余角配对',
        description: '找到互余的两项，用平方和消去角度。',
        reference: '2018 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q020'],
      },
      {
        form: '统一变量与最值',
        description: '将平方项统一成一种函数，再因式分解或分析取值范围。',
        reference: '2021、2022 · Paper 1',
        sourceCodes: ['TMUA_2021_P1_Q06', 'TMUA_2022_P1_Q09', 'TMUA_2022_P1_Q16'],
      },
      {
        form: '不等式中的符号',
        description: '先找每个因子的零点，再按区间判断乘积符号。',
        reference: '2019 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q017'],
      },
    ],
    examples: [
      {
        title: '91 个平方项怎样配对？',
        source: {
          questionCode: 'TMUA-2018-P1-Q020',
          why: '用互余角将每一对的和化为 1。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，45.5',
        steps: [
          '对整数 $k$，$\\sin^2k^\\circ+\\sin^2(90-k)^\\circ=1$。',
          '从 0 到 44 分别与 90 到 46 配对，得到 45 组。',
          '留下 $\\sin^245^\\circ=1/2$，总和为 $45+1/2$。',
        ],
        takeaway: '关于中点对称的奇数项求和，别把正中间的一项算两次。',
      },
      {
        title: '化简后的最值能否取到？',
        source: {
          questionCode: 'TMUA_2021_P1_Q06',
          why: '先证明约去的因子始终非零。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，$2/3$',
        steps: [
          '令 $t=\\cos x\\in[-1,1]$。分母化为 $7+5t-(1-t^2)=(t+2)(t+3)$。',
          '因 $t+3\\ge2$，可约去得到 $f=1/(t+2)$。',
          '分母在 $[1,3]$ 中，故最大值为 1，最小值为 $1/3$，都能取到，差为 $2/3$。',
        ],
        takeaway: '先查约分是否合法，再看端点能否达到。',
      },
    ],
    checklist: ['约去的因子可能为零吗？', '开方时是否保留了绝对值？'],
  },
  '224006': {
    goal: '先求允许的函数值，再回到题设区间，逐个数出不同的角。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 12 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '换元与根的筛选',
        description: '把平方、绝对值或指数化成代数条件，剔除超出函数范围的根。',
        reference: '2020、2022、2023 · Paper 1',
        sourceCodes: [
          'TMUA_2022_P1_Q01',
          'TMUA-2020-P1-Q018',
          'TMUA_2023_P1_Q12',
          'TMUA_2023_P1_Q09',
        ],
      },
      {
        form: '参数与不同解数',
        description: '分别讨论相切、分支重合和端点是否计入。',
        reference: '2018、2023 · Paper 2',
        sourceCodes: ['TMUA_2023_P2_Q12', 'TMUA-2018-P2-Q004'],
      },
      {
        form: '图像或复合角',
        description: '先界定内层变量的范围，再分周期求交点。',
        reference: '2018、2020、2021 · Paper 1',
        sourceCodes: [
          'TMUA-2018-P1-Q006',
          'TMUA-2020-P1-Q012',
          'TMUA_2021_P1_Q17',
          'TMUA_2021_P1_Q19',
        ],
      },
      {
        form: '联立与论证',
        description: '由两个函数值共同确定角，并检验每一步变形是否可逆。',
        reference: '2017、2019 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2017-P2-Q004', 'TMUA-2019-P1-Q014'],
      },
    ],
    examples: [
      {
        title: '四次式为什么只有三个角？',
        source: {
          questionCode: 'TMUA_2022_P1_Q01',
          why: '先筛选平方值，再返回闭区间。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，3 个',
        steps: [
          '令 $u=\\cos^2\\theta$，则 $(2u-3)(u-1)=0$。',
          '由 $0\\le u\\le1$ 排除 $3/2$，留下 $u=1$，即 $\\cos\\theta=\\pm1$。',
          '在 $[0,2\\pi]$ 内得到 $0,\\pi,2\\pi$。两端是不同的实数。',
        ],
        takeaway: '相同的终边可以对应不同的实数解。',
      },
      {
        title: '解数如何随参数变化？',
        source: {
          questionCode: 'TMUA_2023_P2_Q12',
          why: '保留公共因子，检查新分支是否增加不同解。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，仅 II',
        steps: [
          '整理为 $\\sin x(\\cos^2x-p^2)=0$，第一支固定贡献 $0,\\pi,2\\pi$ 三个解。',
          '当 $|p|>1$ 时第二支无解；当 $|p|=1$ 时只得到已有解。取 $p=-2$ 即可否定 I。',
          '当 $p=0$ 时增加两个解。当 $0<|p|<1$ 时，$\\cos x=\\pm|p|$ 共增加四个解。故有七解必有 $-1<p<1$，II 成立。',
        ],
        takeaway: '“仅当”要求从七解推出参数范围，不要求范围内每个值都给七解。',
      },
    ],
    checklist: ['换元是否同步变换区间？', '不同分支是否有相同解？'],
  },
}
