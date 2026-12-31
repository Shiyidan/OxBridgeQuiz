// TMUA 坐标几何的年度考法与例题推导，题干由题库提供。
import type { KnowledgeExamFocus } from './types'
export const tmuaCoordinateFocus: Record<string, KnowledgeExamFocus> = {
  '223001': {
    goal: '从已知点和方向写直线。遇到对称、等距或直角，先找能确定方向的那条线。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 9 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '垂线与截距围成的面积',
        description: '用坐标轴上的两个截距确定底边，再求交点到轴的距离。',
        reference: '2017 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2017-P1-Q003', 'TMUA-2017-P2-Q002'],
      },
      {
        form: '中点、等距与对称',
        description: '对角线、等半径圆的公共弦和面积平分线都可通过中心或中点定位。',
        reference: '2021 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA_2021_P2_Q02', 'TMUA_2021_P1_Q01', 'TMUA_2021_P2_Q07'],
      },
      {
        form: '一般式与逻辑判断',
        description: '先把斜率和截距的符号写成系数条件，再检查逆向是否成立。',
        reference: '2023 · Paper 2',
        sourceCodes: ['TMUA_2023_P2_Q07', 'TMUA_2023_P2_Q14'],
      },
      {
        form: '迁移到旋转和公切线',
        description: '旋转直角会改变方向，公切线则可用两圆心到直线的距离约束斜率。',
        reference: '2020、2021 · Paper 1',
        sourceCodes: ['TMUA_2021_P1_Q18', 'TMUA-2020-P1-Q016'],
      },
    ],
    examples: [
      {
        title: '垂线与坐标轴围成的面积',
        source: {
          questionCode: 'TMUA-2017-P1-Q003',
          why: '先确定轴上的底边，避免计算两条斜边。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$81/5$',
        steps: [
          '原直线斜率为 $-2$，垂线斜率为 $1/2$。过 $(-6,0)$ 得 $y=(x+6)/2$。',
          '两直线与横轴交于 $(3,0)$ 和 $(-6,0)$，底长为 9。',
          '联立 $6-2x=(x+6)/2$，得 $x=6/5$，高为 $y=18/5$。面积为 $9\\times(18/5)/2=81/5$。',
        ],
        takeaway: '底边在横轴上时，交点纵坐标的绝对值就是高。',
      },
      {
        title: '只给一条对角线，怎样写出另一条？',
        source: {
          questionCode: 'TMUA_2021_P2_Q02',
          why: '正方形对角线互相垂直平分，能直接得到一点和方向。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，$y=2x-3$',
        steps: [
          '由 $A(0,2)$、$C(4,0)$ 得中点 $M(2,1)$。',
          '斜率 $m_{AC}=(0-2)/4=-1/2$，故 $m_{BD}=2$。',
          '过中点写出 $y-1=2(x-2)$，整理得 $y=2x-3$。',
        ],
        takeaway: '求直线只需要方向和一个点，不必先求出另外两个顶点。',
      },
    ],
    checklist: ['横坐标差是否为零？', '所求线经过哪个已知点？', '垂直和过中点是否同时满足？'],
  },
  '223002': {
    goal: '配方读出圆心与半径平方，再用距离判断交点个数和参数范围。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 12 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '配方与参数范围',
        description: '先整理出半径平方，再区分圆、单点和无实点。含对数时同时保留定义域。',
        reference: '2021、2022 · Paper 1',
        sourceCodes: ['TMUA_2022_P1_Q02', 'TMUA_2021_P1_Q20'],
      },
      {
        form: '哪些信息足够确定距离？',
        description: '圆心由一次项系数确定，半径还受常数项影响。看目标量依赖哪些参数。',
        reference: '2021、2022 · Paper 2',
        sourceCodes: ['TMUA_2022_P2_Q04', 'TMUA_2021_P2_Q15'],
      },
      {
        form: '两圆的相对位置',
        description: '以圆心距比较半径和与差，再确定最近点、最远点、相切或公共弦。',
        reference: '2018、2019、2020、2021、2023 · Paper 1',
        sourceCodes: [
          'TMUA-2018-P1-Q003',
          'TMUA-2019-P1-Q006',
          'TMUA-2020-P1-Q016',
          'TMUA_2021_P1_Q01',
          'TMUA_2023_P1_Q13',
        ],
      },
      {
        form: '从圆方程还原图形',
        description: '把半径与面积、同心圆的层数或内接多边形联系起来。',
        reference: '2017、2021、2023 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q009', 'TMUA_2021_P1_Q17', 'TMUA_2023_P1_Q17'],
      },
    ],
    examples: [
      {
        title: '参数端点能否取到？',
        source: {
          questionCode: 'TMUA_2022_P1_Q02',
          why: '配方后检查半径平方的符号。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，$p<0$ 或 $p>4$',
        steps: [
          '移项并分别配方，得 $(x-p)^2+(y-3)^2=2p^2-8p$。',
          '右端为 $2p(p-4)$，要严格大于零，两个因子必须同号。',
          '得 $p<0$ 或 $p>4$。在 $p=0,4$ 时只有一个点，均排除。',
        ],
        takeaway: '先判断右端是否为正，再考虑是否需要开方。',
      },
      {
        title: '求圆心距需要知道半径吗？',
        source: {
          questionCode: 'TMUA_2022_P2_Q04',
          why: '用距离表达式判断选项所给的信息是否充分。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，知道 $f,g,p,q$ 即可',
        steps: [
          '配方得到 $(x+f)^2+(y+g)^2=f^2+g^2-h$，圆心是 $(-f,-g)$。',
          '因此 $L^2=(p+f)^2+(q+g)^2$。取非负平方根即得 $L$，无需知道 $h$。',
          'A 缺少点的位置。C、D 各缺一个圆心坐标，例如固定 $h=-1$、$P=(0,0)$ 和一个一次项系数为零，另一个由 0 变到 1，圆始终存在而距离改变。',
        ],
        takeaway: '验证信息不足，可以固定所有已知量，只改变一个未知量。',
      },
    ],
    checklist: ['圆心符号是否正确？', '半径平方是否严格为正？', '是否区分内切、外切与重合？'],
  },
  '223003': {
    goal: '连接圆心、切点与弦中点，把圆中的长度和极值问题转化为直角三角形问题。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 4 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '切线与截距',
        description: '连接切点与圆心，利用直角三角形的面积或相似关系求截距。',
        reference: '2017 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q006'],
      },
      {
        form: '固定弦时的面积最值',
        description: '已知两条半径的夹角先确定弦长，再找离弦所在直线最远的圆上点。',
        reference: '2022 · Paper 1',
        sourceCodes: ['TMUA_2022_P1_Q14'],
      },
      {
        form: '圆与区域、证明',
        description: '把两圆相交转成圆心的位置限制。由等面积反推圆心角时还需考虑互补角。',
        reference: '2022 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA_2022_P1_Q19', 'TMUA_2022_P2_Q19'],
      },
    ],
    examples: [
      {
        title: '切点未知，怎样求纵截距？',
        source: {
          questionCode: 'TMUA-2017-P1-Q006',
          why: '把切线段看作斜边，用两种底高组合表示同一个面积。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，15',
        steps: [
          '记横、纵轴截点为 $P(20,0)$、$Q(0,b)$，其中 $b>0$。斜边长 $PQ=\\sqrt{400+b^2}$。',
          '圆心 $O$ 到切线的距离等于半径 12。用两种方法求 $\\triangle OPQ$ 面积，得 $20b=12\\sqrt{400+b^2}$。',
          '两边均为正。平方得 $256b^2=57600$，故 $b=15$。此时斜边为 25，核对 $20\\times15=12\\times25$。',
        ],
        takeaway: '切点坐标未知时，半径已经给出了圆心到切线的高。',
      },
      {
        title: '同一条弦作底，顶点在哪里面积最大？',
        source: {
          questionCode: 'TMUA_2022_P1_Q14',
          why: '先筛选圆心角，再判断最远点与圆心的位置。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，$27\\sqrt3$',
        steps: [
          '记 $\\theta=\\angle POQ$，由 $18\\sin\\theta=9\\sqrt3$ 及 $\\theta\\ge\\pi/2$ 确定 $\\theta=2\\pi/3$。',
          '取弦中点 $M$，得 $OM=6\\cos(\\pi/3)=3$，$PQ=12\\sin(\\pi/3)=6\\sqrt3$。',
          '从 $M$ 经 $O$ 延长到圆周取 $R$，高达到 $3+6=9$。最大面积为 $6\\sqrt3\\times9/2=27\\sqrt3$。',
        ],
        takeaway: '高量到弦所在直线，最大值为圆心到直线的距离加半径。',
      },
    ],
    checklist: [
      '半径是否连到切点？',
      '给出的角度条件能否排除补角？',
      '割线长度是否都从同一外点量起？',
    ],
  },
}
