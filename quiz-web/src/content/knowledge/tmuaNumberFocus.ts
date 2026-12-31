// TMUA 数章节的例题拆解，题库题与专项例题分别标明。
import type { KnowledgeExamFocus } from './types'
export const tmuaNumberFocus: Record<string, KnowledgeExamFocus> = {
  '212001': {
    goal: '用差的符号判断大小，变形前检查乘数的符号。',
    examples: [
      {
        title: '哪一个倒数关系与原条件等价？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-5B1637725451',
          why: '正数取倒数时的不等式等价变换。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$1/x>1/y$',
        steps: [
          '两数均为正，乘积 $xy>0$。',
          '将 $x<y$ 两边除以 $xy$ 得 $1/y<1/x$，乘回 $xy$ 也能恢复原式。',
        ],
        takeaway: '双向都成立才是等价。',
      },
    ],
    checklist: ['乘除的数是正数还是负数？'],
  },
  '212002': {
    goal: '把数字按位权展开，用整除或余数条件限制未知数字。',
    examples: [
      {
        title: '循环二进制小数怎样化成分数？',
        source: {
          questionCode: 'TMUA_2023_P2_Q15',
          why: '用位权把循环节整体移到小数点左边。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$1/5$',
        steps: [
          '设该数为 $x$。循环节有四位，所以乘 $2^4$ 后二进制小数点向右移动四位。',
          '移出的 $0011$ 表示 $2+1=3$，小数部分仍为 $x$。因此 $16x=3+x$，解得 $x=1/5$。',
        ],
        takeaway: '位移倍数由进制和循环节长度共同决定。',
      },
      {
        title: '连续两位相差 1',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-8C2EBC9766E4',
          why: '用十进制位权把相邻数字写成同一个未知量。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$4$',
        steps: [
          '按位展开得 $100k+10(k+1)+2=452$。',
          '整理得 $110k=440$，故 $k=4$，十位为 5，核对得到 452。',
        ],
        takeaway: '用每一位的取值范围检查结果。',
      },
    ],
    checklist: ['首位能取零吗？'],
  },
  '212003': {
    goal: '把整除、最大公因数和因数个数转成质因数指数条件。',
    examples: [
      {
        title: '怎样证明候选数最小？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-66B0BFD48462',
          why: '枚举因数个数的全部指数型，并在整除约束下比较最小可行数。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$180$',
        steps: [
          '18 的因数个数分拆给出指数型 $(17),(8,1),(5,2),(2,2,1)$。所求数含 $2$ 和 $3^2$，排除单一质因数。',
          '前两种可行的双质数型最小值为 $3^8\\cdot2$ 和 $2^5\\cdot3^2=288$。三质数型最小为 $2^2\\cdot3^2\\cdot5=180$，满足整除条件。',
        ],
        takeaway: '列全指数型，再将大指数优先分配给允许的小素数。',
      },
    ],
    checklist: ['指数的所有可能组合都检查了吗？'],
  },
  '212004': {
    goal: '按括号还原运算顺序，逆推时逐步撤销最外层操作。',
    examples: [
      {
        title: '定位第一处错误',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-034683E71BB9',
          why: '一元一次方程等价变形中的首错定位。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，第 II 行',
        steps: [
          '第 I 行两边同乘 3，得到 $x-2=15$，等价。',
          '第 II 行应在两边加 2 得 $x=17$。代入得 $(17-2)/3=5$。',
        ],
        takeaway: '首错之后的计算即使正确，也无法修复之前丢失的等价性。',
      },
    ],
    checklist: ['倒推时是否先撤销了最后一步？'],
  },
  '212005': {
    goal: '固定限制最多的位置，再把其余选择分成互不重复的情况。',
    examples: [
      {
        title: '两个三元组的极差最小是多少？',
        source: {
          questionCode: 'TMUA-2020-P2-Q017',
          why: '用中位数限制可选整数，再构造达到下界的分组。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，14',
        steps: [
          '按升序写成 $(x,8,22-x)$ 和 $(u,9,27-u)$。六个整数互异，故 $x,u$ 是不超过 7 的两个不同整数。',
          '其中较小者至多是 6，而 $27-u$ 至少是 20，所以极差不小于 14。',
          '取 $(6,8,16)$ 和 $(7,9,20)$，两组的均值与中位数都符合要求，极差恰为 14。',
        ],
        takeaway: '证明最小值要同时给出下界和可行例子。',
      },
      {
        title: '同时满足偶数和数字和条件',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-546C4AB270CA',
          why: '把被六整除拆为个位偶数和数字和被三整除，并排除前导零。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，13',
        steps: [
          '数字和为 3 的倍数的三元组只有 $012,024,123,234$，这里三位表示选出的数字集合。',
          '各组将偶数放在末位并排除首位 0，分别有 $3,4,2,4$ 种，合计 13 种。',
        ],
        takeaway: '含零时，零在首位和末位受不同限制。',
      },
    ],
    checklist: ['每个结果是否被计入恰好一次？'],
  },
  '212006': {
    goal: '区分主平方根与方程的全部解，用质因数指数判断完全幂。',
    examples: [
      {
        title: '充分条件为什么不一定必要？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-3ACA64D34275',
          why: '完全平方数条件的充分性、必要性与反例。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，整数的四次幂',
        steps: [
          '若 $n=k^4$，则 $\\sqrt n=k^2$ 一定是整数，充分性成立。',
          '取 $n=4$，平方根为 2，但 4 不是整数四次幂，因此该条件不必要。',
        ],
        takeaway: '用一个反例否定逆命题。',
      },
    ],
    checklist: ['要证明的是充分性还是必要性？'],
  },
  '212007': {
    goal: '先看幂之间的运算，再选择指数相加、相减或相乘。',
    examples: [
      {
        title: '三个指数命题哪些恒成立？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-03E2C49EE252',
          why: '指数律的适用边界与陈述组合。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，仅 I 和 II',
        steps: [
          '题设底数为正，I 为同底乘法，II 为幂的乘方，均成立。',
          '取 $x=y=0$，III 左边为 2，右边为 1，因此不能恒成立。',
        ],
        takeaway: '用零指数检验含加法的猜想。',
      },
    ],
    checklist: ['当前运算是相乘、相加还是幂的乘方？'],
  },
  '212008': {
    goal: '用十的幂跟踪数量级，运算后重新规范系数。',
    examples: [
      {
        title: '对齐指数后，哪个系数一定大于 9？',
        source: {
          questionCode: 'TMUA-2017-P2-Q013',
          why: '利用标准形式对系数的限制排除不可能。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，仅 II',
        steps: [
          '等式同乘 1000 得 $a+10b=100c$，且 $1\\le a,b,c<10$。',
          '由 $100c\\ge100$ 和 $a<10$ 得 $10b>90$，故 $b>9$。',
          '令 $a=5,b=9.5,c=1$，等式成立，但 $a>9$、$a<c$ 和 $b<c$ 均不成立。',
        ],
        takeaway: '一个合法的参数组可以同时推翻多个断言。',
      },
      {
        title: '两个过程的最终比值',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-F43019A85A47',
          why: '比较两个增长过程的初始数量级与每轮倍率。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$40/9$',
        steps: [
          'A 与 B 的初始比为 $(3/2)\\times10=15$。',
          '经过三轮，原比值乘 $(2/3)^3$，得到 $15\\times8/27=40/9$。',
        ],
        takeaway: '先取比值可以约掉共同数量级。',
      },
    ],
    checklist: ['最终系数的绝对值在 1 到 10 之间且小于 10 吗？'],
  },
  '212009': {
    goal: '在不同表示之间保留精确值，并用最简分母判断小数能否终止。',
    examples: [
      {
        title: '小数系数如何决定整数比？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-0EBFCC32DEE3',
          why: '由比例等式求最简整数比。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，$p:q=12:5$',
        steps: [
          '将等式写为 $p/8=3q/10$，再同乘 40 得 $5p=12q$。',
          '两边除以 $5q$，得到 $p/q=12/5$。',
        ],
        takeaway: '系数较小的那一项需要较大的变量值。',
      },
    ],
    checklist: ['比较的是精确值还是截断值？'],
  },
  '212010': {
    goal: '分数相加减要统一基准，连续百分比变化要逐步更新基准。',
    examples: [
      {
        title: '42 升对应容量的哪一部分？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-190120231C66',
          why: '分数状态变化与整体量。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，120 升',
        steps: [
          '设容量为 $V$ 升，前后两次水量之差为 $(3/4-2/5)V=7V/20$。',
          '因此 $V=42\\times20/7=120$。原有 48 升，加入后 90 升，符合题设。',
        ],
        takeaway: '用两次实际水量的差核对容量。',
      },
    ],
    checklist: ['两次变化的基准相同吗？'],
  },
  '212011': {
    goal: '先保留分数、根式和圆周率，利用约分、共轭和平方差消去复杂项。',
    examples: [
      {
        title: '圆环的面积能否精确化简？',
        question: '同心圆的外半径和内半径分别为 $2+\\sqrt3$ 与 $2-\\sqrt3$，求圆环的精确面积。',
        answer: '$8\\sqrt3\\pi$',
        steps: [
          '面积为 $\\pi[(2+\\sqrt3)^2-(2-\\sqrt3)^2]$。',
          '用平方差，半径之差是 $2\\sqrt3$，半径之和是 4，故结果为 $8\\sqrt3\\pi$。',
        ],
        takeaway: '先取半径的和与差，避免展开两次平方。',
      },
    ],
    checklist: ['共轭量的积是否等于 1？'],
  },
  '212012': {
    goal: '先找表达式随各变量增减的方向，再检查得到的界是否能取到。',
    examples: [
      {
        title: '两个端点为什么都不能取？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-D7ECA9D97724',
          why: '利用正比值的单调性选择分子分母端点，并判断端点是否可取。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$99/41<y/x<101/39$',
        steps: [
          '由记录值可得 $1.95\\le x<2.05$，$4.95\\le y<5.05$。',
          '下界 $4.95/2.05=99/41$ 需要取到 2.05，上界 $5.05/1.95=101/39$ 需要取到 5.05，均不可取。',
        ],
        takeaway: '每个端点单独判断开闭。',
      },
    ],
    checklist: ['端点对应的输入能否同时取到？'],
  },
  '212013': {
    goal: '由舍入单位反推原数区间，区分小数位数和有效数字。',
    examples: [
      {
        title: '不同舍入单位如何求差？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-6241473621E1',
          why: '舍入误差下差值的精确范围。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$317.5<n-m<332.5$',
        steps: [
          '$365\\le n<375$，$42.5\\le m<47.5$。',
          '下界为 $365-47.5$，上界为 $375-42.5$。二者都需要用到未包含的上端。',
        ],
        takeaway: '每个记录值按自己的舍入单位划界。',
      },
    ],
    checklist: ['最后保留一位对应的舍入单位是多少？'],
  },
  '212014': {
    goal: '用便于心算的数定位数量级，若需证明大小关系，再构造方向明确的界。',
    examples: [
      {
        title: '估算从哪一步开始出错？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-9DF3F7A8B663',
          why: '区分选择近似数与计算近似值这两步。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，第 III 行',
        steps: [
          '前两步把两个因子近似为 50 和 0.2，数量级合理。',
          '$50\\times0.2=50/5=10$，第 III 行把小数点移错了一位。',
        ],
        takeaway: '近似数选得合理，之后仍需正确计算。',
      },
    ],
    checklist: ['估计得到的是近似值还是有方向的界？'],
  },
}
