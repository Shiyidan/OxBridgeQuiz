// TMUA 数列与级数讲义：各节按考纲独立配置推导、图解提示、速记与自测前的易错点。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaSequenceFocus } from './tmuaSequenceFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '222001',
    title: '数列与递推',
    summary: '先确定起始项与递推规则，再根据所求选择逐项代入、找周期或化成等比数列。',
    conceptFlow: {
      eyebrow: '数列与递推',
      title: '求近处的项，还是求第 n 项？',
      lead: '通项直接给出第 $n$ 项的值。递推式说明如何由已知项得到下一项，必须配合足够的初始条件才能确定数列。',
      visualPrompt:
        '对照图中的两行数。原数列每步都要乘 2 再加 3，把各项都加 3 后，相邻两项有什么关系？',
      observations: [
        {
          title: '先算两步',
          text: '由 $u_1=1$、$u_{n+1}=2u_n+3$ 得 $u_2=5$、$u_3=13$。第二次乘 2 时，上一次加的 3 也要乘进去。',
        },
        {
          title: '把常数并进去',
          text: '$u_{n+1}+3=2u_n+6=2(u_n+3)$。新数列从 4 开始，每一步恰好翻倍。',
        },
      ],
      steps: [
        {
          label: '通项 01',
          title: '反推每一项要加的常数',
          paragraphs: [
            '要消去额外的加法，设 $v_n=u_n+c$，要求 $v_{n+1}=2v_n$。比较 $2u_n+3+c$ 与 $2u_n+2c$，得到 $c=3$。',
            '从第 1 项走到第 $n$ 项共翻倍 $n-1$ 次，所以 $v_n=4\\cdot 2^{n-1}$，还原得 $u_n=4\\cdot 2^{n-1}-3$。代入 $n=1$ 得到 1，且这个式子满足原递推。',
          ],
          takeaway: '==要验证通项，既要核对起始项，也要验证从任意一项到下一项的关系。==',
        },
        {
          label: '周期 02',
          title: '重复出现一个数，后面就一定重复吗？',
          paragraphs: [
            '若每一步都按同一规则 $u_{n+1}=f(u_n)$ 计算，当前值相同，下一项就相同。例如 $u_1=2$、$u_{n+1}=3-u_n$ 给出 $2,1,2,1,\\ldots$，所以 $u_{100}=1$。',
            '若下一项依赖前两项，就要比较有顺序的相邻两项。以 $1,1,2,3,5,\\ldots$ 为例，每项为前两项之和，开头两个 1 后面分别是 1 和 2。',
          ],
          takeaway: '判断周期前先看哪些信息决定下一项。递推式含 $n$ 时，还要检查项号的影响。',
        },
        {
          label: '反推 03',
          title: '由后项反推，先看能否唯一还原',
          paragraphs: [
            '若 $u_{n+1}=u_n^2$ 且 $u_3=9$，只看最后一步有 $u_2=\\pm3$。但 $u_2=u_1^2\\ge0$，所以只剩 $u_2=3$，而 $u_1=\\pm\\sqrt3$ 都成立。',
          ],
          takeaway: '==每次反推得到的是候选值，前面的递推关系仍会限制它。==',
        },
      ],
    },
    memory: [
      '首项是 $u_1$ 时走 $n-1$ 步，首项是 $u_0$ 时走 $n$ 步。',
      '对 $u_{n+1}=pu_n+q$，若 $p\\ne1$，取 $c=q/(p-1)$ 可使 $u_{n+1}+c=p(u_n+c)$。若 $p=1$，每步直接加 $q$。',
      '猜出的通项要满足初始条件和递推式。判断循环时，决定下一项的全部信息都要重复。',
    ],
    pitfalls: [
      '只看到前几项符合某个规律，就认定后面也必然如此。有限个数值可以对应多种规则。',
      '从 $u_1$ 开始却把递推做了 $n$ 次，实际得到的是 $u_{n+1}$。',
      '从平方关系反推时只取正根，或保留了不可能由更早一项产生的负值。',
    ],
  },
  {
    code: '222002',
    title: '等差级数',
    summary: '用首尾配对推导求和公式，再用项号间距、区间和与相邻部分和处理逆向问题。',
    conceptFlow: {
      eyebrow: '等差级数',
      title: '等差数列的平均数为什么等于首尾两项的平均数？',
      lead: '首项为 $a$、公差为 $d$ 时，第 $n$ 项是 $u_n=a+(n-1)d$。记前 $n$ 项的和为 $S_n$。',
      visualPrompt: '把图中的前 6 项改为前 5 项。观察倒序相加时，每一列的和是否仍相同。',
      observations: [
        {
          title: '一增一减',
          text: '$3+23=7+19=11+15=26$。首项向后移一位增加 4，末项向前移一位减少 4。',
        },
        {
          title: '奇数项也成立',
          text: '前 5 项的中间项是 11。正序与倒序各写一遍，中间一列恰好是 $11+11=3+19$。',
        },
      ],
      steps: [
        {
          label: '求和 01',
          title: '两行共 n 列，每列都等于首项加末项',
          paragraphs: [
            '第 $k$ 列为 $u_k+u_{n+1-k}=2a+(n-1)d$，与 $k$ 无关。两行加起来是 $2S_n$，因此',
            '$$S_n=\\frac n2(a+u_n)=\\frac n2[2a+(n-1)d].$$',
            '已知首尾和项数就用左式。只知道首项、公差和项数就用右式。图中前 6 项的平均数是 13，虽然 13 本身并未出现在数列里。',
          ],
          takeaway: '==平均数等于首尾平均值。项数为奇数时，它还恰好是中间项。==',
        },
        {
          label: '区间 02',
          title: '已知两项，分清相隔几步与共有几项',
          paragraphs: [
            '若 $u_4=15$、$u_9=35$，两项相隔 $9-4=5$ 步，所以 $d=(35-15)/5=4$。',
            '从第 4 项加到第 9 项，两端都算，共 6 项。于是 $\\sum_{k=4}^{9}u_k=6(15+35)/2=150$，也等于 $S_9-S_3$。',
          ],
          takeaway: '从第 $p$ 项到第 $q$ 项，相隔 $q-p$ 步，共 $q-p+1$ 项。',
        },
        {
          label: '反推 03',
          title: '给出前 n 项和，怎样判断数列是否等差？',
          paragraphs: [
            '相邻两个部分和只差最后一项。若 $S_n=n^2+2n$，则 $u_n=S_n-S_{n-1}=2n+1$，且 $u_1=S_1=3$，所以公差为 2。',
            '若改成 $S_n=n^2+2n+5$（$n\\ge1$），从第 2 项起差分仍给出 $2n+1$，但 $u_1=8$、$u_2=5$、$u_3=7$，整个数列不再等差。',
          ],
          takeaway: '==只对正整数给出的部分和公式不能直接代入 0。首项要用 $u_1=S_1$ 核对。==',
        },
      ],
    },
    memory: [
      '$u_q-u_p=(q-p)d$，求公差用项号之差。',
      '$S_n=\\frac n2(u_1+u_n)$。从第 $p$ 项加到第 $q$ 项，用 $S_q-S_{p-1}$，其中 $S_0=0$。',
      '$u_1=S_1$，$n\\ge2$ 时 $u_n=S_n-S_{n-1}$。求和反推项数时只保留符合题意的正整数。',
    ],
    pitfalls: [
      '把末项写成 $a+nd$，多走了一步。',
      '用 $S_q-S_p$ 求含第 $p$ 项的区间和，漏加了 $u_p$。',
      '由部分和的二次式直接断言原数列等差，忽略首项与差分规律是否一致。',
    ],
  },
  {
    code: '222003',
    title: '等比级数',
    summary: '把相邻项间的倍数关系用于求和，区分有限和、无穷和以及分组后公比的变化。',
    conceptFlow: {
      eyebrow: '等比级数',
      title: '部分和会从哪一侧靠近极限？',
      lead: '从首项 $a$ 开始，每次乘同一个数 $r$，得到 $u_n=ar^{n-1}$。无穷级数的和是前 $n$ 项和 $S_n$ 在 $n$ 增大时趋近的值。',
      visualPrompt:
        '图中两组数列首项都是 8，公比的绝对值也相同。比较前 6 个部分和，观察公比的正负如何影响靠近极限的方式。',
      observations: [
        {
          title: '公比为正',
          text: '$r=\\tfrac12$ 时，部分和为 $8,12,14,15,\\ldots$，每次补上离 16 还差的一半。',
        },
        {
          title: '公比为负',
          text: '$r=-\\tfrac12$ 时，部分和为 $8,4,6,5,\\ldots$，在 $16/3$ 两侧交替，距离也逐次减半。',
        },
      ],
      steps: [
        {
          label: '有限和 01',
          title: '乘一次公比，中间项恰好对齐',
          paragraphs: [
            '把 $S_n=a+ar+\\cdots+ar^{n-1}$ 乘以 $r$，得到 $rS_n=ar+\\cdots+ar^{n-1}+ar^n$。相减只留下首尾两项，即 $(1-r)S_n=a-ar^n$。',
            '$$S_n=\\frac{a(1-r^n)}{1-r}\\quad(r\\ne1).$$',
            '若 $r=1$，每项都是 $a$，故 $S_n=na$。当 $r>1$ 时，将分子、分母同时变号写成 $a(r^n-1)/(r-1)$，可少处理两个负号。',
          ],
          takeaway: '==第 $n$ 项含 $r^{n-1}$，求和公式含 $r^n$，多出的一个因子来自错位相减。==',
        },
        {
          label: '无穷和 02',
          title: '什么时候能舍去含 n 的那一项？',
          paragraphs: [
            '当 $|r|<1$ 时，$r^n$ 趋近 0，所以 $S_{\\infty}=a/(1-r)$。剩余的和从 $ar^n$ 开始，故 $S_{\\infty}-S_n=ar^n/(1-r)$，它的符号决定部分和位于极限的哪一侧。',
            '反过来，若部分和趋近同一个实数，那么 $u_n=S_n-S_{n-1}$ 必须趋近 0。对 $a\\ne0$ 的等比数列，这要求 $|r|<1$。例如 $r=-1$ 时部分和在 $a$ 与 0 之间交替，没有极限。',
          ],
          takeaway: '==首项非零时，等比级数收敛当且仅当 $-1<r<1$。== 有限求和没有这个限制。',
        },
        {
          label: '分组 03',
          title: '隔项取和，先写出所取的前两项',
          paragraphs: [
            '奇数项为 $a,ar^2,ar^4,\\ldots$，偶数项为 $ar,ar^3,ar^5,\\ldots$。两组都以 $r^2$ 为公比，但首项不同。若 $|r|<1$，两组的和分别是 $a/(1-r^2)$ 和 $ar/(1-r^2)$。',
            '若只知道 $u_1=8$、$u_3=2$，便有 $r^2=1/4$。图中两组数列都满足条件，奇数项完全相同，却有不同的无穷和。',
          ],
          takeaway: '隔两步的关系只能确定 $r^2$，还需要相邻项或符号条件才能区分正负公比。',
        },
      ],
    },
    memory: [
      '$r\\ne1$ 时 $S_n=a(1-r^n)/(1-r)$，$r=1$ 时 $S_n=na$。',
      '$|r|<1$ 时 $S_{\\infty}=a/(1-r)$，余下的和为 $r^nS_{\\infty}$。',
      '每隔 $m$ 步取一项，新公比为 $r^m$。先确认新首项，再求和。',
    ],
    pitfalls: [
      '把 $r<1$ 当成收敛条件，漏掉 $r\\le-1$ 时非零首项对应的发散情况。',
      '从 $r^2$ 开方只取正值，误以为所有满足条件的数列都有相同的和。',
      '把第 $n$ 项当作前 $n$ 项之后的第一项，导致余项多算一项。',
    ],
  },
  {
    code: '222004',
    title: '二项式展开',
    summary: '从每个因子中选一项，用幂次确定选法，再把所有能产生目标幂次的贡献相加。',
    conceptFlow: {
      eyebrow: '二项式展开',
      title: '同一个幂次可以从多少种选法得到？',
      lead: '当 $n$ 是非负整数时，$(A+B)^n$ 是 $n$ 个相同因子的乘积。恰好从 $k$ 个因子里选 $B$，其余选 $A$，每种选法都给出 $A^{n-k}B^k$。',
      visualPrompt: '在图中从 5 个因子里选出两个取 $-x$，其余取 2。换一对位置，观察乘积是否改变。',
      observations: [
        {
          title: '一种选法',
          text: '每种这样的选择都得到 $2^3(-x)^2=8x^2$。负号也随 $-x$ 一起平方。',
        },
        {
          title: '合并全部选法',
          text: '从 5 个位置中选 2 个，有 $\\binom52=5\\times4/2=10$ 种。合并后是 $80x^2$，所求系数为 80。',
        },
      ],
      steps: [
        {
          label: '一般项 01',
          title: '按选取次数写一般项',
          paragraphs: [
            '选出 $k$ 个位置时，若先按顺序选，每组位置会被重复计算 $k!$ 次。去掉这些重复，得到 $\\binom nk=\\dfrac{n!}{k!(n-k)!}$，其中 $0!=1$。',
            '$$(A+B)^n=\\sum_{k=0}^{n}\\binom nk A^{n-k}B^k.$$',
            '按 $k$ 递增排列时，第一项对应 $k=0$，第 $k+1$ 项对应选取 $k$ 次 $B$。例如 $(2-x)^5$ 的第 4 项取 $k=3$，得到 $\\binom53 2^2(-x)^3=-40x^3$。',
          ],
          takeaway:
            '==项号比 $k$ 大 1。当 $A$ 为非零常数、$B$ 为 $x$ 的非零常数倍时，可以直接把 $k$ 当成 $x$ 的幂次。==',
        },
        {
          label: '定位 02',
          title: '两部分都含 x，先合并指数',
          paragraphs: [
            '求 $(x^2+2/x)^6$ 的常数项。选取 $k$ 次 $2/x$，所得项为 $\\binom6k 2^k x^{2(6-k)-k}$。令 $12-3k=0$，得到 $k=4$，故常数项为 $15\\times16=240$。',
            '若改求 $x^2$ 项，则 $12-3k=2$ 给出 $k=10/3$。选取次数必须是整数，所以展开式中没有这一项，系数为 0。',
          ],
          takeaway: '==先解幂次方程，再检查 $k$ 是否为 0 到 $n$ 之间的整数。==',
        },
        {
          label: '合并 03',
          title: '额外乘一个因子，目标项可能有多个来源',
          paragraphs: [
            '求 $(1+x)(2-x)^5$ 中 $x^2$ 的系数。乘 1 时需要后面的 $x^2$ 项，贡献 80。乘 $x$ 时需要后面的 $x$ 项，贡献 $\\binom51 2^4(-1)=-80$。合计为 0。',
            '若题目改问多项式的全部系数之和，直接取 $x=1$，得到 $(1+1)(2-1)^5=2$。这是因为每个幂次在 $x=1$ 时都等于 1。',
          ],
          takeaway: '某次幂的系数为零，可能是没有可行选法，也可能是不同来源恰好抵消。',
        },
      ],
    },
    memory: [
      '按 $k=0,1,\\ldots,n$ 排列，$T_{k+1}=\\binom nk A^{n-k}B^k$。负号和常数都随括号一起乘方。',
      '常数项要求总指数为 0，且选取次数 $k$ 为 0 到 $n$ 之间的整数。',
      '对多项式 $P(x)$，$P(1)$ 给出系数和，$P(-1)$ 给出偶次项系数和减去奇次项系数和。',
    ],
    pitfalls: [
      '把组合数直接当成系数，漏乘其余因子中的常数。',
      '把第 4 项当成选取 4 次第二部分，或把 $(-x)^k$ 误写为 $-x^k$。',
      '求乘积中的指定项时只考虑一种来源，漏掉能合并或抵消的其他项。',
    ],
  },
]

// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaSequences: KnowledgeLesson = {
  code: '222000',
  partial: false,
  title: 'Sequences and series · 数列与级数',
  subtitle: '递推、等差与等比求和、二项式展开',
  intro: '从生成规则推导通项，用配对或错位相减求和，再从因子的选择解释展开式中的系数。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-sequences',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaSequenceFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '数列与级数的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '数列、求和与二项式展开。',
    },
    {
      id: 'tmua-logic',
      title: 'UAT-UK · Notes on Logic and Proof',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2025/06/25160507/Notes_on_Logic_and_Proof_June2025.pdf',
      note: '推理方向、验证与反例。',
    },
    {
      id: 'tmua-archive',
      title: 'UAT-UK · TMUA 官方试题与练习材料',
      url: 'https://esat-tmua.ac.uk/tmua-preparation-materials/',
      note: '参考两卷的数学应用与推理。',
    },
  ],
}
