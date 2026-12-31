// TMUA 数学1 代数讲义，按考纲节点组织概念、推理与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaBasicAlgebraFocus } from './tmuaBasicAlgebraFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '214001',
    title: '代数记号',
    summary: '用括号、分数线和不等号把文字条件写成代数式。',
    conceptFlow: {
      eyebrow: '代数记号',
      title: '括号改变了哪一步运算？',
      lead: '把“先做什么、最后做什么”写清楚，尤其留意分数线、负号和指数的作用范围。',
      visualPrompt: '比较两组写法，找出括号改变的运算。',
      observations: [
        {
          title: '两倍之差',
          text: '$2x-y$ 只把 $x$ 乘 2。若要把差加倍，应写成 $2(x-y)$。',
        },
        {
          title: '平方范围',
          text: '$-x^2$ 先平方再取相反数，$(-x)^2$ 则把负号一起平方。',
        },
      ],
      steps: [
        {
          label: '翻译 01',
          title: '从最后一步向内读',
          paragraphs: [
            '“比 $a$ 的三倍少 $b$”以三倍为起点，得到 $3a-b$。若最后一步是把整个差除以 2，就写成 $\\frac{3a-b}{2}$。',
          ],
          takeaway: '==分数线对整个分子和整个分母起分组作用。==',
        },
        {
          label: '检验 02',
          title: '用不同数值排除误读',
          paragraphs: [
            '比较 $a-b$ 与 $b-a$ 时取 $a=5,b=2$，分别得到 3 和 $-3$。若取 $a=b$，两式都为零，无法区分。',
          ],
          takeaway: '==一次不相等就能否定恒等，一次相等不能证明恒等。==',
        },
      ],
    },
    memory: ['$ab$ 表示乘积，$a/bc$ 容易产生歧义，宜明确写出分数线。'],
    pitfalls: ['把“不大于”译成严格小于，丢掉相等的情形。'],
  },
  {
    code: '214002',
    title: '代数指数律',
    summary: '按运算结构选择指数律，检查由幂相等反推指数的条件。',
    conceptFlow: {
      eyebrow: '代数指数律',
      title: '指数什么时候相加，什么时候相乘？',
      lead: '把积、商和幂分开看。对正整数指数，乘方表示重复相乘；负指数表示取倒数。',
      visualPrompt: '固定底数，观察指数如何随运算改变。',
      observations: [
        {
          title: '同底相乘',
          text: '$x^3x^2=x^5$，两个因子总共含五个 $x$。',
        },
        {
          title: '幂再乘方',
          text: '$(x^3)^2=x^6$，有两组 $x^3$。',
        },
      ],
      steps: [
        {
          label: '结构 01',
          title: '按底数分别核算指数',
          paragraphs: [
            '设 $x,y\\ne0$。化简 $\\frac{(xy^2)^3}{x^2y}$ 时先展开外层幂，再逐个底数相除，得到 $x^{3-2}y^{6-1}=xy^5$。',
          ],
          takeaway: '==乘除法中的同底幂可以合并，和式 $x^2+x^3$ 只能先提因式。==',
        },
        {
          label: '条件 02',
          title: '从幂的相等反推指数',
          paragraphs: [
            '对正底数，$x^0=1$，$x^{-r}=1/x^r$，$x^{1/n}=\\sqrt[n]{x}$（$n$ 为正整数）。当 $x\\ne1$，$x^r=x^s$ 才能推出 $r=s$。',
          ],
          takeaway: '==若题设对一切正数成立，可以选取底数 2 来证明指数相等。==',
        },
      ],
    },
    memory: ['同底幂相除时指数作差，分母不能为零。'],
    pitfalls: ['把 $(x+y)^n$ 按乘积规则拆开。'],
  },
  {
    code: '214003',
    title: '代入与代数术语',
    summary: '辨认次数和系数，把输入整体代入函数。',
    conceptFlow: {
      eyebrow: '代入与代数术语',
      title: '代入的是一个数，还是一个完整的式子？',
      lead: '代入时把输入整体放进每个变量的位置。系数随项保留，负号也属于系数。',
      visualPrompt: '比较相反输入，找出变号的项。',
      observations: [
        {
          title: '读系数',
          text: '在 $P(x)=3-2x^2+x$ 中，二次项系数为 $-2$，一次项系数为 1，常数项为 3。',
        },
        {
          title: '求次数',
          text: '先合并同类项，再看剩余非零项的最高次数。$x^3+x-x^3$ 是一次式。',
        },
      ],
      steps: [
        {
          label: '代入 01',
          title: '输入为和或差时保留括号',
          paragraphs: [
            '把 $t-1$ 代入 $P$ 得 $3-2(t-1)^2+(t-1)$。展开后得到 $-2t^2+5t$，可令 $t=1$ 检查结果是否等于 $P(0)$。',
          ],
          takeaway: '==替换所有出现的变量，平方作用于整个输入。==',
        },
        {
          label: '参数 02',
          title: '最高次项何时消失？',
          paragraphs: [
            '对 $(k-2)x^2+kx+1$，若 $k=2$，二次项系数为零，式子变为 $2x+1$。其余 $k$ 才给出二次式。',
          ],
          takeaway: '==次数取决于化简后非零项的指数。==',
        },
      ],
    },
    memory: ['代入负数或整式时，先把它括起来。'],
    pitfalls: ['把项数当作多项式的次数。'],
  },
  {
    code: '214004',
    title: '合并、展开与提公因式',
    summary: '合并同类项，利用分配律在和式与乘积之间转换。',
    conceptFlow: {
      eyebrow: '合并、展开与提公因式',
      title: '什么时候可以把整个括号当成一项？',
      lead: '分配律 $aU+bU=(a+b)U$ 对任意相同的表达式 $U$ 都成立。',
      visualPrompt: '每个格子对应一对因式中的项相乘。',
      observations: [
        {
          title: '同类项',
          text: '$3x^2-5x^2=-2x^2$。$x^2$ 与 $x$ 的次数不同，不能合并。',
        },
        {
          title: '同一因式',
          text: '$3(x-1)+x(x-1)$ 有公因式 $x-1$，直接写成 $(x+3)(x-1)$。',
        },
      ],
      steps: [
        {
          label: '展开 01',
          title: '先处理括号外的符号',
          paragraphs: [
            '展开 $(2x-3)(x+1)$ 时，第一组是 $2x^2+2x$，第二组是 $-3x-3$。合并得到 $2x^2-x-3$。',
          ],
          takeaway: '==减去一个括号相当于把括号内每一项乘以 $-1$。==',
        },
        {
          label: '逆用 02',
          title: '把相反的因式统一方向',
          paragraphs: [
            '在 $x(2-x)+3(x-2)$ 中，$2-x=-(x-2)$，因此可写成 $(3-x)(x-2)$。展开两边都得到 $-x^2+5x-6$。',
          ],
          takeaway: '==公因式相差一个负号时，先把负号移到系数上。==',
        },
      ],
    },
    memory: ['提取公因式后，括号内每项都要除以该因式。'],
    pitfalls: ['提完公因式就把被完全提出的一项删去，漏写 1。'],
  },
  {
    code: '214005',
    title: '二次式因式分解',
    summary: '从乘积和系数寻找整数因式，再用展开检验。',
    conceptFlow: {
      eyebrow: '二次式因式分解',
      title: '如何从系数确定两个一次因式？',
      lead: '展开 $(x+r)(x+s)$ 得 $x^2+(r+s)x+rs$。常数项限制乘积，一次项系数限制和。',
      visualPrompt: '比较各行的和，找出符合一次项系数的一组。',
      observations: [
        {
          title: '先看乘积',
          text: '$x^2+x-6$ 的常数项为负，两个整数一正一负。',
        },
        {
          title: '再看和',
          text: '$3+(-2)=1$，所以原式为 $(x+3)(x-2)$。',
        },
      ],
      steps: [
        {
          label: '拆项 01',
          title: '首项系数不为 1 时怎样分组？',
          paragraphs: [
            '对 $ax^2+bx+c$，找乘积为 $ac$、和为 $b$ 的两个数。以 $6x^2+x-2$ 为例，选 4 和 $-3$，得到 $2x(3x+2)-(3x+2)$。',
          ],
          takeaway: '==分组后出现同一个括号，才能提出它得到 $(2x-1)(3x+2)$。==',
        },
        {
          label: '辨形 02',
          title: '先识别平方差与完全平方',
          paragraphs: [
            '若无一次项，检查是否有 $A^2-B^2=(A-B)(A+B)$。若首尾是平方，还需中间项等于 $\\pm2AB$ 才能写成 $(A\\pm B)^2$。',
          ],
          takeaway: '==找不到整数因式只能排除整数分解，$x^2-2$ 仍有两个实根。==',
        },
      ],
    },
    memory: ['$(x-r)(x-s)$ 的根为 $r,s$，一次项系数为 $-(r+s)$。'],
    pitfalls: ['把括号里的常数直接当成方程的根。'],
  },
  {
    code: '214006',
    title: '表达式与代数分式化简',
    summary: '先保留原分母的限制，再约分或通分。',
    conceptFlow: {
      eyebrow: '表达式与代数分式化简',
      title: '约分以后，原来的限制还在吗？',
      lead: '代数分式的分母不能为零。先记录所有禁值，再把分子和分母分别写成乘积。',
      visualPrompt: '检查被约掉的因式在哪一行等于零。',
      observations: [
        {
          title: '因式',
          text: '$\\frac{x^2-4}{x-2}=\\frac{(x-2)(x+2)}{x-2}$，要求 $x\\ne2$。',
        },
        {
          title: '范围',
          text: '化简结果为 $x+2$，但在 $x=2$ 处原式没有值。图像是少了 $(2,4)$ 的直线。',
        },
      ],
      steps: [
        {
          label: '约分 01',
          title: '只有整个分子的因式才能消去',
          paragraphs: [
            '在 $\\frac{x+3}{x}$ 中，$x$ 并非整个分子的因式。若 $x\\ne0$，可拆成 $1+3/x$，不能把分子中的 $x$ 直接划去。',
          ],
          takeaway: '==先提因式，再看分母是否有相同的非零因式。==',
        },
        {
          label: '通分 02',
          title: '保留各分母的限制',
          paragraphs: [
            '当 $x\\ne0,-1$，有 $\\frac1x-\\frac1{x+1}=\\frac{(x+1)-x}{x(x+1)}=\\frac1{x(x+1)}$。若要除以另一个分式，还要排除除数为零的情况。',
          ],
          takeaway: '==通分时减号作用于整个新分子。==',
        },
      ],
    },
    memory: ['等价化简同时保留函数值和允许的输入。'],
    pitfalls: ['把约分后可以代入的值当成原式的合法输入。'],
  },
  {
    code: '214007',
    title: '公式变形',
    summary: '收集目标字母，区分除数为零和开方时的不同情况。',
    conceptFlow: {
      eyebrow: '公式变形',
      title: '同一个字母出现两次，怎样把它单独写出来？',
      lead: '目标字母分散在多项中时，先把含它的项移到同一侧。',
      visualPrompt: '按系数和常数是否为零分别判断。',
      observations: [
        {
          title: '收集',
          text: '由 $y=ax+bx+c$ 得 $(a+b)x=y-c$。',
        },
        {
          title: '除法',
          text: '当 $a+b\\ne0$ 时，$x=(y-c)/(a+b)$。',
        },
      ],
      steps: [
        {
          label: '分类 01',
          title: '不能相除时回到上一步',
          paragraphs: ['若 $a+b=0$，原式变成 $y=c$。当 $y=c$ 时任意实数 $x$ 都满足；否则无解。'],
          takeaway: '==除以含参数的式子前，先检查它是否为零。==',
        },
        {
          label: '开方 02',
          title: '根据原变量的范围选符号',
          paragraphs: [
            '由 $A=\\pi r^2$ 求半径，几何上 $r\\ge0$，故 $r=\\sqrt{A/\\pi}$。若改成求实数 $x$ 满足 $x^2=9$，则正负两支都要保留。',
          ],
          takeaway: '==开平方时 $\\sqrt{x^2}=|x|$。==',
        },
      ],
    },
    memory: ['先收集目标字母，再提公因式。'],
    pitfalls: ['在没有非负条件时丢掉负根。'],
  },
  {
    code: '214008',
    title: '方程、恒等式与等价证明',
    summary: '分清求解与证明，检查推理能否双向成立。',
    conceptFlow: {
      eyebrow: '方程、恒等式与等价证明',
      title: '一个等号是在提问，还是在陈述规律？',
      lead: '解方程要找所有使等式成立的输入；证明恒等要说明它在约定范围内处处成立。',
      visualPrompt: '找出一行可以否定逆命题的输入。',
      observations: [
        {
          title: '方程',
          text: '$x^2=x$ 只有 $0,1$ 两个解。',
        },
        {
          title: '恒等',
          text: '$x^2-x\\equiv x(x-1)$ 对每个实数成立。',
        },
      ],
      steps: [
        {
          label: '证明 01',
          title: '怎样证明两个整式恒等？',
          paragraphs: [
            '展开后按幂次比较系数。例如 $a(x+1)+b\\equiv3x+5$ 要求 $a=3$ 且 $a+b=5$，解得 $b=2$。代回后两边均为 $3x+5$。',
          ],
          takeaway: '==代入一个反例可以否定恒等，证明则要覆盖全部允许值。==',
        },
        {
          label: '方向 02',
          title: '检验变形能否反推',
          paragraphs: [
            '由 $x=2$ 能推出 $x^2=4$，但 $x=-2$ 使逆命题失败。若同时要求 $x\\ge0$，这两条条件才等价。',
          ],
          takeaway: '==判断等价要分别验证两个方向，也可以逐步使用可逆变形。==',
        },
      ],
    },
    memory: ['方程等价意味着解集相同。'],
    pitfalls: ['把变形得到的候选值全部作为原方程的解。'],
  },
  {
    code: '214009',
    title: '四象限坐标',
    summary: '从带符号的坐标求位移、中点和距离。',
    conceptFlow: {
      eyebrow: '四象限坐标',
      title: '线段跨过坐标轴，怎样确定中点？',
      lead: '横坐标向右为正，纵坐标向上为正。先按顺序读取两个分量，再分别计算。',
      visualPrompt: '沿线段从 A 走到 M，再从 M 走到 B。',
      observations: [
        {
          title: '位置',
          text: '$A=(-2,1)$ 在第二象限，$B=(2,-3)$ 在第四象限。',
        },
        {
          title: '中点',
          text: '横坐标平均为 0，纵坐标平均为 $-1$，故 $M=(0,-1)$ 位于纵轴上。',
        },
      ],
      steps: [
        {
          label: '位移 01',
          title: '用终点减起点',
          paragraphs: [
            '从 $A$ 到 $B$ 的位移为 $(4,-4)$，一半为 $(2,-2)$。把它加到 $A$ 上就到达 $M$。距离则为 $\\sqrt{4^2+(-4)^2}=4\\sqrt2$。',
          ],
          takeaway: '==位移有方向，距离取非负值。==',
        },
        {
          label: '逆推 02',
          title: '已知中点和端点',
          paragraphs: [
            '若 $M=(h,k)$ 是 $A=(a,b)$ 与 $B$ 的中点，则 $B=(2h-a,2k-b)$。将 $A$ 关于原点对称，就是取 $h=k=0$。',
          ],
          takeaway: '==关于一个点对称时，对称中心是原来的点与像点的中点。==',
        },
      ],
    },
    memory: ['轴上的点不属于任何象限。'],
    pitfalls: ['把关于横轴对称误写成改变横坐标的符号。'],
  },
  {
    code: '214010',
    title: '线性函数、斜率与直线',
    summary: '由斜率和一点写直线，用截距判断相对位置。',
    conceptFlow: {
      eyebrow: '线性函数、斜率与直线',
      title: '从两个点怎样确定直线？',
      lead: '斜率表示纵坐标变化量与横坐标变化量之比。取差时，两组坐标按同一方向相减。',
      visualPrompt: '沿虚线向右走 4 格，观察纵坐标变化。',
      observations: [
        {
          title: '方向',
          text: '经过 $(-2,2)$ 和 $(2,0)$ 的直线斜率为 $-2/4=-1/2$。',
        },
        {
          title: '截距',
          text: '把 $(2,0)$ 代入 $y=-x/2+c$ 得 $c=1$，直线向右下降。',
        },
      ],
      steps: [
        {
          label: '方程 01',
          title: '已知一点时用点斜式',
          paragraphs: [
            '过 $(x_0,y_0)$ 且斜率为 $m$ 的直线满足 $y-y_0=m(x-x_0)$。若两点横坐标相同，直线为 $x=x_0$，斜率不存在。',
          ],
          takeaway: '==水平线斜率为零，竖直线没有斜率。==',
        },
        {
          label: '关系 02',
          title: '平行、重合与垂直',
          paragraphs: [
            '两条斜率存在的直线若斜率相等，还要比较纵截距。截距不同则平行，相同则重合。若斜率之积为 $-1$，两线垂直。',
          ],
          takeaway: '==水平线与竖直线垂直，需单独判断。==',
        },
      ],
    },
    memory: ['令 $x=0$ 求纵截距，令 $y=0$ 求横截距。'],
    pitfalls: ['用纵截距的正负直接判断横截距的正负。'],
  },
  {
    code: '214011',
    title: '二次图像、根与转折点',
    summary: '借助对称轴和配方定位顶点，用符号判断根的位置。',
    conceptFlow: {
      eyebrow: '二次图像、根与转折点',
      title: '知道两个根，怎样找转折点？',
      lead: '二次曲线关于一条竖直线对称。已知两根时，先取它们的平均值定位对称轴。',
      visualPrompt: '比较两个零点到虚线的水平距离。',
      observations: [
        {
          title: '交点',
          text: '$y=(x+1)(x-3)/2$ 在 $x=-1,3$ 时等于零。',
        },
        {
          title: '顶点',
          text: '对称轴为 $x=1$，代入得到 $y=-2$。开口向上，所以这是最低点。',
        },
      ],
      steps: [
        {
          label: '配方 01',
          title: '没有给根时直接读顶点',
          paragraphs: [
            '将 $ax^2+bx+c$ 写成 $a(x-h)^2+k$，其中 $h=-b/(2a)$，$a\\ne0$。因为平方最小为零，$a>0$ 时 $k$ 为最小值，$a<0$ 时为最大值。',
          ],
          takeaway: '==若自变量受限，先看顶点是否在允许范围内，再比较端点。==',
        },
        {
          label: '定位 02',
          title: '从函数值的符号找根',
          paragraphs: [
            '若二次函数在某区间两端异号，图像在中间必穿过横轴。两段互不重叠的开区间各找到一根，就已找到全部不同实根。',
          ],
          takeaway: '==两端同号也可能有两个根，例如 $x^2-1$ 在 $-2,2$ 处均为正。==',
        },
      ],
    },
    memory: ['两根确定对称轴，顶点高度还取决于二次项系数。'],
    pitfalls: ['把转折点的横坐标当作最小值。'],
  },
  {
    code: '214012',
    title: '常见函数图像',
    summary: '从定义域、对称性、零点和两端走势辨认曲线。',
    conceptFlow: {
      eyebrow: '常见函数图像',
      title: '穿过原点就能认出函数吗？',
      lead: '比较 $y=x^2$ 与 $y=x^3$。两者都过 $(0,0)$ 和 $(1,1)$，但负半轴上符号不同。',
      visualPrompt: '从原点向左看，比较实线和虚线的符号。',
      observations: [
        {
          title: '对称性',
          text: '将 $x$ 换成 $-x$，平方值不变，立方值变号，两图分别关于纵轴和原点对称。',
        },
        {
          title: '局部走势',
          text: '在 $0<x<1$ 时，$x^3<x^2$。在 $x>1$ 时，不等号反向。',
        },
      ],
      steps: [
        {
          label: '辨认 01',
          title: '先看定义域和渐近线',
          paragraphs: [
            '$y=1/x$ 分成两支，避开两条坐标轴。$y=\\sqrt x$ 从原点开始且只在右侧。$y=2^x$ 经过 $(0,1)$，向左无限接近横轴。',
          ],
          takeaway: '==先排除不允许的输入，再比较关键点和两端。==',
        },
        {
          label: '草图 02',
          title: '从根的重数判断穿轴方向',
          paragraphs: [
            '将多项式写成 $(x-r)^m Q(x)$ 且 $Q(r)\\ne0$。在 $r$ 附近，$Q$ 保持同号，是否穿过横轴取决于 $m$ 的奇偶性。',
          ],
          takeaway: '==奇重根两侧变号，偶重根两侧同号。==',
        },
      ],
    },
    memory: ['多项式两端走势由最高次项决定。'],
    pitfalls: ['只核对原点和一个整点就认定图像。'],
  },
  {
    code: '214013',
    title: '实际情境中的图像',
    summary: '结合运动路线解释折线，用各段变化量计算总路程。',
    conceptFlow: {
      eyebrow: '实际情境中的图像',
      title: '离家距离下降，行驶路程也减少吗？',
      lead: '沿直路同一侧往返时，纵坐标记录离家的距离。下降表示靠近家，已走路程仍在增加。',
      visualPrompt: '查看平台段和返程各用了多久。',
      observations: [
        {
          title: '读段',
          text: '前 2 小时离家 6 千米，接着停 1 小时，再用 1 小时返回。',
        },
        {
          title: '合计',
          text: '总路程 $6+6=12$ 千米，全程用时 4 小时，平均速率为 3 千米每小时。',
        },
      ],
      steps: [
        {
          label: '斜率 01',
          title: '看方向还是看快慢？',
          paragraphs: [
            '去程斜率为 3，返程斜率为 $-6$。在这条直路上，返程速率为去程的两倍。若只给离家距离而允许绕圈，水平段也可能表示沿等距圆周运动。',
          ],
          takeaway: '==先核对运动路线是否受限，再解释斜率。==',
        },
        {
          label: '累计 02',
          title: '多次折返怎样求总路程？',
          paragraphs: [
            '若同一侧上的距离依次为 $0,6,4,5,0$，总路程为 $6+2+1+5=14$，超过最大距离的两倍。休息时间也要算入全程用时。',
          ],
          takeaway: '==逐段累加距离变化的绝对值，保留每次折返。==',
        },
      ],
    },
    memory: ['回到起点时净位移为零，总路程仍可为正。'],
    pitfalls: ['把离家距离图的面积当成路程。'],
  },
  {
    code: '214014',
    title: '图像斜率与面积',
    summary: '从坐标轴单位判断斜率和面积代表的量。',
    conceptFlow: {
      eyebrow: '图像斜率与面积',
      title: '同一张速度图，斜率和面积分别表示什么？',
      lead: '速度随时间线性变化时，斜率给出加速度，图线与时间轴间的带符号面积给出位移。',
      visualPrompt: '按两个折点把阴影分成三个区域。',
      observations: [
        {
          title: '斜率',
          text: '速度从 0 在 2 秒内增加到 4 米每秒，加速度为 $2\\,\\mathrm{m/s^2}$。',
        },
        {
          title: '面积',
          text: '再匀速 1 秒，最后用 1 秒减到零。三段面积之和为 $4+4+2=10$ 米。',
        },
      ],
      steps: [
        {
          label: '单位 01',
          title: '用坐标轴单位区分乘除',
          paragraphs: [
            '斜率用纵轴单位除以横轴单位。面积用两个单位相乘，如 $(\\mathrm{m/s})\\cdot\\mathrm s=\\mathrm m$。折线每段可用梯形面积 $\\frac12(v_1+v_2)\\Delta t$。',
          ],
          takeaway: '==曲线上的瞬时变化率看切线斜率，区间平均变化率看割线斜率。==',
        },
        {
          label: '符号 02',
          title: '穿过时间轴时分段计算',
          paragraphs: [
            '若先以 3 米每秒运动 2 秒，再以 $-2$ 米每秒运动 1 秒，位移为 $6-2=4$ 米，路程为 $6+2=8$ 米。',
          ],
          takeaway: '==求路程时在速度变号处拆分，再加各块面积的绝对值。==',
        },
      ],
    },
    memory: ['平均速度为总位移除以总时间。'],
    pitfalls: ['把速度图的水平线段解释为静止。'],
  },
  {
    code: '214015',
    title: '方程与联立方程',
    summary: '用消元或代入求公共解，按参数区分唯一解、无解和无穷多解。',
    conceptFlow: {
      eyebrow: '方程与联立方程',
      title: '联立后为什么可能没有唯一解？',
      lead: '联立要求同一组数同时满足两个方程。消元后剩下的等式能告诉我们有几组解。',
      visualPrompt: '当系数消失时，比较右侧是否也为零。',
      observations: [
        {
          title: '消元',
          text: '由 $x+y=5$ 和 $x-y=1$ 相加得 $2x=6$，回代得 $(x,y)=(3,2)$。',
        },
        {
          title: '验证',
          text: '只满足和为 5 的有无穷多组，第二个条件排除了其余各组。',
        },
      ],
      steps: [
        {
          label: '分类 01',
          title: '特殊参数会让哪一步失效？',
          paragraphs: [
            '联立 $x+y=2$ 和 $x+ky=b$，相减得 $(k-1)y=b-2$。若 $k\\ne1$ 就能唯一求出 $y$ 和 $x$。若 $k=1$，要检查 $b=2$ 是否成立。',
          ],
          takeaway: '==消元后出现恒等式说明两条直线重合，矛盾说明两线平行且不重合。==',
        },
        {
          label: '代入 02',
          title: '一个方程是二次式时',
          paragraphs: [
            '联立 $y=x+2$ 和 $y=x^2$ 得 $(x-2)(x+1)=0$。每个横坐标分别回代，得到 $(2,4)$ 和 $(-1,1)$。若另有 $x>0$，只保留第一组。',
          ],
          takeaway: '==解是有序数对，必须符合两个原式与全部限制。==',
        },
      ],
    },
    memory: ['相加或相减前先比较对应项的系数。'],
    pitfalls: ['直接除以含参数的系数，漏掉无解或无穷多解。'],
  },
  {
    code: '214016',
    title: '二次方程',
    summary: '按所求选择判别式、因式分解或根与系数的关系。',
    conceptFlow: {
      eyebrow: '二次方程',
      title: '只问根的个数，需要求出根吗？',
      lead: '对 $ax^2+bx+c=0$，先确认 $a\\ne0$。配方得到 $(2ax+b)^2=b^2-4ac$，右侧的符号决定实根数。',
      visualPrompt: '观察常数项增大时实根数的变化。',
      observations: [
        {
          title: '根数',
          text: '令 $\\Delta=b^2-4ac$。正数有两个相反的平方根，零只给一个值，负数没有实平方根。',
        },
        {
          title: '根值',
          text: '当 $\\Delta\\ge0$ 时，$x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}$。若能直接因式分解，用零乘积更快。',
        },
      ],
      steps: [
        {
          label: '筛选 01',
          title: '两个不同正根还需哪些条件？',
          paragraphs: [
            '比较 $a(x-r)(x-s)$ 的系数得 $r+s=-b/a$、$rs=c/a$。有两个不同实根后，积为正说明同号，和为正排除两根均负。',
          ],
          takeaway: '==两不同正根要求 $\\Delta>0$、$-b/a>0$、$c/a>0$ 同时成立。==',
        },
        {
          label: '参数 02',
          title: '检查方程是否降次',
          paragraphs: [
            '在 $kx^2-2x+1=0$ 中，$k=0$ 给一个一次方程的解；$k=1$ 给一个二重根。二者都只有一个不同实解。',
          ],
          takeaway: '==把“唯一解”转成判别式为零之前，要确认仍是二次式。==',
        },
      ],
    },
    memory: ['异号实根意味着积为负。'],
    pitfalls: ['把判别式大于零误认为两个根都为正。'],
  },
  {
    code: '214017',
    title: '一次不等式',
    summary: '保留端点和不等号方向，按题意合并多个限制。',
    conceptFlow: {
      eyebrow: '一次不等式',
      title: '不等号什么时候反向？',
      lead: '两边同时加减同一个数保持次序。乘或除以负数会使数轴上的左右次序颠倒。',
      visualPrompt: '找出同时满足两列条件的行。',
      observations: [
        {
          title: '变形',
          text: '由 $5-2x>1$ 得 $-2x>-4$，再除以 $-2$ 得 $x<2$。',
        },
        {
          title: '边界',
          text: '取 $x=2$ 时两侧相等，严格不等式应排除它。取 $x=0$ 可验证解的方向。',
        },
      ],
      steps: [
        {
          label: '合并 01',
          title: '同时满足取交集，满足其一取并集',
          paragraphs: [
            '若 $-1\\le x$ 且 $x<2$，合并为 $[-1,2)$。若换成“或”，每个实数至少满足一个条件，并集是全体实数。',
          ],
          takeaway: '==开端点排除等号，闭端点包含等号。==',
        },
        {
          label: '分类 02',
          title: '除数符号未知时怎样处理？',
          paragraphs: [
            '考虑 $ax<2$。当 $a>0$ 时有 $x<2/a$；当 $a<0$ 时有 $x>2/a$。若 $a=0$，原式为 $0<2$，所有实数都符合。',
          ],
          takeaway: '==含参数的系数可能为零，先分类再相除。==',
        },
      ],
    },
    memory: ['数整数解时先写出最小、最大允许整数，再用末项减首项加 1。'],
    pitfalls: ['把严格不等式的整数端点算入解集。'],
  },
  {
    code: '214018',
    title: '生成数列',
    summary: '按下标逐项递推，判断某个性质是否始终保留。',
    conceptFlow: {
      eyebrow: '生成数列',
      title: '递推式里，代入的是哪一项的编号？',
      lead: '先看起始下标。若给出 $u_1=3$ 和 $u_{n+1}=u_n+2n$，第一次更新用 $n=1$。',
      visualPrompt: '上一行的结果就是下一行的输入。',
      observations: [
        {
          title: '第一步',
          text: '$u_2=3+2\\times1=5$。',
        },
        {
          title: '第二步',
          text: '$u_3=5+2\\times2=9$。每次同时更新当前项和下标。',
        },
      ],
      steps: [
        {
          label: '结构 01',
          title: '区分固定增量与变化增量',
          paragraphs: [
            '若 $u_{n+1}=u_n+d$，每次多 $d$。本例每次多 $2n$，所以不能把第一次的增量一直用下去。若每次乘同一个数，则按固定倍数生成。',
          ],
          takeaway: '==相邻项的差与相邻项的比描述不同规律。==',
        },
        {
          label: '论证 02',
          title: '如何证明所有项都有同一性质？',
          paragraphs: [
            '本例首项为奇数。若当前项是奇数，加上偶数 $2n$ 后仍是奇数，因此从首项起性质会一直保留。反过来，要否定“每项均为奇数”，找到一个偶数项即可。',
          ],
          takeaway: '==证明所有项都满足时，需要起点成立且递推保持该性质。==',
        },
      ],
    },
    memory: ['从第 1 项走到第 $n$ 项要更新 $n-1$ 次。'],
    pitfalls: ['只看前几项就断言规律永远成立。'],
  },
  {
    code: '214019',
    title: '数列第n项',
    summary: '由相邻差确定通项，再用正整数下标检验成员资格。',
    conceptFlow: {
      eyebrow: '数列第n项',
      title: '怎样由差分确定第 n 项？',
      lead: '先核对编号和已知规律。若首项为 $a$、公差为 $d$，第 $n$ 项就是 $a+(n-1)d$。',
      visualPrompt: '比较最后一列的相邻差。',
      observations: [
        {
          title: '一次式',
          text: '等差数列 $5,8,11,\\ldots$ 的通项为 $5+3(n-1)=3n+2$。',
        },
        {
          title: '二次式',
          text: '若已知通项为 $An^2+Bn+C$，相邻差为 $2An+A+B$，二阶差恒为 $2A$。',
        },
      ],
      steps: [
        {
          label: '求式 01',
          title: '先减去二次项，再看剩余数列',
          paragraphs: [
            '已知 $4,9,16,25,\\ldots$ 来自二次式。二阶差为 2，故 $A=1$。减去 $n^2$ 后得到 $3,5,7,9,\\ldots$，对应 $2n+1$，因此原式为 $(n+1)^2$。',
          ],
          takeaway: '==只给有限项且不限制规律时，不能唯一确定通项。==',
        },
        {
          label: '反求 02',
          title: '某个数是否属于数列？',
          paragraphs: [
            '若 $u_n=3n+2$ 且 $n\\ge1$，则 $u_n=20$ 给出 $n=6$，而 $u_n=21$ 给出 $n=19/3$，不符合下标要求。',
          ],
          takeaway: '==方程有实数解仍需检查下标是否为允许的整数。==',
        },
      ],
    },
    memory: ['二次通项的二阶差等于二次项系数的两倍。'],
    pitfalls: ['把等差数列的首项直接当成 $dn+c$ 中的常数项。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaBasicAlgebra: KnowledgeLesson = {
  code: '214000',
  partial: false,
  title: 'Algebra · 代数',
  subtitle: '代数式、图像、方程与数列',
  intro: '从符号的作用范围出发，判断变形是否等价，再用图像、参数与反例检验结论。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-basic-algebra',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaBasicAlgebraFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '代数的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '代数运算、图像和数列。',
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
