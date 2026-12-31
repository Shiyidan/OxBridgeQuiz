// TMUA 数列与级数的年度考法归纳与精选例题解析，题干按题号从题库读取。
import type { KnowledgeExamFocus } from './types'

export const tmuaSequenceFocus: Record<string, KnowledgeExamFocus> = {
  '222001': {
    goal: '从递推式判断哪些信息足以确定下一项，再决定找周期、推通项还是证明性质。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 7 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '从已知项反推规律',
        description: '连续开方可改写为指数的变化。分式递推已知相邻项时，先检查分母，再代入求参数。',
        reference: '2019、2022 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q004', 'TMUA_2022_P1_Q05'],
      },
      {
        form: '用周期定位远项',
        description: '确认决定下一项的条件完整重现，再把大项号化成一个周期内的位置。',
        reference: '2017 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q011'],
      },
      {
        form: '递推中的整数性质',
        description: '按规则追踪奇偶性或整除性。证明每项都有某个性质，要说明递推能一直保留它。',
        reference: '2017、2023 · Paper 2',
        sourceCodes: ['TMUA-2017-P2-Q015', 'TMUA_2023_P2_Q16'],
      },
      {
        form: '换一种方式表示同一项',
        description:
          '积分定义的项先化简再比较。两数列出现相同的值时，分别设项号，不能默认下标相同。',
        reference: '2017、2018 · Paper 2',
        sourceCodes: ['TMUA-2017-P2-Q006', 'TMUA-2018-P2-Q007'],
      },
    ],
    examples: [
      {
        title: '第 100 项落在周期的哪里？',
        source: {
          questionCode: 'TMUA-2017-P1-Q011',
          why: '项号很大，先检查给出的三项之后能否回到起点。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$-5$',
        steps: [
          '将 $x_3=1$ 代入，得 $x_4=(23-53)/(5+1)=-5$。',
          '再算 $x_5=(-115-53)/(-25+1)=7=x_1$。下一项只依赖当前项，之后必定重复 $7,3,1,-5$。',
          '由 $100=25\\times4$，第 100 项是第 25 组的末项，即 $x_4$。',
        ],
        takeaway: '从第 1 项开始计数时，余数为零对应一组的末项。',
      },
      {
        title: '公因数能保留，最大公因数呢？',
        source: {
          questionCode: 'TMUA_2023_P2_Q16',
          why: '分别判断三个全称命题，留意相隔几项后可能出现的新因子。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，仅 I',
        steps: [
          '首两项都是 7 的倍数，两个 7 的倍数相加仍是 7 的倍数。依次递推，I 成立。',
          '用首两项表示后续各项，得到 $a+b, a+2b, 2a+3b$。若想让 $a$ 整除第 5 项，只需让它整除 $3b$。',
          '取 $a=21,b=7$，前五项为 $21,7,28,35,63$。21 不整除 7 却整除 63，且 $\\gcd(21,63)=21$。同一反例否定 II 和 III。',
        ],
        takeaway: '证明“一定成立”要覆盖全部初值，否定它只需一组满足题设的初值。',
      },
    ],
    checklist: [
      '递推需要前一项还是前两项？',
      '项号从 0 还是 1 开始？',
      '反例是否满足所有初始条件？',
    ],
  },
  '222002': {
    goal: '把部分和之差还原成一段连续项，再用首尾平均数判断这段和的大小。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 10 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '两个部分和相等',
        description: '删去共同项，剩余一段的平均数为零。若剩下奇数项，正中间的项就是零。',
        reference: '2018 · Paper 1',
        sourceCodes: ['TMUA-2018-P1-Q002'],
      },
      {
        form: '项数存在的充分条件与必要条件',
        description: '把项数表示成首项和公差的式子，再检验它能否取正整数。',
        reference: '2020 · Paper 2',
        sourceCodes: ['TMUA-2020-P2-Q014'],
      },
      {
        form: '由各项关系求参数',
        description: '用等差中项关系消去公差，再把等比或公共项的条件写成另一个方程。',
        reference: '2017、2018、2020、2021 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2017-P1-Q007',
          'TMUA-2020-P1-Q004',
          'TMUA_2021_P1_Q03',
          'TMUA-2018-P2-Q007',
        ],
      },
      {
        form: '从其他表达式中提取等差项',
        description: '逐项取一次项系数、计算单位区间积分或化简对数后，再核对首尾与项数。',
        reference: '2019、2021、2022 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q003', 'TMUA_2021_P1_Q13', 'TMUA_2022_P1_Q11'],
      },
      {
        form: '从等差数列中选项',
        description: '把所选项写成首项加公差的整数倍，利用余数检验结论。',
        reference: '2022 · Paper 2',
        sourceCodes: ['TMUA_2022_P2_Q08'],
      },
    ],
    examples: [
      {
        title: '前五项和等于前八项和，哪一项为零？',
        source: {
          questionCode: 'TMUA-2018-P1-Q002',
          why: '两个和有相同的起点，直接相减能看出对称性。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$a=-6d$',
        steps: [
          '由 $S_8-S_5=0$ 得 $u_6+u_7+u_8=0$。',
          '第 6 项和第 8 项分别比第 7 项少、多一个公差，因此这三项的和为 $3u_7$。',
          '于是 $u_7=a+6d=0$，即 $a=-6d$。',
        ],
        takeaway: '连续奇数个等差项的平均数就是正中间那一项。',
      },
      {
        title: '怎样检验一个项数是否存在？',
        source: {
          questionCode: 'TMUA-2020-P2-Q014',
          why: '把存在性写成对项号的限制，再分别检验充分性和必要性。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，I、II 均不成立',
        steps: [
          '从第 $m+1$ 项到第 $2m$ 项共有 $m$ 项。它们的和为零，故首尾和 $2a+(3m-1)d=0$。',
          '解得 $m=(d-2a)/(3d)$。取 $a=2,d=-1$，虽有 $ad<0$，却得到 $m=5/3$，所以 I 不充分。',
          '取 $a=1,d=-1$，有 $m=1$，且 $S_1=S_2=1$。此时公差为奇数，所以 II 所说的偶数条件并非必要。',
        ],
        takeaway: '反驳充分性要满足条件却不满足结论，反驳必要性则反过来。',
      },
    ],
    checklist: ['相减后第一项的下标是多少？', '项数是否为正整数？', '约去参数前能否排除零值？'],
  },
  '222003': {
    goal: '先找相邻两项的倍率，再分清题目要有限段的和，还是部分和的极限。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 9 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '等长两段的和',
        description: '同样多的项整体后移几位，每一项就乘几次公比，整段的和也乘同样的因子。',
        reference: '2019、2022 · Paper 1',
        sourceCodes: ['TMUA-2019-P1-Q005', 'TMUA_2022_P1_Q08'],
      },
      {
        form: '无穷和与收敛范围',
        description: '平方、立方或交替变号都会改变公比。用新公比检验收敛，再处理参数或概率。',
        reference: '2017、2018、2023 · Paper 1 / Paper 2',
        sourceCodes: [
          'TMUA-2017-P2-Q003',
          'TMUA-2018-P1-Q008',
          'TMUA_2023_P1_Q04',
          'TMUA_2023_P1_Q18',
        ],
      },
      {
        form: '与等差数列联立',
        description: '先分别列出两列的前三项。得到多个候选公比后，用符号、收敛性等原条件筛选。',
        reference: '2017、2020、2021 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q007', 'TMUA-2020-P1-Q004', 'TMUA_2021_P1_Q03'],
      },
    ],
    examples: [
      {
        title: '两段各有十项，为什么指数是 20？',
        source: {
          questionCode: 'TMUA_2022_P1_Q08',
          why: '用两段首项的下标差直接确定倍率。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，$2^{20}$',
        steps: [
          '$S_{30}-S_{20}$ 包含第 21 至 30 项，$S_{10}$ 包含第 1 至 10 项。',
          '对 $1\\le j\\le10$，都有 $u_{j+20}=r^{20}u_j$。逐项相加得 $S_{30}-S_{20}=r^{20}S_{10}$。',
          '首项和公比均为正，故 $S_{10}>0$，可得 $k=r^{20}$。大于 1 的最小整数公比为 2。',
        ],
        takeaway: '段长决定配对的项数，起点之差决定公比的指数。',
      },
      {
        title: '正弦符号交替，怎样求无穷和？',
        source: {
          questionCode: 'TMUA_2023_P1_Q04',
          why: '把每增加一个 π 带来的符号变化并入公比。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$\\sqrt3/3$',
        steps: [
          '从 $n=0$ 开始，首项为 $\\sin(\\pi/3)=\\sqrt3/2$。',
          '角度每次增加 $\\pi$，正弦值变号，分母同时加倍。因此公比为 $-1/2$，绝对值小于 1。',
          '无穷和为 $\\dfrac{\\sqrt3/2}{1-(-1/2)}=\\dfrac{\\sqrt3}{3}$，小于首项，符合交替递减的特征。',
        ],
        takeaway: '求和前写出头两项，能同时检查起始下标和公比的符号。',
      },
    ],
    checklist: ['两段是否等长？', '公比是否带负号？', '非零首项的无穷等比级数是否满足 $|r|<1$？'],
  },
  '222004': {
    goal: '先解指数条件确定可行选法，再计算每种选法贡献的系数。',
    pastPaperSummary: '2017—2023 年真题中，本节关联 9 道，以下选取两道展开分析。',
    pastPaperPatterns: [
      {
        form: '比较系数与参数',
        description: '选取次数决定组合数，未选的因子仍贡献常数幂。比较系数时保留两部分。',
        reference: '2017、2018、2021 · Paper 1',
        sourceCodes: ['TMUA-2017-P1-Q013', 'TMUA-2018-P1-Q007', 'TMUA_2021_P1_Q16'],
      },
      {
        form: '负指数与多个变量',
        description: '常数项要求总指数为零。遇到外乘幂先扣掉它的指数，多个变量则分别匹配。',
        reference: '2018、2019、2020 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2018-P2-Q002', 'TMUA-2019-P2-Q001', 'TMUA-2020-P1-Q013'],
      },
      {
        form: '多个来源共同贡献',
        description:
          '和式逐项取系数，乘积按指数和配对。所有二项式系数恰好各出现一次时，可代入 1 求和。',
        reference: '2019、2022 · Paper 1 / Paper 2',
        sourceCodes: ['TMUA-2019-P1-Q003', 'TMUA_2022_P2_Q02'],
      },
      {
        form: '系数的整除性',
        description: '将组合数与常数幂分开，检查因子 2 和 3 的个数，单独核对首尾项。',
        reference: '2023 · Paper 1',
        sourceCodes: ['TMUA_2023_P1_Q06'],
      },
    ],
    examples: [
      {
        title: '同一个六次项，为什么选取次数不同？',
        source: {
          questionCode: 'TMUA-2018-P1-Q007',
          why: '分别追踪每个括号能贡献多少次幂。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$k=1/6$',
        steps: [
          '在 $(1+kx^2)^7$ 中，取 3 次 $kx^2$ 即得六次项，系数为 $\\binom73 k^3=35k^3$。',
          '在 $(k+x)^{10}$ 中，取 6 次 $x$，另外 4 次取 $k$，系数为 $\\binom{10}6 k^4=210k^4$。',
          '令两式相等。题设保证 $k\\ne0$，约去 $35k^3$ 得 $1=6k$。',
        ],
        takeaway: '目标次数相同，选取次数取决于每次选取所带的指数。',
      },
      {
        title: '什么时候可以用代入 1 求指定项系数？',
        source: {
          questionCode: 'TMUA_2022_P2_Q02',
          why: '先证明所有二项式系数恰好各贡献一次。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，32',
        steps: [
          '第二个因子是 $1+x+\\cdots+x^5$，每一项的系数均为 1。',
          '第一个因子中的 $x^j$ 只能与第二个因子中的 $x^{5-j}$ 配对。对 $j=0,1,\\ldots,5$，这样的项都存在。',
          '因此目标系数为 $\\sum_{j=0}^5\\binom5j=(1+1)^5=32$。',
        ],
        takeaway: '这里只对第一个因子代入 1。若对整个乘积代入 1，会把其他次数的系数也加进去。',
      },
    ],
    checklist: [
      '取了几次含变量的项？',
      '剩余因子的常数幂是否保留？',
      '所有配对是否都在展开范围内？',
    ],
  },
}
