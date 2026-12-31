// TMUA 指数与对数年度考法与例题推导，题干由题库提供。
import type { KnowledgeExamFocus } from './types'
export const tmuaLogarithmFocus: Record<string, KnowledgeExamFocus> = {
  '225001': {
    goal: '看底数判断增减，读出指数的范围，再确定函数值能否取到边界。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 7 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '有限区间内的最值',
        description: '先由三角函数确定指数范围，再看换元后二次式的顶点与区间端点。',
        reference: '2019、2021、2023 · Paper 1',
        sourceCodes: [
          'TMUA-2019-P1-Q013',
          'TMUA_2021_P1_Q04',
          'TMUA_2021_P1_Q19',
          'TMUA_2023_P1_Q15',
        ],
      },
      {
        form: '参数与解的存在性',
        description: '消元后检查目标值是否落在指数函数的值域内，并验证可以还原所有未知量。',
        reference: '2021、2023 · Paper 2',
        sourceCodes: ['TMUA_2021_P2_Q14', 'TMUA_2023_P2_Q06'],
      },
      {
        form: '从图像比较底数',
        description: '利用横坐标为 1 的点读出底数，再将指数的倍率吸收到新底数中。',
        reference: '2017 · Paper 2',
        sourceCodes: ['TMUA-2017-P2-Q007'],
      },
    ],
    examples: [
      {
        title: '二次式开口向上，为什么有最大值？',
        source: {
          questionCode: 'TMUA-2019-P1-Q013',
          why: '把正弦的范围传递给换元后的变量。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$5/2$',
        steps: [
          '设 $t=2^{\\sin x}$。因 $-1\\le\\sin x\\le1$，得到 $1/2\\le t\\le2$。',
          '原式化为 $t^2-4t+17/4=(t-2)^2+1/4$。在这个区间内，离 2 最远的点是 $t=1/2$。',
          '此时原式为 $9/4+1/4=5/2$。取 $x=3\\pi/2$ 即可达到。',
        ],
        takeaway: '最大值来自允许范围的端点，最后要确认这个端点确实可取。',
      },
      {
        title: '参数满足什么条件才能保证有解？',
        source: {
          questionCode: 'TMUA_2021_P2_Q14',
          why: '消去对数项，再验证必要条件是否充分。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$p>1$',
        steps: [
          '两式相减得 $(p-1)2^x=1$。由于 $2^x>0$，必须有 $p>1$。',
          '反过来，任取 $p>1$，可令 $x=\\log_2(1/(p-1))$，从而 $2^x=1/(p-1)$。',
          '由第二式取 $y=2^{1-2^x}>0$，第一式也随之成立。因此所有 $p>1$ 都可行。',
        ],
        takeaway: '要求完整范围时，推出限制后要说明范围内每个值都有对应解。',
      },
    ],
    checklist: ['底数在 1 的哪一侧？', '换元后的端点能否取到？'],
  },
  '225002': {
    goal: '从指数的逆运算理解对数，先检查底数与真数，再决定拆分、合并还是换底。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 13 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '从对数值识别底数',
        description: '乘方与相除可一次消去多个未知量，优先寻找能使对数值变为 1 的组合。',
        reference: '2018、2019 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2019-P2-Q015', 'TMUA-2019-P1-Q011', 'TMUA-2018-P1-Q014'],
      },
      {
        form: '换底与嵌套',
        description: '将不同底数改写为同底的商，或从内向外检查每一层的定义域。',
        reference: '2021、2022 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA_2022_P2_Q15', 'TMUA_2021_P2_Q17', 'TMUA_2021_P1_Q20'],
      },
      {
        form: '还原指数或对数变量',
        description: '先判断原变量与新变量是否一一对应，再根据所求的和、差或最大值选择还原方法。',
        reference: '2018、2020、2023 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2018-P1-Q015',
          'TMUA-2020-P1-Q015',
          'TMUA_2023_P1_Q07',
          'TMUA_2023_P2_Q06',
        ],
      },
      {
        form: '求和与积分中的对数',
        description: '幂次可以提出，两个对数的差可写成商的对数，借此简化求和或代入上下限。',
        reference: '2021、2022 · Paper 1',
        sourceCodes: ['TMUA_2021_P1_Q10', 'TMUA_2022_P1_Q06', 'TMUA_2022_P1_Q11'],
      },
    ],
    examples: [
      {
        title: '怎样不解三个未知量就认出底数？',
        source: {
          questionCode: 'TMUA-2019-P2-Q015',
          why: '观察前两式中 a 与 c 的指数同时翻倍。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，底数为 $b$',
        steps: [
          '把第一式乘 2 得 $\\log(a^2b^4c^2)=14$。',
          '减去第二式 $\\log(a^2bc^2)=11$，得到 $\\log(b^3)=3$，所以 $\\log b=1$。',
          '设公共底数为 $d$，则 $d^1=b$。前两式已唯一确定底数，无需再解第三式。',
        ],
        takeaway: '只要求底数时，找出对数值等于 1 的量即可。',
      },
      {
        title: '对数首尾相接，怎样求最后一项？',
        source: {
          questionCode: 'TMUA_2022_P2_Q15',
          why: '观察底数、真数依次为 x、y、z、x。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$1/(xz)$',
        steps: [
          '三者都大于 1，可以把 $\\log_x y$ 和 $\\log_y z$ 写成同底对数之商。',
          '相乘得 $\\log_x z=\\log_x y\\cdot\\log_y z=zx$。',
          '所求的底数与真数恰好相反，因此 $\\log_z x=1/(xz)$。',
        ],
        takeaway: '先检查相邻的真数和底数是否相同，最后核对题目所求方向。',
      },
    ],
    checklist: ['每个真数是否为正？', '换底后分子与分母的顺序是否正确？'],
  },
  '225003': {
    goal: '能同底就比较指数。遇到倍指数或互为倒数的项，换元后先筛根，再还原。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 6 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '倍指数与比例式',
        description: '把倍指数写成平方，将比例化成等式，筛除不合法的根。',
        reference: '2018、2020、2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q07', 'TMUA-2018-P1-Q015', 'TMUA-2020-P1-Q015'],
      },
      {
        form: '变形前后的解数',
        description: '检查变形是否可逆。改变变量可能保留解数，平方却可能引入另一支。',
        reference: '2023 · Paper 2',
        sourceCodes: ['TMUA_2023_P2_Q06'],
      },
      {
        form: '同底与嵌套指数',
        description: '从最外层统一底数，比较指数后再处理内层的指数式或联立关系。',
        reference: '2019、2020 · Paper 1',
        sourceCodes: ['TMUA-2020-P1-Q007', 'TMUA-2019-P1-Q015'],
      },
    ],
    examples: [
      {
        title: '比例给出两个正根，应取哪一个？',
        source: {
          questionCode: 'TMUA_2023_P1_Q07',
          why: '把比例转成关于同一个指数项的二次方程。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$\\log_2 12$',
        steps: [
          '令 $t=2^x>0$，则 $P=t+4$，$Q=t^2/4-4t+16$。由 $P:Q=4:1$ 得 $P=4Q$。',
          '整理得 $t^2-17t+60=(t-5)(t-12)=0$。两根都为正，且 $Q=P/4>0$。',
          '因 $2^x$ 递增，最大解对应 $t=12$，故 $x=\\log_2 12$。',
        ],
        takeaway: '比值方程先检查分母，再按底数决定大小顺序。',
      },
      {
        title: '换了未知量，还能保证解数相同吗？',
        source: {
          questionCode: 'TMUA_2023_P2_Q06',
          why: '分清等价变形、一一对应换元和平方增根。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，仅 I 和 III',
        steps: [
          '原式 $a^x=x$ 自动保证 $x>0$。取以 $a$ 为底的对数得到 $x=\\log_a x$，反向也成立，故 I 与原式同解。',
          'II 等价于 $a^x=|x|$，保留所有原解，还可能增加负解。例如取 $a=4$，$x=-1/2$ 满足 II，却不满足原式。',
          'III 中令 $u=2x$，得到 $a^u=u$。每个 $u$ 唯一对应 $x=u/2$，所以 III 保证解数相同。',
        ],
        takeaway: '同解要求解集相同。若只比较个数，构造两个解集之间的一一对应就够了。',
      },
    ],
    checklist: ['哪些根可以还原为实数解？', '题目比较的是解集还是解数？'],
  },
}
