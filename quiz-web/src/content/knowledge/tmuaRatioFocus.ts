// TMUA 比与比例章节的例题拆解，题库题与专项例题分别标明。
import type { KnowledgeExamFocus } from './types'
export const tmuaRatioFocus: Record<string, KnowledgeExamFocus> = {
  '213001': {
    goal: '比例尺给出同单位下的长度比，面积换算需要把长度因子平方。',
    examples: [
      {
        title: '怎样从面积倍率反推长度？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-EC768B637DA0',
          why: '相似图形的线性因子与面积因子。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，$k=3$',
        steps: [
          '相似图形的面积倍率为 $k^2$，故题设等价于 $k^2=9$。',
          '长度因子为正，只能取 $k=3$。反向代入也得到 9 倍面积。',
        ],
        takeaway: '先确定相似条件，再按长度因子的取值范围筛根。',
      },
    ],
    checklist: ['单位是否统一，面积倍率是否平方？'],
  },
  '213002': {
    goal: '先确定比较对象，再用同一单位表示分子和分母。',
    examples: [
      {
        title: '哪一个比值等价于百分数条件？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-D3BA5E217E7F',
          why: '把百分数等式改写成以参照量为分母的比值。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$x/y=p/100$',
        steps: [
          '按定义 $x=(p/100)y$。因 $y>0$，两边可以同时除以 $y$。',
          '得到 $x/y=p/100$。乘回 $y$ 可恢复原条件。',
        ],
        takeaway: '百分数转换成数值时要除以 100。',
      },
    ],
    checklist: ['哪个量应放在分母？'],
  },
  '213003': {
    goal: '用共同倍数表示同一个比，不同的比先判断是否共用同一份。',
    examples: [
      {
        title: '两组数量分别放大后，哪些关系仍成立？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-89F6F8801AC8',
          why: '比例的等价形式与分配。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'F，仅 I 和 III',
        steps: [
          '由 $a:b=2:3$ 可得 $a/b=2/3$，取 $k=b/3$ 又有 $a=2k,b=3k$，故 I 和 III 成立。',
          '令 $(a,b)=(2,3)$、$(c,d)=(8,10)$，则合并比为 $10:13$，不等于 $6:8$，排除 II。',
        ],
        takeaway: '判断必然性时，可独立缩放未被关联的两组量。',
      },
    ],
    checklist: ['两组比是否有共同量？'],
  },
  '213004': {
    goal: '先把已知的总量、差额或某一份换成份数，再求每份实际值。',
    examples: [
      {
        title: '差额给出的是哪几份？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-E04EFBE54F99',
          why: '利用最大份与最小份的差求出每份价值。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，140',
        steps: [
          '最大与最小相差 $5-2=3$ 份，因此每份为 $42/3=14$。',
          '总份数为 $2+3+5=10$，总量为 $10\\times14=140$。',
        ],
        takeaway: '用最大、最小两份的实际差额复核。',
      },
    ],
    checklist: ['给定数值对应总份数还是份数差？'],
  },
  '213005': {
    goal: '用成分量跟踪混合过程，每次变化后重新确定总量和占比。',
    examples: [
      {
        title: '补水前的浓度是多少？',
        question:
          '12 升均匀果汁饮料取出 3 升，再补入 3 升水。若最终果汁占比为 $30\\%$，原占比是多少？',
        answer: '$40\\%$',
        steps: [
          '最终有 $12\\times0.3=3.6$ 升纯果汁，补水没有增加纯果汁。',
          '取出时留下原来的 $3/4$，故原纯果汁量为 $3.6/(3/4)=4.8$ 升，占 $40\\%$。',
        ],
        takeaway: '倒推时先撤销补入，再撤销按比例取出。',
      },
    ],
    checklist: ['每次取出前混合物的浓度是多少？'],
  },
  '213006': {
    goal: '用函数值之比消去比例常数，再比较不同变化条件的强弱。',
    examples: [
      {
        title: '哪个条件限制更严格？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-884C55D849A0',
          why: '正比例模型与条件判定。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，条件 $C$ 对 $P$ 必要但不充分',
        steps: [
          '除以正数 $f(x)$，条件 C 等价于 $2^n\\le1/2$，即 $n\\le-1$。条件 P 等价于 $2^{2n}\\le2^{-3}$，即 $n\\le-3/2$。',
          '满足 P 必满足 C。取 $n=-1$ 则满足 C 而不满足 P。',
        ],
        takeaway: '比较条件对应的集合，再用边界值检验逆向推理。',
      },
    ],
    checklist: ['题设是否已经给出函数模型？'],
  },
  '213007': {
    goal: '先写出各部分的实际倍率，再把变化后的数量重新化为比。',
    examples: [
      {
        title: '哪些关系能保留？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-347FF6913233',
          why: '比例在局部变化和不同变换下的行为。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'F，仅 I 和 III',
        steps: [
          '设 $a=2k,b=3k$，则 $(a+b)/b=5/3$，且 $a^2:b^2=4:9$。I 和 III 均成立。',
          '取 $k=1,t=1$，两项同加 1 后比为 $3:4$，故 II 不成立。',
        ],
        takeaway: '分清两项同加一个数与同乘一个数的区别。',
      },
    ],
    checklist: ['变化的是某一部分还是全部？'],
  },
  '213008': {
    goal: '百分比变化以原值为分母，连续变化和逆推都用倍率。',
    examples: [
      {
        title: '最终价格不高于原价的范围',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-9D8A6A5FC72A',
          why: '把连续百分比变化表示为倍率相乘，并合并参数的给定范围。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$0\\le p\\le25$',
        steps: [
          '原价为正，除以原价后得到 $0.8(1+p/100)\\le1$。',
          '因此 $p\\le25$。与题设 $p\\ge0$ 取交集，等号对应恰好回到原价。',
        ],
        takeaway: '解出的范围还要和已知参数范围相交。',
      },
    ],
    checklist: ['百分比变化的基准是否已经更新？'],
  },
  '213009': {
    goal: '正比例检查商，反比例检查积。多个变量共同变化时先找固定量。',
    examples: [
      {
        title: '怎样把复合正反比化为常量？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-27F70BA1695D',
          why: '将正比与反比同时写进一个等式。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$yz^2/x$ 为常数',
        steps: [
          '正比于 $x$，反比于 $z^2$，因此 $y=kx/z^2$。',
          '移项得 $yz^2/x=k$。反向解出 $y$ 也能恢复原式。',
        ],
        takeaway: '与哪一个幂成反比，就把该幂整体放到分母。',
      },
    ],
    checklist: ['保持不变的是商还是积？'],
  },
  '213010': {
    goal: '先确认哪些方向按同一倍率变化，再决定面积比和体积比用几次幂。',
    examples: [
      {
        title: '固定高度和整体相似有什么差别？',
        question:
          '两个相同的圆柱，分别将底面半径变为原来的两倍。第一个高度不变，第二个高度也变为原来的两倍。体积各变为原来的几倍？',
        answer: '分别为 4 倍和 8 倍',
        steps: [
          '底面半径都变为两倍，底面积都变为四倍。',
          '第一个圆柱高度不变，体积变为四倍。第二个圆柱高度也翻倍，体积变为八倍。',
        ],
        takeaway: '体积倍率等于底面积倍率与高度倍率的积。',
      },
    ],
    checklist: ['各方向按同一倍率变化吗？'],
  },
  '213011': {
    goal: '区分每轮乘固定倍率和额外增加固定量的过程，用临界前后两项验证最小次数。',
    examples: [
      {
        title: '首次低于临界值在哪一轮？',
        question: '初始数量为 160，每轮减少一半。经过多少轮后首次低于 20？',
        answer: '第 4 轮',
        steps: [
          '经过 $n$ 轮后剩余 $160(1/2)^n$，每轮严格递减。',
          '第 3 轮恰为 20，未满足低于 20 的要求。第 4 轮为 10，符合条件。',
        ],
        takeaway: '同时核对候选轮和前一轮。',
      },
    ],
    checklist: ['门槛处能否取等号？'],
  },
}
