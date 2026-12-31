// TMUA 积分年度考法与例题推导，题干由题库提供。
import type { KnowledgeExamFocus } from './types'
export const tmuaIntegrationFocus: Record<string, KnowledgeExamFocus> = {
  '227001': {
    goal: '先判断题目求带符号的累积量，还是几何面积。两条曲线围成的区域，还要检查上下位置是否交换。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 13 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '两曲线围成的面积',
        description: '找交点，逐段确定上下关系。关于原点对称的区域可只算一侧。',
        reference: '2018、2019、2020 · Paper 1',
        sourceCodes: [
          'TMUA-2020-P1-Q014',
          'TMUA-2019-P1-Q009',
          'TMUA-2020-P1-Q011',
          'TMUA-2018-P1-Q012',
        ],
      },
      {
        form: '绝对值与分段',
        description: '定位表达式改变的位置，再按题目要求决定是否保留负贡献。',
        reference: '2019、2021、2022、2023 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2019-P1-Q010',
          'TMUA_2022_P1_Q07',
          'TMUA_2023_P2_Q17',
          'TMUA_2021_P1_Q07',
        ],
      },
      {
        form: '比较和估算面积',
        description: '利用曲线高低、几何面积或梯形近似判断大小。',
        reference: '2022、2023 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA_2022_P2_Q12', 'TMUA_2023_P1_Q10'],
      },
      {
        form: '由积分反推参数',
        description: '把各段累积量或上下限代入条件，整理出未知量。',
        reference: '2022、2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q03', 'TMUA_2022_P1_Q06', 'TMUA_2023_P1_Q01'],
      },
    ],
    examples: [
      {
        title: '两块对称区域为什么不能直接积分？',
        source: {
          questionCode: 'TMUA-2020-P1-Q014',
          why: '两曲线交换上下位置，带符号积分会相消。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，$2\\sqrt3$',
        steps: [
          '由 $x^3=mx$ 得 $x(x^2-m)=0$。要围成非零面积，必须 $m>0$，交点横坐标为 $-\\sqrt m,0,\\sqrt m$。',
          '右半段直线在上，面积为 $[mx^2/2-x^4/4]_0^{\\sqrt m}=m^2/4$。',
          '两块面积相等，故 $m^2/2=6$。取正值得 $m=2\\sqrt3$。',
        ],
        takeaway: '奇函数的对称积分可以是零，两块几何面积却都为正。',
      },
      {
        title: '绝对值只包住 x，要在哪里拆开？',
        source: {
          questionCode: 'TMUA-2019-P1-Q010',
          why: '区分改变表达式和改变积分符号的两个位置。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$-11/3$',
        steps: [
          '在 $[-1,0]$ 上，$|x|(1-x)=x^2-x$。积分为 $[x^3/3-x^2/2]_{-1}^0=5/6$。',
          '在 $[0,3]$ 上，表达式为 $x-x^2$。积分为 $[x^2/2-x^3/3]_0^3=-9/2$。',
          '合计 $5/6-9/2=-11/3$。题目要求定积分，$x>1$ 的负贡献应保留。',
        ],
        takeaway: '绝对值的作用范围决定如何分段。',
      },
    ],
    checklist: ['求净值还是总面积？', '上下位置在哪里交换？'],
  },
  '227002': {
    goal: '从求导法则反推原函数。根式和分式先写成幂，积分后用求导检查系数。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 9 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '根式与负指数',
        description: '逐项除以分母，统一成幂后再积分。',
        reference: '2018、2021、2023 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2018-P1-Q001', 'TMUA_2021_P2_Q01', 'TMUA_2023_P2_Q02'],
      },
      {
        form: '先积分再求和',
        description: '对积分变量而言，项号是常数。得到通项后再求和。',
        reference: '2017 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q017'],
      },
      {
        form: '由条件求系数或上下限',
        description: '先利用已知点、驻点或其他积分条件确定未知量。',
        reference: '2021、2022、2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q01', 'TMUA_2021_P1_Q02', 'TMUA_2022_P1_Q03'],
      },
      {
        form: '由导数恢复函数',
        description: '将导数化为幂的和，必要时分段，再确定常数。',
        reference: '2017、2023 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q001', 'TMUA_2023_P1_Q19'],
      },
    ],
    examples: [
      {
        title: '负指数项的符号怎样核对？',
        source: {
          questionCode: 'TMUA-2018-P1-Q001',
          why: '把根式分母写成一个幂。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，$-1$',
        steps: [
          '分母为 $x^{3/2}$，故被积式为 $3x^{-3/2}-2x^{-1/2}$。',
          '积分得到 $-6x^{-1/2}-4x^{1/2}$，两个系数都为负。',
          '上限代入为 $-3-8=-11$，下限代入为 $-6-4=-10$，相减得 $-1$。',
        ],
        takeaway: '把下限对应的整个表达式放进括号再相减。',
      },
      {
        title: '积分中的 n 什么时候才参与求和？',
        source: {
          questionCode: 'TMUA-2017-P1-Q017',
          why: '先固定 n 对 x 积分，再处理严格不等式。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，25',
        steps: [
          '固定正整数 $n$，得 $F(n)=[nx-x^2/2]_0^n/n=n/2$。',
          '因此 $G(n)=\\tfrac12(1+2+\\cdots+n)=n(n+1)/4$。',
          '要有 $n(n+1)>600$。$24\\times25=600$ 刚好取等号，故最小整数为 25。',
        ],
        takeaway: '先看积分变量，再看求和指标，最后区分大于与大于等于。',
      },
    ],
    checklist: ['指数能否使用幂函数积分公式？', '求导能否还原被积式？'],
  },
  '227003': {
    goal: '一个方向由变化率求累积量，另一个方向由累积函数恢复当前的变化率。',
    pastPaperSummary: '变上限题需要同时检查积分方向与端点的变化率。',
    pastPaperPatterns: [
      {
        form: '变上限求导与第一处错误',
        description: '拆成两个固定下限的积分，分别检查端点随自变量变化的速度。',
        reference: '2020 · Paper 2',
        sourceCodes: ['TMUA-2020-P2-Q016'],
      },
    ],
    examples: [
      {
        title: '上限是 2x，哪一步开始出错？',
        source: {
          questionCode: 'TMUA-2020-P2-Q016',
          why: '把分拆、定理应用和后续运算逐行分开检查。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，第 III 行',
        steps: [
          '第 I 行用区间可加性分拆，正确。第 II 行上限就是 $x$，导数为 $x^2$，也正确。',
          '第 III 行的上限是 $2x$，应乘以 2。直接积分验证，$\\int_0^{2x}t^2\\,dt=8x^3/3$，导数为 $8x^2$。',
          '原式求导为 $8x^2-x^2=7x^2$。后两行沿用了错误的结果，第一处错误在第 III 行。',
        ],
        takeaway: '审查论证时，找最早一条不能由前一步推出的等式。',
      },
    ],
    checklist: ['哪个量是积分变量？', '端点随自变量怎样移动？'],
  },
  '227004': {
    goal: '同一函数先看区间能否首尾相接，同一区间再看被积式能否相加或抵消。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 11 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '平移与区间拼接',
        description: '把平移后的输入范围写成新上下限，再用小区间作未知量。',
        reference: '2019、2021、2023 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q016', 'TMUA_2023_P1_Q03', 'TMUA_2021_P1_Q13'],
      },
      {
        form: '非负项与必然结论',
        description: '将平方项移到一侧，利用非负性限制剩余区间的积分。',
        reference: '2017、2020 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2020-P2-Q013', 'TMUA-2017-P1-Q012', 'TMUA-2017-P2-Q011'],
      },
      {
        form: '对称与分段',
        description: '分离零点两侧的贡献，或按图像重复规律合并。',
        reference: '2018、2021 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA_2021_P2_Q20',
          'TMUA_2021_P1_Q15',
          'TMUA_2021_P1_Q07',
          'TMUA-2018-P1-Q012',
        ],
      },
      {
        form: '相同区间先消项',
        description: '利用平方差简化被积式，避免重复计算。',
        reference: '2023 · Paper 2',
        sourceCodes: ['TMUA_2023_P2_Q02'],
      },
    ],
    examples: [
      {
        title: '平移后的积分究竟是哪一段？',
        source: {
          questionCode: 'TMUA-2019-P1-Q016',
          why: '把两个相邻区间的积分分别记为未知数。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$-2$',
        steps: [
          '记 $A=\\int_0^1 f(x)\\,dx$，$B=\\int_1^2 f(x)\\,dx$。',
          '当 $x$ 从 0 到 1，$x+1$ 从 1 到 2，故第二个已知条件给出 $B=6$。',
          '代入 $2A+5B=14$ 得 $A=-8$，所求 $A+B=-2$。',
        ],
        takeaway: '平移不改变区间宽度，但上下限必须同时移动。',
      },
      {
        title: '一个平方项怎样推出两个结论？',
        source: {
          questionCode: 'TMUA-2020-P2-Q013',
          why: '比较两个区间时先消去公共部分。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，I 和 II',
        steps: [
          '由题设，$\\int_0^1 f-\\int_0^3 f=\\int_0^3 f^2\\ge0$，因此 II 成立。',
          '等价地，$\\int_1^3 f=-\\int_0^3 f^2\\le0$。',
          '若 $[1,3]$ 上处处有 $f(x)>0$，这段积分必为正，矛盾。因此至少存在一点满足 $f(x)\\le0$，I 成立。',
        ],
        takeaway: '积分非正能保证至少一点非正，不能推出处处非正。',
      },
    ],
    checklist: ['区间方向是否一致？', '哪一段重复计算了？'],
  },
  '227005': {
    goal: '用相邻采样点之间的弦代替曲线，先算宽度和权重，再判断估计偏大还是偏小。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 6 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '估计与精确值之差',
        description: '按等距节点计算高度，再用图形或已知值核对。',
        reference: '2021、2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q10', 'TMUA_2021_P1_Q10'],
      },
      {
        form: '误差方向的传递',
        description: '比较对称、平移、反射和互补函数对梯形和与积分的共同影响。',
        reference: '2017、2019、2020 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2019-P2-Q013',
          'TMUA-2017-P1-Q015',
          'TMUA-2019-P1-Q008',
          'TMUA-2020-P2-Q012',
        ],
      },
    ],
    examples: [
      {
        title: '半圆的四个梯形少算了多少？',
        source: {
          questionCode: 'TMUA_2023_P1_Q10',
          why: '将几何精确值和数值近似分开求。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$2(\\pi-1-\\sqrt3)$',
        steps: [
          '曲线为半径 2 的上半圆，积分精确值为 $2\\pi$。',
          '步长为 1，五个高度依次为 $0,\\sqrt3,2,\\sqrt3,0$，所以 $T_4=2+2\\sqrt3$。',
          '弦在圆弧下方，故差的绝对值为 $2\\pi-(2+2\\sqrt3)$。',
        ],
        takeaway: '四个梯形需要五个高度，中间三个各算两次。',
      },
      {
        title: '原估计偏大，反射与互补后呢？',
        source: {
          questionCode: 'TMUA-2019-P2-Q013',
          why: '分别比较采样点与真实积分。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，I 和 II',
        steps: [
          '$\\sin^2x$ 是偶函数。将区间反射为 $[-b,-a]$，采样高度次序颠倒，权重对称，估计值和积分均不变。I 成立。',
          '因 $\\cos^2x=1-\\sin^2x$，两种函数的梯形估计之和恰为 $b-a$。',
          '真实积分之和也为 $b-a$。一项高估多少，另一项就低估多少，II 成立。',
        ],
        takeaway: '不必找出弯曲方向，只要比较误差在变换中是否变号。',
      },
    ],
    checklist: ['采样点比梯形多一个吗？', '弦在曲线上方还是下方？'],
  },
  '227006': {
    goal: '已知变化率只含自变量时，积分恢复函数，再用初始条件确定唯一的曲线。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 2 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '已知初值求终值',
        description: '先化简变化率，再计算起点到终点的净变化。',
        reference: '2019 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q012'],
      },
      {
        form: '绝对值与分段解',
        description: '在符号分界点两侧分别积分，检查连接处的函数值和导数。',
        reference: '2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q19'],
      },
    ],
    examples: [
      {
        title: '分母中的根式怎样消去？',
        source: {
          questionCode: 'TMUA-2019-P1-Q012',
          why: '用平方差化简，再直接计算增量。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$224\\pi+7$',
        steps: [
          "因 $t\\ge1$，可用 $t-1=(\\sqrt t-1)(\\sqrt t+1)$ 约去分母，得到 $V'(t)=24\\pi(\\sqrt t-1)$。",
          '从 1 到 9 的增量为 $24\\pi[2t^{3/2}/3-t]_1^9=24\\pi(9+1/3)=224\\pi$。',
          '加上 $V(1)=7$ 得 $V(9)=224\\pi+7$。',
        ],
        takeaway: '已知初值和目标时刻，直接使用这两个积分限。',
      },
      {
        title: '怎样把两段原函数写成一个式子？',
        source: {
          questionCode: 'TMUA_2023_P1_Q19',
          why: '负半轴上先还原绝对值的符号。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，$3x|x|$',
        steps: [
          '$|-6x|=6|x|$。在 $x>0$ 上积分得 $3x^2+C_1$，在 $x<0$ 上得 $-3x^2+C_2$。',
          '解在 0 处可导，必连续，因此两个常数相等。去掉公共常数后，两段可合为 $3x|x|$。',
          '在原点，差商为 $3h|h|/h=3|h|$，趋于 0，符合原方程。',
        ],
        takeaway: '拼成统一表达式后，别漏检分界点。',
      },
    ],
    checklist: ['变化率是否需要分段？', '初始条件是否满足？'],
  },
}
