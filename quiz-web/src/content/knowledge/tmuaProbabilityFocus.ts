// TMUA 数学1 概率例题拆解，题干来自已发布试题。
import type { KnowledgeExamFocus } from './types'
export const tmuaProbabilityFocus: Record<string, KnowledgeExamFocus> = {
  '217001': {
    goal: '频数记录出现次数，相对频率给出占比。追加试验后，分子和分母都要更新。',
    examples: [
      {
        title: '能否预先指定追加次数？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-4D055084BFFD',
          why: '区分逐个构造与统一保证。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，仅 I',
        steps: [
          'I 中可根据原记录选择 $t=|n-2k|$，只补次数少的那类。若原来就相等，取 $t=0$。',
          'II 中对任意固定的 $t$，取 $n=k=t+1$，全部新增试验都失败也无法追平。',
          'III 要求任意 $t$ 都行。取 $n=1,k=0,t=0$，总次数为奇数，无法平分。',
        ],
        takeaway: '反驳存在统一方案，要说明任意候选方案怎样失效。',
      },
    ],
    checklist: ['成功数与失败数相差多少？', '所需次数是允许范围内的整数吗？'],
  },
  '217002': {
    goal: '期望是按概率加权的平均值。先确定每个得分由哪些结果产生。',
    examples: [
      {
        title: '期望等于常数，能反推所有结果都相同吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-F56F1F56532D',
          why: '用对称取值检验必要性。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，充分但不必要',
        steps: [
          '若每个 $x_i=c$，平均后仍是 $c$，故条件充分。',
          '取两个等可能的值 $c-1$ 和 $c+1$，期望也是 $c$，但没有一个取值等于 $c$。',
          '更一般地，其余取值都取 $c$，上述两项的偏差仍相互抵消。',
        ],
        takeaway: '均值固定只约束总和。',
      },
    ],
    checklist: ['权重是否按得分出现的概率分配？', '题目问单次可能值还是长期平均值？'],
  },
  '217003': {
    goal: '估计概率要看试验条件，确定概率范围要检查上下界能否达到。',
    examples: [
      {
        title: '只有边缘概率，能确定多窄的区间？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-D6C4E3135032',
          why: '分别构造两事件分离与包含的情形。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$[0,0.35]$',
        steps: [
          '两概率之和为 $0.95$，可以完全分开，交集最小为 0。',
          '较小事件概率为 $0.35$，所以交集至多为 $0.35$。把它全部放进另一事件即可达到。',
          '两个端点都能取到，任何更小的区间都会漏掉可行情况。',
        ],
        takeaway: '“所有可能值”要求上下界有依据且可达到。',
      },
    ],
    checklist: ['两事件能否完全分开？', '较小事件能否被完全包含？'],
  },
  '217004': {
    goal: '完备检查是否覆盖全部结果，互斥检查能否同时发生。两个判断要分别做。',
    examples: [
      {
        title: '三类完备且互斥，如何少算一步？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-097FA60D6B76',
          why: '把目标并集改写成剩余一类的补集。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，$0.775$',
        steps: [
          '设 $P(B)=x$，则另两类概率为 $2x$ 和 $x+0.1$。',
          '由完备与两两互斥得 $4x+0.1=1$，即 $x=0.225$。',
          '除 $B$ 外的全部结果构成 $A\\cup C$，所以所求为 $1-0.225=0.775$。',
        ],
        takeaway: '补集法适用于分类已覆盖全部结果的情形。',
      },
    ],
    checklist: ['有没有结果同时属于两类？', '有没有结果未被任何一类覆盖？'],
  },
  '217005': {
    goal: '先确定顺序、重复和限制，再按首个选择分类，检查每种结果恰好出现一次。',
    examples: [
      {
        title: '能被 3 整除的三位数有多少？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-43A15FFCF5DD',
          why: '先选数字集合，再考虑位置。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，12',
        steps: [
          '四个数字之和为 10。删去一个数字后，剩余三数之和必须是 3 的倍数。',
          '删去 1 得 9，删去 4 得 6，只有这两种集合合格。',
          '每组三个数字各不相同且都非零，可组成 $3\\times2\\times1=6$ 个数，共 12 个。',
        ],
        takeaway: '数位和与排列次序无关，先筛选集合更快。',
      },
    ],
    checklist: ['交换两项是否改变结果？', '每个结果是否被重复计算了相同次数？'],
  },
  '217006': {
    goal: '列出样本空间以后，先验证基本结果等可能，再用计数比或面积比求概率。',
    examples: [
      {
        title: '随机移动圆心，两圆何时相交？',
        source: {
          questionCode: 'TMUA_2022_P1_Q19',
          why: '把圆的相交条件转成圆心所在区域。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$1-\\pi/24$',
        steps: [
          '圆心 $(a,b)$ 均匀分布在 $4\\times6$ 的矩形中，样本空间面积为 24。',
          '两半径为 5 和 4，圆心距 $d$ 应在 1 与 9 之间。矩形内 $d\\le\\sqrt{13}<9$，只需排除 $d<1$ 的部分。',
          '被排除的单位圆盘完全落在矩形内，面积为 $\\pi$。相切边界面积为零，故概率为 $(24-\\pi)/24$。',
        ],
        takeaway: '先画随机参数的范围，再把几何条件转成区域。',
      },
      {
        title: '一个事件的概率恰为计数比，是否足够？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-5A92696DC981',
          why: '检验等可能条件的逆命题。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，充分但不必要',
        steps: [
          '若所有基本结果等可能，事件包含 $k$ 个结果，其概率为 $k/n$。',
          '取四个结果，概率依次为 $0.1,0.4,0.2,0.3$。前两个组成的事件概率恰为 $2/4$。',
          '四个概率并不相等，所以只知道该事件的概率无法反推整体等可能。',
        ],
        takeaway: '反例须保留题设要求的概率和与事件大小。',
      },
    ],
    checklist: ['每个格子是否等可能？', '合并后的各类包含相同数量的格子吗？'],
  },
  '217007': {
    goal: '“或”要扣掉重叠，“且”要沿条件相乘。反向条件概率需要重新确定分母。',
    examples: [
      {
        title: '比较三个事件，是否需要算出每个概率？',
        source: {
          questionCode: 'TMUA-2019-P2-Q012',
          why: '用事件包含关系判断概率次序。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$T<S<R$',
        steps: [
          '三人均学数学，一定有第二人学数学。第二人学数学，一定有至少一人学数学。因此 $T\\le S\\le R$。',
          '按题意，多数人学数学，且仍有不学数学的学生。按顺序抽到“非数学、数学、数学”，计入 $S$ 而不计入 $T$。',
          '抽到“数学、非数学、数学”计入 $R$ 而不计入 $S$。两种排列都有正概率，故两个不等号都严格成立。',
        ],
        takeaway: '从包含推到严格不等，还要证明相差部分有正概率。',
      },
      {
        title: '怎样从两条路径反推条件概率？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-F8EBC4E5DD9E',
          why: '先求已知事件的总概率。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$2/3$',
        steps: [
          '经 $A$ 到达 $B$ 的概率为 $0.4\\times0.75=0.30$。',
          '经 $A^c$ 到达 $B$ 的概率为 $0.6\\times0.25=0.15$，故 $P(B)=0.45$。',
          '在所有 $B$ 发生的结果中，$A$ 发生的比例为 $0.30/0.45=2/3$。',
        ],
        takeaway: '不同路径通向同一个已知事件，不能只取其中一条作分母。',
      },
    ],
    checklist: ['题目给定的条件是哪一组？', '分母是否包括了所有满足条件的人？'],
  },
}
