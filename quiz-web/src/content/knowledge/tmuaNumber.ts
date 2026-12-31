// TMUA 数学1 数章节的概念、推理与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaNumberFocus } from './tmuaNumberFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '212001',
    title: '数的大小与不等号',
    summary: '用差的符号判断大小，变形前检查乘数的符号。',
    conceptFlow: {
      eyebrow: '数的大小与不等号',
      title: '取倒数时，顺序何时反转？',
      lead: '对非零的 $a<b$，有 $1/a-1/b=(b-a)/(ab)$。分子为正，只需看乘积。',
      observations: [
        {
          title: '同号',
          text: '$ab>0$，差为正，故 $1/a>1/b$。',
        },
        {
          title: '异号',
          text: '$a<0<b$，两个倒数仍一负一正。',
        },
      ],
      visualPrompt: '比较下表中负数和跨零两行。',
      steps: [
        {
          label: '比较 01',
          title: '平方前先查符号',
          paragraphs: [
            '例如比较 $-\\sqrt7$ 与 $-2.6$。由于 $7>2.6^2$，故 $\\sqrt7>2.6$。两边乘 $-1$，得到 $-\\sqrt7<-2.6$。',
          ],
          takeaway: '==两个非负数平方保序，两个非正数平方逆序。==',
        },
        {
          label: '论证 02',
          title: '区分严格与非严格不等式',
          paragraphs: [
            '$(x-1)^2\\ge0$ 对所有实数成立。若要写成 $>0$，必须排除 $x=1$。判断两个条件是否等价时，边界往往能给出反例。',
          ],
          takeaway: '==取等点决定是否保留等号。==',
        },
      ],
    },
    memory: ['同号非零数取倒数时逆序。'],
    pitfalls: ['未判断分母正负就交叉相乘。'],
  },
  {
    code: '212002',
    title: '四则运算与位值',
    summary: '把数字按位权展开，用整除或余数条件限制未知数字。',
    conceptFlow: {
      eyebrow: '四则运算与位值',
      title: '交换十位和个位，差为什么是 9 的倍数？',
      lead: '十位为 $a$、个位为 $b$ 的数是 $10a+b$。交换后为 $10b+a$。',
      observations: [
        {
          title: '相减',
          text: '差为 $9(a-b)$，只与数字之差有关。',
        },
        {
          title: '相加',
          text: '和为 $11(a+b)$，只与数字之和有关。',
        },
      ],
      visualPrompt: '观察哪两组数字交换后差相同。',
      steps: [
        {
          label: '位值 01',
          title: '从展开式读出整除条件',
          paragraphs: [
            '三位数 $100a+10b+c=99a+9b+(a+b+c)$。前两项都是 9 的倍数，因此原数与数字和除以 9 余数相同。',
          ],
          takeaway: '==判断能否被 9 整除，只需检查数字和。==',
        },
        {
          label: '限制 02',
          title: '用位数排除形式解',
          paragraphs: [
            '若两位数满足 $a-b=8$，可取 $(8,0)$ 或 $(9,1)$。若交换后仍须为两位数，第一组会产生前导零，应舍去。',
          ],
          takeaway: '==每位是 0 到 9 的整数，首位不能为零。==',
        },
      ],
    },
    memory: ['十进制展开先乘位权，再相加。'],
    pitfalls: ['把相邻数字误写成乘积。'],
  },
  {
    code: '212003',
    title: '素数、因数与倍数',
    summary: '把整除、最大公因数和因数个数转成质因数指数条件。',
    conceptFlow: {
      eyebrow: '素数、因数与倍数',
      title: '同一组质因数怎样给出公因数和公倍数？',
      lead: '$72=2^3\\cdot3^2$，$120=2^3\\cdot3\\cdot5$。缺少的质因数记作零次。',
      observations: [
        {
          title: '公因数',
          text: '每个指数均不能超过两个指数中的较小值，最大公因数为 24。',
        },
        {
          title: '公倍数',
          text: '每个指数均不能低于两个指数中的较大值，最小公倍数为 360。',
        },
      ],
      visualPrompt: '把同一列的两个指数相加，比较上下两组。',
      steps: [
        {
          label: '结构 01',
          title: '由指数还原乘积',
          paragraphs: [
            '对每个质因数，较小指数加较大指数恰为原指数之和。因此正整数的最大公因数与最小公倍数之积等于原两数之积。',
          ],
          takeaway: '==给定公因数与公倍数时，还要检查前者整除后者。==',
        },
        {
          label: '计数 02',
          title: '正因数有多少个？',
          paragraphs: [
            '若 $N=p^aq^b$，其中 $p,q$ 为不同素数，则因数中两种指数分别可取 $0$ 到 $a$、$0$ 到 $b$。独立选取得 $(a+1)(b+1)$ 种。',
          ],
          takeaway: '==要求因数个数固定，可先把个数分解为若干个大于 1 的因子之积。==',
        },
      ],
    },
    memory: ['1 只有一个正因数，既非素数也非合数。'],
    pitfalls: ['漏掉指数取零的选择。'],
  },
  {
    code: '212004',
    title: '逆运算与运算顺序',
    summary: '按括号还原运算顺序，逆推时逐步撤销最外层操作。',
    conceptFlow: {
      eyebrow: '逆运算与运算顺序',
      title: '先减 3 再乘 2，怎样还原输入？',
      lead: '若 $y=2(x-3)$，最后一步是乘 2，所以先求 $y/2$，再加 3。',
      observations: [
        {
          title: '正向',
          text: '$x=7$ 时先得 4，再得 8。',
        },
        {
          title: '逆向',
          text: '$y=8$ 时先得 4，再得 7。',
        },
      ],
      visualPrompt: '沿两行从左向右读，比较操作的顺序。',
      steps: [
        {
          label: '括号 01',
          title: '识别运算范围',
          paragraphs: [
            '$18\\div3\\times2=12$，而 $18\\div(3\\times2)=3$。乘除同级按从左到右进行，分数线则把整个分母括在一起。',
          ],
          takeaway: '==负号也有范围，$-3^2=-9$，而 $(-3)^2=9$。==',
        },
        {
          label: '逆推 02',
          title: '一步能否唯一撤销？',
          paragraphs: [
            '由 $x^2=16$ 得 $x=\\pm4$。若事先知道 $x\\ge0$，才能直接取正根。乘零也会丢失原输入，无法用除法恢复。',
          ],
          takeaway: '==逆运算要保留所有可能的原值。==',
        },
      ],
    },
    memory: ['逆推时倒转次序，并逐个换成逆运算。'],
    pitfalls: ['只换运算符却沿用原顺序。'],
  },
  {
    code: '212005',
    title: '系统列举策略',
    summary: '固定限制最多的位置，再把其余选择分成互不重复的情况。',
    conceptFlow: {
      eyebrow: '系统列举策略',
      title: '数字 0 能放在哪些位置？',
      lead: '用 0、1、2、3 不重复地组成两位偶数。个位只能是 0 或 2。',
      observations: [
        {
          title: '末位 0',
          text: '十位可用 1、2、3。',
        },
        {
          title: '末位 2',
          text: '十位不能取 0，也不能重复取 2。',
        },
      ],
      visualPrompt: '按末位分组，检查每组的首位候选。',
      steps: [
        {
          label: '分类 01',
          title: '何时相加，何时相乘？',
          paragraphs: [
            '不同末位的两组没有重叠，共 $3+2=5$ 个。若每个两位数后再附一个 A 或 B 标签，每个都有两种延伸，共 $5\\times2$ 个。',
          ],
          takeaway: '==互斥分支相加，同一分支内连续选择按实际可选数相乘。==',
        },
        {
          label: '去重 02',
          title: '选出的对象是否有顺序？',
          paragraphs: [
            '从 4 人中选 2 人当代表，依次选有 $4\\times3$ 种，每对被计两次，应除以 2。若两人分别担任正副队长，交换后职责改变，不能除。',
          ],
          takeaway: '==只有每个结果的重复次数相同，才能统一相除。==',
        },
      ],
    },
    memory: ['分类要覆盖全部结果，并让每个结果只落入一类。'],
    pitfalls: ['默认各分支的候选数相同。'],
  },
  {
    code: '212006',
    title: '平方、根、立方',
    summary: '区分主平方根与方程的全部解，用质因数指数判断完全幂。',
    conceptFlow: {
      eyebrow: '平方、根、立方',
      title: '为什么负数平方再开方会改变符号？',
      lead: '主平方根约定非负，因此 $\\sqrt{x^2}=|x|$。实数的立方根保留原符号。',
      observations: [
        {
          title: '偶次',
          text: '$(-3)^2=3^2$，平方会丢失符号。',
        },
        {
          title: '奇次',
          text: '$(-3)^3=-27$，故 $\\sqrt[3]{-27}=-3$。',
        },
      ],
      visualPrompt: '比较同一对相反数经过两类运算的结果。',
      steps: [
        {
          label: '判定 01',
          title: '完全幂怎样补齐？',
          paragraphs: [
            '$72=2^3\\cdot3^2$。要变成平方数，最少再乘 2。要变成立方数，最少再乘 3。因为乘方会使每个质因数的指数同时乘以相同的次数。',
          ],
          takeaway: '==正整数是完全平方数，当且仅当每个质因数的指数均为偶数。==',
        },
        {
          label: '化简 02',
          title: '先提取最大平方因子',
          paragraphs: [
            '$\\sqrt{72}=6\\sqrt2$，所以 $\\sqrt{72}-\\sqrt{18}=3\\sqrt2$。根号内的加法一般不能拆分，例如 $\\sqrt{9+16}=5$。',
          ],
          takeaway: '==只有根式部分相同，才能直接合并系数。==',
        },
      ],
    },
    memory: ['开平方取非负值，解平方方程需检查正负两支。'],
    pitfalls: ['给负数开实立方根时丢了负号。'],
  },
  {
    code: '212007',
    title: '数值指数律',
    summary: '先看幂之间的运算，再选择指数相加、相减或相乘。',
    conceptFlow: {
      eyebrow: '数值指数律',
      title: '为什么连乘与幂的乘方不同？',
      lead: '$2^3\\times2^2$ 一共有五个 2，而 $(2^3)^2$ 有两组三个 2。',
      observations: [
        {
          title: '同底相乘',
          text: '把两组因子接在一起，指数相加。',
        },
        {
          title: '幂再乘方',
          text: '原来的一组重复若干次，指数相乘。',
        },
      ],
      visualPrompt: '同样的两个指数，比较三种结构的结果。',
      steps: [
        {
          label: '扩展 01',
          title: '负指数与分数指数',
          paragraphs: [
            '对 $a>0$，由 $a^m a^{-m}=a^0=1$ 得 $a^{-m}=1/a^m$。又因 $(a^{1/n})^n=a$，故 $a^{1/n}=\\sqrt[n]a$，其中 $n$ 为正整数。',
          ],
          takeaway: '==$27^{-2/3}=1/(\\sqrt[3]{27})^2=1/9$。==',
        },
        {
          label: '方程 02',
          title: '何时可以比较指数？',
          paragraphs: [
            '若 $a>0$ 且 $a\\ne1$，则 $a^u=a^v$ 可推出 $u=v$。底数为 1 时任意指数都给 1。比较大小时，$0<a<1$ 的幂随指数增大而减小。',
          ],
          takeaway: '==底数决定指数比较是否保序。==',
        },
      ],
    },
    memory: ['负指数表示取倒数，分数指数的分母表示根次。'],
    pitfalls: ['把幂的加法也套用指数相加。'],
  },
  {
    code: '212008',
    title: '科学计数法',
    summary: '用十的幂跟踪数量级，运算后重新规范系数。',
    conceptFlow: {
      eyebrow: '科学计数法',
      title: '系数变大时，指数为什么要减小？',
      lead: '非零数的科学计数法为 $a\\times10^n$，其中 $1\\le |a|<10$，$n$ 为整数。',
      observations: [
        {
          title: '等值',
          text: '系数乘 10，十的幂必须除以 10，才能保持乘积不变。',
        },
        {
          title: '规范',
          text: '$0.0047=4.7\\times10^{-3}$，小数点右移三位，指数为负。',
        },
      ],
      visualPrompt: '三行数值相同，只有中间一行符合系数范围。',
      steps: [
        {
          label: '加减 01',
          title: '先统一数量级',
          paragraphs: [
            '$3.2\\times10^5-7\\times10^4=(3.2-0.7)\\times10^5$。提取公因数以后，才能直接对系数做减法。',
          ],
          takeaway: '==两个接近的数相减，结果的数量级可能明显降低。==',
        },
        {
          label: '乘除 02',
          title: '分别处理系数和指数',
          paragraphs: [
            '$(6\\times10^4)(8\\times10^{-2})=48\\times10^2=4.8\\times10^3$。除法则先除系数、减指数，再检查是否需要重新规范。',
          ],
          takeaway: '==十的幂相乘时指数相加，最后一次调整系数也会改变指数。==',
        },
      ],
    },
    memory: ['科学计数法的非零系数绝对值在 $[1,10)$ 内。'],
    pitfalls: ['系数移动小数点后忘记补偿指数。'],
  },
  {
    code: '212009',
    title: '小数、百分数与分数转换',
    summary: '在不同表示之间保留精确值，并用最简分母判断小数能否终止。',
    conceptFlow: {
      eyebrow: '小数、百分数与分数转换',
      title: '怎样预判分数能否化为有限小数？',
      lead: '有限小数可写成分母为 $10^n$ 的分数。约分后，分母只可能含质因数 2 和 5。',
      observations: [
        {
          title: '正向',
          text: '$3/40=75/1000=0.075=7.5\\%$。',
        },
        {
          title: '逆向',
          text: '最简分母若仅有 2 和 5 两类质因数，补足较少的一类即可得到十的幂。',
        },
      ],
      visualPrompt: '先约分，再观察哪些分母仍含 3。',
      steps: [
        {
          label: '循环 01',
          title: '让循环尾部完全对齐',
          paragraphs: [
            '设 $x=0.1\\overline{36}$。则 $10x=1.\\overline{36}$，$1000x=136.\\overline{36}$。相减得 $990x=135$，所以 $x=3/22$。',
          ],
          takeaway: '==两次移位的位数差取一个循环节的长度。==',
        },
        {
          label: '比例 02',
          title: '转换到最方便比较的形式',
          paragraphs: [
            '比较 $33.3\\%$ 与 $1/3$，将前者化为 $333/1000$。由于 $333\\times3=999<1000$，前者略小。',
          ],
          takeaway: '==截断小数和循环小数可能只差一点，仍不相等。==',
        },
      ],
    },
    memory: ['最简分母能整除某个十的幂，分数才有有限小数表示。'],
    pitfalls: ['未约分就根据原分母下结论。'],
  },
  {
    code: '212010',
    title: '分数小数百分数计算',
    summary: '分数相加减要统一基准，连续百分比变化要逐步更新基准。',
    conceptFlow: {
      eyebrow: '分数小数百分数计算',
      title: '同样下降四分之一，少了多少？',
      lead: '一件原价 80 元的商品先降价四分之一，再按新价降四分之一。',
      observations: [
        {
          title: '第一次',
          text: '减少 $80/4=20$ 元，剩 60 元。',
        },
        {
          title: '第二次',
          text: '减少 $60/4=15$ 元，剩 45 元。',
        },
      ],
      visualPrompt: '观察第二次降价相对于原价的比例。',
      steps: [
        {
          label: '差额 01',
          title: '把同一整体的两种状态相减',
          paragraphs: [
            '若已完成比例由 $1/3$ 变为 $3/5$，新增部分占原任务的 $3/5-1/3=4/15$。已知新增 20 项，原任务共有 $20\\div(4/15)=75$ 项。',
          ],
          takeaway: '==分数的差只有在参照整体相同时才能直接表示变化量。==',
        },
        {
          label: '逆推 02',
          title: '恢复原值用倒数倍率',
          paragraphs: [
            '下降四分之一后剩 $3/4$，要恢复必须乘 $4/3$，即比现值增加三分之一。连续两次降价则要乘 $(4/3)^2$。',
          ],
          takeaway: '==恢复所需的增幅以变化后的值为分母。==',
        },
      ],
    },
    memory: ['同一整体看比例差，连续变化看倍率积。'],
    pitfalls: ['把“剩下的几分之几”按原数计算。'],
  },
  {
    code: '212011',
    title: '分数、根式与π的精确计算',
    summary: '先保留分数、根式和圆周率，利用约分、共轭和平方差消去复杂项。',
    conceptFlow: {
      eyebrow: '分数、根式与π的精确计算',
      title: '两个无理数相乘一定是无理数吗？',
      lead: '$(3+\\sqrt5)(3-\\sqrt5)=9-5=4$。两个根式的交叉项恰好抵消。',
      observations: [
        {
          title: '同号',
          text: '两项平方时，中间项 $6\\sqrt5$ 会保留。',
        },
        {
          title: '异号',
          text: '只改变根式前的符号，可用平方差消去根式。',
        },
      ],
      visualPrompt: '比较相同两个数的和、差与积。',
      steps: [
        {
          label: '共轭 01',
          title: '把分母变成有理数',
          paragraphs: [
            '$1/(3+\\sqrt5)$ 的分子分母同乘 $3-\\sqrt5$，得到 $(3-\\sqrt5)/4$。只有两共轭量的乘积为 1 时，才能直接将其中一个写成另一个的倒数。',
          ],
          takeaway: '==乘共轭时分子与分母必须同时改变。==',
        },
        {
          label: '圆周率 02',
          title: '在最后一步前保留 $\\pi$',
          paragraphs: [
            '半径 $3/2$ 的半圆面积为 $9\\pi/8$。与半径 3 的整圆面积相比，比例为 $(9\\pi/8)/(9\\pi)=1/8$。',
          ],
          takeaway: '==先化简再决定是否需要小数近似。==',
        },
      ],
    },
    memory: ['共轭量相乘用平方差，求比时先消去公共因子。'],
    pitfalls: ['把 $\\pi$ 换成 3.14 后仍使用等号。'],
  },
  {
    code: '212012',
    title: '上下界',
    summary: '先找表达式随各变量增减的方向，再检查得到的界是否能取到。',
    conceptFlow: {
      eyebrow: '上下界',
      title: '为什么商的上界要用分母的下界？',
      lead: '设 $2\\le a<3$，$4\\le b<6$，两者可独立变化。固定 $a>0$ 时，$b$ 越小，$a/b$ 越大。',
      observations: [
        {
          title: '上界',
          text: '让 $a$ 趋近 3，同时取 $b=4$。商趋近 $3/4$，却取不到。',
        },
        {
          title: '下界',
          text: '取 $a=2$，让 $b$ 趋近 6，商只能逼近 $1/3$。',
        },
      ],
      visualPrompt: '对照加法和减法，检查哪些边界需要同时取到两个端点。',
      steps: [
        {
          label: '符号 01',
          title: '区间跨零时检查内部',
          paragraphs: [
            '若 $-3\\le x<2$，平方在负半轴递减、正半轴递增，最小值在 0 取得，最大值在 $-3$ 取得。因此 $0\\le x^2\\le9$。',
          ],
          takeaway: '==只比较端点之前，先确认区间内没有转折。==',
        },
        {
          label: '关联 02',
          title: '同一个变量不能取两个值',
          paragraphs: [
            '若 $2\\le x<3$，分子和分母都含 $x$ 时不能把它们独立取界。例如 $x/(x+1)=1-1/(x+1)$ 随 $x$ 增大而增大，范围为 $[2/3,3/4)$。',
          ],
          takeaway: '==判断端点组合能否由同一组输入实现。==',
        },
      ],
    },
    memory: ['正数相除时，大分子配小分母给出上界。'],
    pitfalls: ['混淆可逼近的上界与能达到的最大值。'],
  },
  {
    code: '212013',
    title: '取近似与误差区间',
    summary: '由舍入单位反推原数区间，区分小数位数和有效数字。',
    conceptFlow: {
      eyebrow: '取近似与误差区间',
      title: '记录为 3.0 和记录为 3，精度相同吗？',
      lead: '对正数按通常四舍五入规则，若记录值为 $r$，相邻记录值相差 $h$，原数范围为 $[r-h/2,r+h/2)$。',
      observations: [
        {
          title: '下端',
          text: '恰在下方中点，向上舍入得到 $r$。',
        },
        {
          title: '上端',
          text: '恰在上方中点，向上舍入得到下一记录值。',
        },
      ],
      visualPrompt: '比较末尾每多写一个表示精度的零，区间宽度如何变化。',
      steps: [
        {
          label: '精度 01',
          title: '找最后保留的一位',
          paragraphs: [
            '$0.00486$ 保留两位有效数字为 $0.0049$，保留两位小数为 $0.00$。有效数字从第一个非零数字起算，小数位数从小数点后起算。',
          ],
          takeaway: '==用末位所在的位值确定舍入单位。==',
        },
        {
          label: '多次舍入 02',
          title: '反推时从最后一次开始',
          paragraphs: [
            '正数先舍入到一位小数，再取整得到 6。中间结果可从 5.5 到 6.4，步长 0.1，因此最初的数满足 $5.45\\le x<6.45$。',
          ],
          takeaway: '==连续舍入可能改变结果，不能直接合并为一次取整。==',
        },
      ],
    },
    memory: ['区间宽度等于舍入单位，各侧延伸半个单位。'],
    pitfalls: ['忽略末尾表示精度的零。'],
  },
  {
    code: '212014',
    title: '估算',
    summary: '用便于心算的数定位数量级，若需证明大小关系，再构造方向明确的界。',
    conceptFlow: {
      eyebrow: '估算',
      title: '一个接近的估计值能证明结果大于 100 吗？',
      lead: '估算 $19.8\\times5.1$，用 $20\\times5=100$ 很方便。但一个因子放大、另一个缩小，误差方向还不确定。',
      observations: [
        {
          title: '估值',
          text: '乘积约为 100，可以排除数量级错误。',
        },
        {
          title: '判定',
          text: '写成 $(20-0.2)\\times5.1=102-1.02=100.98$，才确定大于 100。',
        },
      ],
      visualPrompt: '看同一个估计值怎样对应不同方向的误差。',
      steps: [
        {
          label: '放缩 01',
          title: '先决定要证明哪个方向',
          paragraphs: [
            '要证明 $39.8/4.9>8$，可直接比较 $39.8$ 和 $8\\times4.9=39.2$。分母为正使这一步保序，避免计算循环小数。',
          ],
          takeaway: '==若估计区间跨过判断门槛，就要缩小范围或改用精确比较。==',
        },
        {
          label: '检验 02',
          title: '用平方夹住根式',
          paragraphs: [
            '因为 $7^2<53<8^2$，所以 $7<\\sqrt{53}<8$。再比较 $7.25^2=52.5625$ 和 $7.35^2=54.0225$，可确定保留一位小数为 7.3。',
          ],
          takeaway: '==要保证舍入结果，比较相邻舍入区间的分界点。==',
        },
      ],
    },
    memory: ['估计用近似号，证明用有方向的不等号。'],
    pitfalls: ['把一个因子上调、另一个下调当作误差正好抵消。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaNumber: KnowledgeLesson = {
  code: '212000',
  partial: false,
  title: 'Number · 数',
  subtitle: '数的表示、精确运算与误差',
  intro: '用符号和整除条件判断等价性，分清哪些结果必须精确、哪些只需确定范围。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-number',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaNumberFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '数的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '数的表示、精确运算与误差。',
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
