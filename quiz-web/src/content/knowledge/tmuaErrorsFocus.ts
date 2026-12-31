// TMUA 逻辑与证明 证明错误识别例题拆解，题干来自已发布试题。
import type { KnowledgeExamFocus } from './types'
export const tmuaErrorsFocus: Record<string, KnowledgeExamFocus> = {
  '233001': {
    goal: '从最后可信的一行出发，找出第一次缺少依据的推断，并给出修正。',
    examples: [
      {
        title: '括号外的减号影响了哪一项？',
        source: {
          questionCode: 'TMUA-2020-P2-Q003',
          why: '逐行辨认第一个失效的等号。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，第 II 行首次出错，原断言为假。',
        steps: [
          '第 I 行只把 4 拆成两个因子 2，数值未变。',
          '第 II 行应为 $2(9n+1-(3n-1))$。去括号后最后一项是 $+1$。',
          '化简为 $12n+4=3(4n+1)+1$，对任意整数都余 1。后续计算沿用了错误的输入。',
        ],
        takeaway: '去括号时整组变号，修正后再判断整除性。',
      },
      {
        title: '三个连续奇数中有 3 的倍数，为什么还不够？',
        source: {
          questionCode: 'TMUA_2023_P2_Q04',
          why: '考查分类是否完备，以及分类之后的推断。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'G，第 VI 行漏掉了素数 3。',
        steps: [
          '第 II 至 V 行覆盖了中间数除以 3 的三种余数，确实总有 3 的倍数。',
          '第 VI 行还需要这个正倍数大于 3。取 3、5、7，三个连续奇数全是素数。',
          '若有连续四个奇素数，后三个都大于 3，且其中有 3 的倍数，矛盾。因此最大值为 3。',
        ],
        takeaway: '从有因子推到合数，要排除因子等于数本身。',
      },
    ],
    checklist: ['每一行沿用了哪些条件？', '第一次未经许可的操作在哪里？'],
  },
  '233002': {
    goal: '追踪每次变形对解集的影响，辨认增根、漏根和误用逆命题。',
    examples: [
      {
        title: '正切为正，能确定正弦与余弦之和的符号吗？',
        source: {
          questionCode: 'TMUA-2018-P2-Q013',
          why: '分清平方下界与原数下界。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，第 V 行首次出错，猜想为假。',
        steps: [
          '第 I 行用 $\\cos^2\\theta>0$ 得到乘积为正。第 II 至 IV 行配出和的平方，均成立。',
          '令 $s=\\sin\\theta+\\cos\\theta$。由 $s^2>1$ 只能推出 $s>1$ 或 $s<-1$。',
          '取 $\\theta=225^\\circ$，正切为 1，和为 $-\\sqrt2$。因此负分支确实存在。',
        ],
        takeaway: '同号还包括同负，用满足前提的角检验被删去的分支。',
      },
      {
        title: '两个答案都能验过，为什么仍然错了？',
        source: {
          questionCode: 'TMUA-2018-P2-Q009',
          why: '比较平方和除法各自的影响。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，除以 $2x-1$ 漏掉了 $x=1/2$。',
        steps: [
          '定义域 $x\\ge1/2$，两边均非负，平方保持等价。',
          '整理得 $(2x-1)[16x^2-25(2x-1)]=0$。若直接约掉第一因子，就只剩二次方程。',
          '第二因子为 $(8x-5)(2x-5)$。连同第一因子，三个解为 $1/2,5/8,5/2$，均符合定义域。',
        ],
        takeaway: '先检查被消去的因子能否为零，再评价解答是否完整。',
      },
    ],
    checklist: ['原式隐含了哪些限制？', '变形以后，哪些候选值还能回到原式？'],
  },
}
