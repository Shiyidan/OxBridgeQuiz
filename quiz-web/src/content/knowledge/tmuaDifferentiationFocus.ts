// TMUA 微分年度考法与例题推导，题干由题库提供。
import type { KnowledgeExamFocus } from './types'
export const tmuaDifferentiationFocus: Record<string, KnowledgeExamFocus> = {
  '226001': {
    goal: '从两点间的平均变化率过渡到一点的瞬时变化率，再用斜率确定切线与法线。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 2 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '法线与切点',
        description: '把给定法线的斜率换成切线斜率，再利用切点同时落在曲线与法线上。',
        reference: '2018 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q011'],
      },
      {
        form: '原函数与导数的零点',
        description: '分清函数取零与斜率取零，乘上额外因子后还要检查新增零点是否重合。',
        reference: '2023 · Paper 2',
        sourceCodes: ['TMUA_2023_P2_Q19'],
      },
    ],
    examples: [
      {
        title: '法线已知，怎样消去斜率？',
        source: {
          questionCode: 'TMUA-2018-P1-Q011',
          why: '把切点横坐标与法线斜率联系起来。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$3\\sqrt2/2$',
        steps: [
          '曲线在 $x=p$ 处的切线斜率为 $-2p$。法线斜率 $m$ 有限且为正，故 $m=1/(2p)$ 且 $p>0$。',
          '切点在法线上，所以 $q=mp+5=11/2$。又在曲线上，故 $10-p^2=11/2$。',
          '得到 $p^2=9/2$，由 $p>0$ 选取 $p=3\\sqrt2/2$。',
        ],
        takeaway: '先用垂直关系确定乘积 $mp$，再代入点的坐标，能省去一次联立。',
      },
      {
        title: '三种零点个数关系都可能吗？',
        source: {
          questionCode: 'TMUA_2023_P2_Q19',
          why: '用具体多项式逐一验证存在性。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'H，I、II、III 均可能',
        steps: [
          '取 $f(x)=x^2+1$，没有实零点，而 $g(x)=2x^2$ 只有零点 0，得到 $M<N$。',
          '取 $f(x)=x^2$，仍有 $g(x)=2x^2$。两者各有一个不同实零点，故 $M=N$。',
          '取 $f(x)=x^2-1$，零点为 $\\pm1$，而 $g$ 仍只有零点 0，故 $M>N$。',
        ],
        takeaway: '常数项改变原函数的高度，却不影响导数。三个“可能”可以分别举例。',
      },
    ],
    checklist: ['所求是函数值还是斜率？', '法线是否经过切点？'],
  },
  '226002': {
    goal: '先把根式、分式与乘积整理成幂的和，再逐项处理系数和指数。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 5 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '分式改成幂的和',
        description: '展开分子，逐项除以分母，再检查负指数和分数指数的系数。',
        reference: '2017、2018、2020 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2017-P2-Q001', 'TMUA-2018-P2-Q001', 'TMUA-2020-P1-Q001'],
      },
      {
        form: '从二阶导数恢复系数',
        description: '已知二阶导数时，先确定二次项，用函数值和积分确定其余系数。',
        reference: '2022 · Paper 1',
        sourceCodes: ['TMUA_2022_P1_Q03'],
      },
      {
        form: '连续求导后代值',
        description: '先展开平方，保留变量求两次导数，再代入指定的横坐标。',
        reference: '2017 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q002'],
      },
    ],
    examples: [
      {
        title: '根式分母怎样处理才不漏负号？',
        source: {
          questionCode: 'TMUA-2017-P2-Q001',
          why: '先展开平方，再把每一项单独写成幂。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$\\tfrac94x^{-1/2}+\\tfrac32x^{-3/2}-\\tfrac34x^{-5/2}$',
        steps: [
          '分子展开为 $1-6x+9x^2$。各项除以 $2x^{3/2}$，得 $y=\\tfrac12x^{-3/2}-3x^{-1/2}+\\tfrac92x^{1/2}$。',
          '逐项求导，系数依次为 $-3/4,3/2,9/4$，对应指数为 $-5/2,-3/2,-1/2$。',
          '按选项的指数顺序重排。中间项是两个负数相乘，符号为正，最低次项符号为负。',
        ],
        takeaway: '按指数核对系数，别按原式中的位置直接对照选项。',
      },
      {
        title: '只知道二阶导数，能确定多少系数？',
        source: {
          questionCode: 'TMUA_2022_P1_Q03',
          why: '把二阶导数为常数转成二次式，再使用端点与积分条件。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，6',
        steps: [
          "由 $f''(x)=a$ 得 $f(x)=ax^2/2+bx+c$。用 $f(0)=1$ 和 $f(1)=2$ 得 $c=1$，$b=1-a/2$。",
          '对 $[0,1]$ 积分，得 $a/6+b/2+1=1$，所以 $b=-a/3$。',
          '联立 $1-a/2=-a/3$ 得 $a=6$。此时 $f(x)=3x^2-2x+1$，积分与两个端点值都符合。',
        ],
        takeaway: '二阶导数不能确定一次项与常数项，先保留这两个自由系数。',
      },
    ],
    checklist: ['能否先写成幂的和？', '代入前是否已经求到所需阶数？'],
  },
  '226003': {
    goal: '用导数符号确定增减，再根据题目比较函数值、判断极值或统计不同实根。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 15 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '驻点数量与增减区间',
        description: '将导数因式分解，判断各因子能否取零、穿过零点时是否变号。',
        reference: '2017、2021、2022 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA_2022_P2_Q01',
          'TMUA_2021_P1_Q11',
          'TMUA-2017-P1-Q016',
          'TMUA_2021_P1_Q02',
        ],
      },
      {
        form: '参数与实根数量',
        description: '比较极值与横轴的位置，再检查相切时是否仍满足不同实根的要求。',
        reference: '2021、2023 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA_2023_P1_Q14', 'TMUA_2021_P2_Q06'],
      },
      {
        form: '切线、法线与斜率最值',
        description: '对横坐标求导后代入给定位置，再把斜率看成参数的函数。',
        reference: '2017、2018、2019 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q011', 'TMUA-2019-P1-Q007', 'TMUA-2017-P1-Q010'],
      },
      {
        form: '面积、距离与函数族最值',
        description:
          '把几何量表示为单变量函数，检查可行区间。若有两个变量，可先固定参数求一层最值。',
        reference: '2018、2019、2021、2022 · Paper 1',
        sourceCodes: [
          'TMUA-2019-P1-Q018',
          'TMUA_2021_P1_Q12',
          'TMUA_2022_P1_Q12',
          'TMUA-2018-P1-Q016',
          'TMUA_2022_P1_Q15',
        ],
      },
      {
        form: '中点与平均值',
        description: '将弦中点的高度与同一横坐标处的曲线高度比较，检验曲线的弯曲方向。',
        reference: '2018 · Paper 2',
        sourceCodes: ['TMUA-2018-P2-Q018'],
      },
    ],
    examples: [
      {
        title: '四次曲线一定有三个驻点吗？',
        source: {
          questionCode: 'TMUA_2022_P2_Q01',
          why: '先看导数中还有哪些因子能为零。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，1 个',
        steps: [
          "求导得 $y'=12x^3+12x^2+12x=12x(x^2+x+1)$。",
          '配方得 $x^2+x+1=(x+1/2)^2+3/4>0$，所以唯一可能是 $x=0$。',
          '代回得驻点 $(0,-5)$。导数从负变正，顺带可知它是极小值点。',
        ],
        takeaway: '导数是三次式，只能说明不同实根至多三个。',
      },
      {
        title: '三个不同实根要求峰和谷在什么位置？',
        source: {
          questionCode: 'TMUA_2023_P1_Q14',
          why: '由驻点高度给出参数范围，并检查边界。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$-\\tfrac83m^3<n<0$',
        steps: [
          "$f'(x)=2x(x+2m)$。因 $m>0$，从左到右的驻点横坐标为 $-2m,0$，导数符号依次为正、负、正。",
          '所以极大值为 $f(-2m)=8m^3/3+n$，极小值为 $f(0)=n$。',
          '首项系数为正，曲线左端向下、右端向上。要有三个不同实根，恰需 $8m^3/3+n>0$ 且 $n<0$。若取等号，相切会使两个根合并。',
        ],
        takeaway: '先用导数确定峰谷的次序，再用原函数值判断横轴交点。',
      },
    ],
    checklist: ['驻点两侧导数是否变号？', '端点能否取到？', '比较的是原函数值还是导数值？'],
  },
}
