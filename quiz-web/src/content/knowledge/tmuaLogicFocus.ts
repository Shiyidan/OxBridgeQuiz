// TMUA 逻辑与证明 论证逻辑例题拆解，题干来自已发布试题。
import type { KnowledgeExamFocus } from './types'
export const tmuaLogicFocus: Record<string, KnowledgeExamFocus> = {
  '231001': {
    goal: '先找出题目给了什么、要求推出什么。读懂 if 和 only if，才能判断推理方向。',
    examples: [
      {
        title: '五边形的三个命题，哪一个成立？',
        source: {
          questionCode: 'TMUA_2023_P2_Q09',
          why: '先用内角和证明一个方向，再判断另外两个命题。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，仅 III',
        steps: [
          '若五个角成等差数列，中间项等于平均数 $540^\\circ/5=108^\\circ$。这证明了逆命题 III。',
          '取一座房子形状的五边形，底角各 $90^\\circ$，等腰屋顶顶角 $108^\\circ$，两肩各 $126^\\circ$。有一个角是 $108^\\circ$，五角却不成等差数列。',
          '原命题 I 被推翻，与它等价的逆否命题 II 也为假。',
        ],
        takeaway: '先确认反例推翻的是哪个方向。',
      },
      {
        title: '导数恒正能否推出函数值恒正？',
        source: {
          questionCode: 'TMUA-2018-P2-Q006',
          why: '检验反例时，两个“所有实数”的处理不同。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$f(x)=x^3+x+1$',
        steps: [
          '对任意实数，$f\\prime(x)=3x^2+1>0$，所以选项 C 满足完整前提。',
          '只需找一个函数值不为正的位置。取 $x=-1$，得到 $f(-1)=-1$。',
        ],
        takeaway: '递增描述变化方向，不能确定曲线位于横轴上方。',
      },
    ],
    checklist: ['if 后面的条件是哪一个？', '给出的例子是否满足前提却违反结论？'],
  },
  '231002': {
    goal: '把充分和必要拆成两个方向。一个方向用一般证明，另一个方向可以用反例排除。',
    examples: [
      {
        title: '中位数在原列表中，项数必须为奇数吗？',
        source: {
          questionCode: 'TMUA_2022_P2_Q06',
          why: '检验逆向时允许列表中出现相同的整数。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，P 是 Q 的充分不必要条件',
        steps: [
          '若项数为奇数，排序后最中间的一项就是中位数，故 P 推出 Q。',
          '取列表 $1,2,2,3$，中位数为 $(2+2)/2=2$，它在列表中，但项数为偶数。',
          'Q 不能推出 P，因此奇数项足以保证结论，却并非必需。',
        ],
        takeaway: '“整数列表”没有要求各项互异。',
      },
      {
        title: '积分为零与整数倍条件能否互推？',
        source: {
          questionCode: 'TMUA_2023_P2_Q05',
          why: '每一步都保留完整解集，才能同时得到两向结论。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，R 与 S 等价',
        steps: [
          '积分为 $(1-\\cos 2k)/2$，所以积分为零等价于 $\\cos 2k=1$。',
          '所有解满足 $2k=2n\\pi$，其中 $n$ 是整数，等价于 $k=n\\pi$。反向代回也使积分为零。',
        ],
        takeaway: '包含零和负整数倍，不能只列正数解。',
      },
    ],
    checklist: ['P 成立时，Q 能否失败？', 'Q 成立时，是否一定需要 P？'],
  },
  '231003': {
    goal: '读量词时，先标出变量的范围，再问后选的数能否随前一个数改变。',
    examples: [
      {
        title: '同一个不等式，三个量词组合',
        source: {
          questionCode: 'TMUA_2022_P2_Q10',
          why: '区分任意配对、随输入选择和固定一个数。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'G，仅 II 和 III',
        steps: [
          'I 要求每一对都成立。取 $x=2,n=1$ 即可推翻。',
          'II 先给 $x$，再选正整数 $n$。正整数没有上界，总能选到比 $x$ 更大的一个。',
          'III 要固定同一个 $x$。取 $x=0$，它小于所有正整数。',
        ],
        takeaway: '先写出谁可以改变，再决定如何构造。',
      },
      {
        title: '何时无法靠改变 y 得到负值？',
        source: {
          questionCode: 'TMUA_2022_P2_Q13',
          why: '把存在性问题化成系数能否为零。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，除 1 外的所有实数',
        steps: [
          '原式写成 $x+(1-x)y$。若 $x=1$，无论怎样选 $y$，结果都是 1。',
          '若 $x\\ne1$，取 $y=(-1-x)/(1-x)$，原式恰为 $-1$。',
          '此构造对每个 $x\\ne1$ 都适用，故仅排除 1。',
        ],
        takeaway: '主动指定一个负的目标值，反解所需变量。',
      },
    ],
    checklist: ['后选的变量能依赖谁？', '一个固定选择能否应对所有情况？'],
  },
  '231004': {
    goal: '否定整个命题，就是准确描述它失败的情形。变量范围保留，边界也要算清。',
    examples: [
      {
        title: '三个量词怎样逐层取反？',
        source: {
          questionCode: 'TMUA-2018-P2-Q012',
          why: '保持变量顺序和正整数范围，依次否定量词与内部判断。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，存在 N，对任意 K，都存在合适的 m',
        steps: [
          '要否定对所有 $N$ 都成立，只需存在一个正整数 $N$ 让后面的要求失败。',
          '要否定存在合适的 $K$，就要对每一个正整数 $K$ 都说明它不合适。',
          '原来要求对所有正整数 $m$ 都不是素数。失败即存在正整数 $m$ 使 $N(Km+1)-1$ 是素数。',
        ],
        takeaway: '无须判断这个数实际是否为素数，题目只要求改写。',
      },
      {
        title: '两边都否定，是否就得到逆否命题？',
        source: {
          questionCode: 'TMUA_2023_P2_Q11',
          why: '辨认等价改写与逆命题。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'G，仅 III',
        steps: [
          '记 P 为 $2^k+1$ 是素数，Q 为 $k$ 是 2 的幂。原句从 P 推出 Q。',
          'I 从 Q 推 P。II 从非 P 推非 Q，是 I 的逆否命题。原句的逆否应当从非 Q 推非 P。',
          'III 说 P 是 Q 的充分条件，方向与原句相同。',
        ],
        takeaway: '同时否定两边时，还需交换前后次序才得到逆否命题。',
      },
    ],
    checklist: ['是否只要求出现一个例外？', '否定严格不等式时是否保留相等情形？'],
  },
}
