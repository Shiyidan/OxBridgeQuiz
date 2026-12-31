// TMUA 单位例题拆解，区分独立题库与年度试卷来源。
import type { KnowledgeExamFocus } from './types'
export const tmuaUnitFocus: Record<string, KnowledgeExamFocus> = {
  '211001': {
    goal: '从单位读出量之间的关系，再判断公式是否合理、两段速率能否直接平均。',
    examples: [
      {
        title: '用等式反推系数的单位',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-4D386F891D45',
          why: '平方要作用于整个速度单位。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$\\mathrm{kg}$',
        steps: [
          '由 $E=kv^2$ 得 $[k]=[E]/[v]^2$，方括号表示单位。',
          '焦耳可写成 $\\mathrm{kg\\,m^2\\,s^{-2}}$，速度的平方单位为 $\\mathrm{m^2\\,s^{-2}}$。',
          '相除只剩 $\\mathrm{kg}$。反向代入也恰好得到焦耳。',
        ],
        takeaway: '单位只能确定这里需要质量量纲，不能推出系数一定等于某个物体的质量。',
      },
      {
        title: '哪些行程可以推翻直接平均的结论？',
        source: {
          questionCode: 'TMUA-2018-P2-Q003',
          why: '从两段用时判断反例，无须逐项计算全程速率。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，I 和 III',
        steps: [
          '三个行程的两段速率都为 50 和 40 千米每小时，直接平均得到 45。两段速率不同，只有等时间时这个结果才成立。',
          'I 的用时分别是 2 和 2.5 小时，慢速段更久，平均速率低于 45。II 两段用时相同，结论成立。',
          'III 的用时分别是 $80/50=1.6$ 和 $100/40=2.5$ 小时，平均速率也低于 45。因此 I 和 III 都是反例。',
        ],
        takeaway: '反例必须满足题设，同时使结论不成立。',
      },
    ],
    checklist: ['速度平方时是否同时平方了时间单位？', '两段行程的用时相等吗？'],
  },
  '211002': {
    goal: '换算时保留单位，按指数处理长度、面积和体积。若换算前后都要求整数，再用最简比判断。',
    examples: [
      {
        title: '换算后两个整除条件等价吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-C6C2948D9AE5',
          why: '把不同单位下的两个整数写成同一参数的倍数。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，条件 $C$ 是性质 $P$ 的充要条件',
        steps: [
          '同一速度满足 $b=5a/18$，因此 $a:b=18:5$。',
          '两数均为正整数，且 18 与 5 互质，故 $a=18t$、$b=5t$，其中 $t$ 为正整数。',
          '把 $a$ 代入 $36\\mid a$，等价于 $2\\mid t$。把 $b$ 代入 $10\\mid b$，也等价于 $2\\mid t$。所以 $C\\iff P$。',
        ],
        takeaway: '两个条件化为同一个整除条件，就同时证明了充分性和必要性。',
      },
    ],
    checklist: ['换算方向与单位相符吗？', '是否覆盖了所有允许的整数对？'],
  },
}
