// TMUA 数学1 代数章节的真题与独立题库例题拆解。
import type { KnowledgeExamFocus } from './types'
export const tmuaBasicAlgebraFocus: Record<string, KnowledgeExamFocus> = {
  '214001': {
    goal: '用括号、分数线和不等号把文字条件写成代数式。',
    examples: [
      {
        title: '“不大于”是否允许相等？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-2FB733F2035B',
          why: '用边界检验不等号的方向。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$2x-3\\le y$',
        steps: [
          '先写 $x$ 的两倍，再减去 3，得到 $2x-3$。',
          '结果可以与 $y$ 相等，因此写成 $2x-3\\le y$，也可写为 $2x\\le y+3$。',
        ],
        takeaway: '取 $x=2,y=1$，可以排除所有会漏掉等号的选项。',
      },
    ],
    checklist: ['最后一步作用于哪部分？'],
  },
  '214002': {
    goal: '按运算结构选择指数律，检查由幂相等反推指数的条件。',
    examples: [
      {
        title: '什么时候指数的和必须为 12？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-17BB2DE6E52C',
          why: '对所有正数成立需要双向证明。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$a+b=12$',
        steps: [
          '若 $a+b=12$，同底幂相乘即得 $x^{12}$，所以条件充分。',
          '若等式对所有 $x>0$ 成立，取 $x=2$ 得 $2^{a+b}=2^{12}$。底数为 2 时指数唯一，故条件必要。',
        ],
        takeaway: '底数 1 时任意指数都给出 1，不能据此证明必要性。',
      },
    ],
    checklist: ['底数能否取零或 1？'],
  },
  '214003': {
    goal: '辨认次数和系数，把输入整体代入函数。',
    examples: [
      {
        title: '相邻输入的函数值相差多少？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-0971274AD1E0',
          why: '把每个输入整体代入。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$2a-2$',
        steps: [
          '展开 $f(a+1)=(a+1)^2-3(a+1)=a^2-a-2$。',
          '减去 $f(a)=a^2-3a$，得到 $a^2-a-2-(a^2-3a)=2a-2$。',
        ],
        takeaway: '第二个函数值要整体相减，可以用 $a=0$ 验算。',
      },
    ],
    checklist: ['负号是否属于系数？'],
  },
  '214004': {
    goal: '合并同类项，利用分配律在和式与乘积之间转换。',
    examples: [
      {
        title: '因式分解正确，验证过程也正确吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-E5AC42DCBB3A',
          why: '区分结论正确与证明有效。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，第 III 行首次出错',
        steps: [
          '分别用 $6x^2$、$-15x$ 除以公因式 $3x$，所得因式为 $2x$、$-5$。前两行成立。',
          '第 III 行展开时，第二项应为 $3x\\times(-5)=-15x$，写成 $-5x$ 漏掉了 3。',
        ],
        takeaway: '核查证明要指出最早失效的一步。',
      },
    ],
    checklist: ['括号前的因式是否乘到了每一项？'],
  },
  '214005': {
    goal: '从乘积和系数寻找整数因式，再用展开检验。',
    examples: [
      {
        title: '哪些一次项系数给出两个不同的正整数根？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-6A8D58CBE913',
          why: '从常数项列出所有候选因数对。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$p\\in\\{-13,-8,-7\\}$',
        steps: [
          '令两根为 $r,s$，比较 $(x-r)(x-s)$ 的系数，得 $rs=12$、$p=-(r+s)$。',
          '不计顺序，正整数因数对只有 $(1,12),(2,6),(3,4)$，分别得到 $-13,-8,-7$。',
        ],
        takeaway: '每对都能还原两个不同的正整数根，因此列出的条件也充分。',
      },
    ],
    checklist: ['因数对是否同时满足和与积？'],
  },
  '214006': {
    goal: '先保留原分母的限制，再约分或通分。',
    examples: [
      {
        title: '约去含参数的因式后还要保留什么？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-8148E82DFAB7',
          why: '用原分母确定等式成立的范围。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$x\\ne a$',
        steps: [
          '分子为 $(x-a)(x+a)$。若 $x\\ne a$，约去 $x-a$ 后得到 $x+a$。',
          '若 $x=a$，原分母为零，等号左侧无定义。故 $x\\ne a$ 既必要又充分。',
        ],
        takeaway: '右侧有值并不保证原分式有定义。',
      },
    ],
    checklist: ['化简前排除了哪些值？'],
  },
  '214007': {
    goal: '收集目标字母，区分除数为零和开方时的不同情况。',
    examples: [
      {
        title: '倒数关系和反解公式都成立吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-112CC4BB6EA6',
          why: '按原式非零条件逐条检验。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，仅 I 和 II',
        steps: [
          '由 $x,y,x+y$ 均非零可知 $A\\ne0$。取倒数得 $1/A=(x+y)/(xy)=1/x+1/y$。',
          '整理 $A(x+y)=xy$ 得 $(x-A)y=Ax$。当 $x\\ne A$ 时第二条成立。',
        ],
        takeaway: '令 $x=y=2$ 得 $A=1$，足以否定 III。',
      },
    ],
    checklist: ['目标字母的系数可能为零吗？'],
  },
  '214008': {
    goal: '分清求解与证明，检查推理能否双向成立。',
    examples: [
      {
        title: '唯一候选值一定是解吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-22238CED91F8',
          why: '去分母后继续保留定义域。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，第 IV 行首次出错',
        steps: [
          '第 I 行记录 $x\\ne2$。在此范围内同乘 $x-2$ 合法，得到 $x+1=3$。',
          '简化方程给出唯一候选值 2，但它与第 I 行矛盾。第 IV 行把它写进解集才是错误。',
        ],
        takeaway: '原方程解集为空。得到候选值与接受候选值是不同判断。',
      },
      {
        title: '怎样用一个未知数表示三个函数值？',
        source: {
          questionCode: 'TMUA_2021_P1_Q05',
          why: '按乘积能否被 3 整除选择对应规则。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'F，$4$',
        steps: [
          '设 $t=f(3)$。由于 $9=3\\times3$，有 $f(9)=t^2$。又 $f(16)=16$、$f(8)=8$。',
          '由 $24=3\\times8$ 得 $f(24)=8t$。题设化为 $t^2-8t+16=0$，即 $(t-4)^2=0$。',
        ],
        takeaway: '代回得到 $16+16=32$，满足原等式。',
      },
    ],
    checklist: ['从新式能反推原式吗？'],
  },
  '214009': {
    goal: '从带符号的坐标求位移、中点和距离。',
    examples: [
      {
        title: '由中点反推两个未知坐标',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-AFA9FAACAE58',
          why: '把一个点条件分解为两个标量等式。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，$p=-1,q=8$',
        steps: [
          '横坐标满足 $(p+3)/2=1$，故 $p=-1$。',
          '纵坐标满足 $(2+q)/2=5$，故 $q=8$。代回两分量，中点恰为 $(1,5)$。',
        ],
        takeaway: '两条坐标条件同时成立才与中点条件等价。',
      },
    ],
    checklist: ['横、纵坐标是否分开计算？'],
  },
  '214010': {
    goal: '由斜率和一点写直线，用截距判断相对位置。',
    examples: [
      {
        title: '正横截距能确定斜率符号吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-602A82C1E473',
          why: '检查充分性，再构造逆命题的反例。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，充分但不必要',
        steps: [
          '令 $y=0$ 得横截距 $-c/m$。若 $m<0,c>0$，该商为正，所以条件充分。',
          '若 $m=1,c=-1$，横截距仍为 1，但两个符号都不符合条件，故条件不必要。',
        ],
        takeaway: '横截距为正只要求两个非零系数异号。',
      },
    ],
    checklist: ['有没有斜率不存在的直线？'],
  },
  '214011': {
    goal: '借助对称轴和配方定位顶点，用符号判断根的位置。',
    examples: [
      {
        title: '三个点的符号能确定哪些系数？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-D9047D8605A7',
          why: '利用连续性定位根，再检验系数符号。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，仅 I 和 II',
        steps: [
          '在 $(-1,0)$ 与 $(0,2)$ 中分别有一次符号变化，故至少各有一根。二次式最多两根，I 成立。',
          '由 $f(0)=q<0$ 得 II。取 $f(x)=x^2-1/2$，三个位置符号符合要求，但 $p=0$，III 不成立。',
        ],
        takeaway: '检验“一定为负”时，零也可以成为反例。',
      },
    ],
    checklist: ['解的范围包含顶点吗？'],
  },
  '214012': {
    goal: '从定义域、对称性、零点和两端走势辨认曲线。',
    examples: [
      {
        title: '三次曲线的两端在哪里？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-7D1F17A9B0D7',
          why: '把零点附近的性质与两端走势分开判断。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，第 III 行首次出错',
        steps: [
          '由因式分解知 $-2$ 为单根，1 为二重根，故分别穿过与接触横轴。',
          '最高次项是 $x^3$，当 $x$ 趋向负无穷时函数也趋向负无穷。因此第 III 行声称两端都向上是错误的。',
        ],
        takeaway: '最高次项系数的符号与次数的奇偶性共同决定两端。',
      },
    ],
    checklist: ['横轴交点附近是否变号？'],
  },
  '214013': {
    goal: '结合运动路线解释折线，用各段变化量计算总路程。',
    examples: [
      {
        title: '总路程是最大距离的两倍，是否一定匀速往返？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-29792A69B4FE',
          why: '改变途中速率，构造总路程相同的折线。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，充分但不必要',
        steps: [
          '若先沿直线段上升到 6，再沿直线段下降到 0，停留不增加路程，合计正好 12 千米。',
          '反过来，取时刻 $0,1,2,3$ 的离家距离为 $0,2,6,0$ 千米，并用线段连接。总路程 $2+4+6=12$，但去程斜率改变。',
        ],
        takeaway: '不折返足以保证路程为 12 千米，途中允许改变速率。',
      },
    ],
    checklist: ['停留时间是否计入全程？'],
  },
  '214014': {
    goal: '从坐标轴单位判断斜率和面积代表的量。',
    examples: [
      {
        title: '斜率比能确定三角形面积吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-6A69ED8B3315',
          why: '分别求出两个条件限制的参数。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，既不充分也不必要',
        steps: [
          '斜率条件给出 $h/a=2h/(6-a)$。由 $h>0$ 得 $a=2$。',
          '面积为 $6h/2=3h$，所以面积等于 6 恰好要求 $h=2$。',
        ],
        takeaway: '$(a,h)=(2,1)$ 说明不充分，$(1,2)$ 说明不必要。',
      },
    ],
    checklist: ['面积在横轴下方时如何处理符号？'],
  },
  '214015': {
    goal: '用消元或代入求公共解，按参数区分唯一解、无解和无穷多解。',
    examples: [
      {
        title: '哪些参数使两条直线失去唯一交点？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-1C39AA24D0A1',
          why: '相加与相减分别给出两个临界参数。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$m=3$ 时无穷多解，$m=-1$ 时无解，其余唯一',
        steps: [
          '相减得 $(m-3)(x-y)=0$，相加得 $(m+1)(x+y)=6$。',
          '若 $m=3$，两式都化为 $2x+2y=3$。若 $m=-1$，相加得 $0=6$，矛盾。',
        ],
        takeaway: '其余情形由 $x=y$ 得 $x=y=3/(m+1)$，确有唯一解。',
      },
    ],
    checklist: ['回代后能同时满足两式吗？'],
  },
  '214016': {
    goal: '按所求选择判别式、因式分解或根与系数的关系。',
    examples: [
      {
        title: '怎样保证两个实根不同且都为正？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-49617973F4C0',
          why: '结合判别式、根和与根积。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，$k>0$',
        steps: [
          '判别式为 $(k+3)^2-8k=(k-1)^2+8$，恒为正，所以始终有两个不同的实根。',
          '若两根都为正，则积 $2k>0$。反过来，$k>0$ 时积为正，和 $k+3$ 也为正，两根必同为正。',
        ],
        takeaway: '临界值 $k=0$ 会出现零根，必须排除。',
      },
    ],
    checklist: ['二次项系数可能为零吗？'],
  },
  '214017': {
    goal: '保留端点和不等号方向，按题意合并多个限制。',
    examples: [
      {
        title: '开区间怎样恰好包含五个整数？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-2809230C37ED',
          why: '分别检查最后一个要保留和第一个要排除的整数。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$2<k\\le3$',
        steps: [
          '以 2 为中心，五个整数只能是 $0,1,2,3,4$。包含距离为 2 的整数要求 $2<k$。',
          '要排除 $-1,5$，距离为 3 的整数须不满足 $3<k$，故 $k\\le3$。',
        ],
        takeaway: '$k=3$ 时边界整数不在开区间内，因此上界可以取到。',
      },
    ],
    checklist: ['端点等号是否符合原式？'],
  },
  '214018': {
    goal: '按下标逐项递推，判断某个性质是否始终保留。',
    examples: [
      {
        title: '公差为偶数和每项为偶数是否等价？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-11B565ECAD2F',
          why: '分别用递推式和相邻两项证明。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，充要条件',
        steps: [
          '首项 2 为偶数。若 $d$ 为偶数，每次加 $d$ 后仍为偶数，所以所有项都为偶数。',
          '反过来，若每一项都为偶数，则 $d=a_2-a_1$ 为两个偶数之差，必为偶数。',
        ],
        takeaway: '证明必要性时，只需从“所有项”选出前两项。',
      },
    ],
    checklist: ['第一次更新使用哪个下标？'],
  },
  '214019': {
    goal: '由相邻差确定通项，再用正整数下标检验成员资格。',
    examples: [
      {
        title: '第 20 个公共项怎样定位？',
        source: {
          questionCode: 'TMUA-2018-P2-Q007',
          why: '把两条数列的公共项排成新的等差数列。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'B，余数为 1',
        steps: [
          '从 11 开始检查第一条数列的 $11,14,17$，只有 17 也在第二条数列中，所以公共首项为 17。',
          '任意两个公共项之差同时被 3 和 5 整除。每次加 15 又确实留在两个数列里，因此公共项公差为 15。',
        ],
        takeaway: '第 20 个公共项是 $17+19\\times15=302=43\\times7+1$。',
      },
    ],
    checklist: ['求得的下标是否为允许的整数？'],
  },
}
