// TMUA 几何例题拆解，区分年度卷、题库与独立专项练习。
import type { KnowledgeExamFocus } from './types'
export const tmuaGeometryFocus: Record<string, KnowledgeExamFocus> = {
  '215001': {
    goal: '从角名读出顶点和边，区分图中标记与需要证明的性质。',
    examples: [
      {
        title: '外心由哪一组直线确定？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-FFBB8834E822',
          why: '用等距关系识别三角形的特殊点。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，三边垂直平分线的交点',
        steps: [
          '外心到三个顶点等距。到 A、B 等距的点恰在线段 AB 的垂直平分线上。',
          '再取 BC 的垂直平分线，两线交点满足 $OA=OB=OC$，也落在 AC 的垂直平分线上。',
          '三点不共线保证前两条垂直平分线有唯一交点，故该点确为外心。',
        ],
        takeaway: '外心到顶点等距，内心到三边等距。',
      },
    ],
    checklist: ['等距对象是顶点还是边？'],
  },
  '215002': {
    goal: '先找角之间的等量或互补关系，再检查反推平行所需的条件。',
    examples: [
      {
        title: '直角可能出现在分割线的哪一端？',
        source: {
          questionCode: 'TMUA_2023_P2_Q08',
          why: '按直角出现的位置列全分割方式。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'D，仅 III',
        steps: [
          '要分成两个三角形，直线必须从一个顶点连到对边内部。新直角只能出现在分割顶点或对边交点。',
          '锐角三角形只有三条高符合要求。钝角三角形只有从钝角顶点作的高落在对边内部。',
          '在钝角内部还可以分别作垂直于两条邻边的射线，各产生一个直角。两条射线与高互不重合，否则底角会是直角。因此两类三角形都恰有三条。',
        ],
        takeaway: '只数垂足处的直角会漏掉钝角顶点处的两种分法。',
      },
    ],
    checklist: ['锐角与钝角两类是否都已检查？'],
  },
  '215003': {
    goal: '根据边、角和对角线的条件判断图形类别，用反例排除过强结论。',
    examples: [
      {
        title: '平行四边形的对角线等长能推出什么？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-D100DD6E4AE1',
          why: '利用全等判定特殊四边形，再检验附加条件。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，仅 I、II',
        steps: [
          '平行四边形的对边分别等长，故 II 成立。',
          '以 ABCD 为例，比较 ABC 和 BAD，公共边 AB、对边 BC 与 AD、对角线 AC 与 BD 分别相等。因此相邻内角相等，又互补，故都是直角。',
          '长为 2、宽为 1 的矩形满足前提，但对角线斜率为 $\\pm1/2$，并不垂直。',
        ],
        takeaway: '一个满足全部前提的反例足以排除“必然”。',
      },
    ],
    checklist: ['反例是否保留了题目中的全部前提？'],
  },
  '215004': {
    goal: '核对对应顺序和夹角位置，判断条件能否唯一确定三角形的形状与大小。',
    examples: [
      {
        title: '给出的角是否为夹角？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-E9F8E15CABF8',
          why: '检查两条已知边相交的顶点。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，由 SAS 判定全等',
        steps: [
          'AB 与 AC 交于 A，DE 与 DF 交于 D。',
          '题设的两个角正好位于这两个公共顶点，并由所给两边构成。',
          '两边和夹角分别相等，故 $\\triangle ABC\\cong\\triangle DEF$。',
        ],
        takeaway: '夹角由两条已知边共同确定。',
      },
    ],
    checklist: ['两组边的公共顶点是否正是角的顶点？'],
  },
  '215005': {
    goal: '先由平行线和公共角建立对应，再决定用全等还是相似传递条件。',
    examples: [
      {
        title: '两份相似证明哪一份有效？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-BC4E7B0CE6EE',
          why: '分别检验角和边的判定条件。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，仅 I',
        steps: [
          '论证 I 给出两组相等的对应角，由 AA 即可判相似。',
          '论证 II 的前两组边比化简为 $2/3$，但 $5/8\\ne2/3$，因为 $15\\ne16$。',
          '三组比不一致，不能按给定的对应顺序推出相似。',
        ],
        takeaway: '用交叉相乘检验比例，避免近似值误判。',
      },
    ],
    checklist: ['三组对应边的比是否全部相等？'],
  },
  '215006': {
    goal: '用坐标追踪每一步，分清连续平移和不同类型变换的先后顺序。',
    examples: [
      {
        title: '两个非零平移能相互抵消吗？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-8254975D7963',
          why: '用任意一点表示合成位移。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，仅 I、II',
        steps: [
          '任一点的位置向量 $\\mathbf p$ 先变为 $\\mathbf p+\\mathbf u$，再变为 $\\mathbf p+\\mathbf u+\\mathbf v$，故 I 成立。',
          '若有一点保持不动，等式两侧消去 $\\mathbf p$，得 $\\mathbf u+\\mathbf v=\\mathbf0$，故 II 成立。',
          '取 $(1,0)$ 与 $(-1,0)$，两步分别移动所有点，合成后每个点复位，III 不成立。',
        ],
        takeaway: '平移有一个不动点就必然固定所有点。',
      },
    ],
    checklist: ['两次非零位移是否可能抵消？'],
  },
  '215007': {
    goal: '从直角建立平方关系，用逆定理检验直角，再把平面关系推广到空间距离。',
    examples: [
      {
        title: '如何证明风筝形中的直角条件既必要又充分？',
        source: {
          questionCode: 'TMUA_2022_P2_Q11',
          why: '用勾股定理和逆定理同时处理两个方向。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，$x^2=yz$',
        steps: [
          '对角线垂直，故 $PS^2=x^2+z^2$、$PQ^2=x^2+y^2$，并且 $SQ=y+z$。',
          '由勾股定理和逆定理，P 处是直角等价于 $PS^2+PQ^2=SQ^2$。',
          '代入得 $2x^2+y^2+z^2=(y+z)^2$，消去平方项并除以 2 即得结论。',
        ],
        takeaway: '每一步都可逆，才能一次证明两个方向。',
      },
    ],
    checklist: ['是否证明了直角条件的充分性和必要性？'],
  },
  '215008': {
    goal: '分清弦、弧和由它们围成的区域，用圆心到弦的垂线建立直角三角形。',
    examples: [
      {
        title: '结论正确的证明，第一处错误在哪里？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-CCBB4C96ADD1',
          why: '从半径相等出发审查每一行推导。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'E，第 IV 行',
        steps: [
          '由半径相等得到两个等腰三角形，前 III 行成立。',
          '若两个底角为 $x$，顶角应为 $180^\\circ-2x$。另一顶角同理为 $180^\\circ-2y$。',
          '两顶角相加等于 $180^\\circ$，解得 $x+y=90^\\circ$。修正后结论成立，但原证明第 IV 行仍然错误。',
        ],
        takeaway: '审查推理时先找第一处不能从前文推出的等式。',
      },
    ],
    checklist: ['等腰三角形的顶角怎样由底角表示？'],
  },
  '215009': {
    goal: '先找角所对的弧，再判断顶点在圆上、圆心还是切点。',
    examples: [
      {
        title: '切线夹角怎样转为圆周角？',
        question:
          '从圆外一点 P 引切线 PA 和 PB，切点分别为 A、B，圆心为 O。若 $\\angle APB=68^\\circ$，C 位于优弧 AB 上，求 $\\angle ACB$。',
        answer: '$56^\\circ$',
        steps: [
          '半径与切线垂直，四边形 OAPB 有两个直角。',
          '因此较小的 $\\angle AOB=360^\\circ-180^\\circ-68^\\circ=112^\\circ$。',
          'C 在优弧上，所对为劣弧 AB，故 $\\angle ACB=112^\\circ/2$。',
        ],
        takeaway: '先确认圆周角所对的是哪段弧。',
      },
    ],
    checklist: ['圆周角对应哪一段弧？'],
  },
  '215010': {
    goal: '把等距、垂直和分点条件写成坐标关系，按可能的位置完整分类。',
    examples: [
      {
        title: '三个顶点中，直角可能在哪里？',
        source: {
          questionCode: 'TMUA_2023_P1_Q16',
          why: '检查直角在不同顶点时的解。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'E，$9/4$',
        steps: [
          '按题目顺序记三点为 A、B、C。AB 斜率为 $-4/7$。若 A 为直角，$(k-3)/3=7/4$，得 $k=33/4$。',
          '若 B 为直角，$(k+1)/(-4)=7/4$，得 $k=-8$。',
          '若 C 为直角，$(k-3)(k+1)=12$，解得 $5,-3$。四值不同，和为 $33/4-8+5-3=9/4$。',
        ],
        takeaway: '先分直角位置，再合并各分支答案。',
      },
    ],
    checklist: ['分支中有没有遗漏或重复的坐标？'],
  },
  '215011': {
    goal: '用底面的边数推算顶点、棱和面的数量，截角时分别记录新增与保留部分。',
    examples: [
      {
        title: '截去两个相对顶点增加几个面？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-2862D3681A78',
          why: '逐项核对截角后数量的变化。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，第 III 行首次出错',
        steps: [
          '每次去掉一个旧顶点并增加三个新顶点，故总数为 $8+2(3-1)=12$。',
          '旧棱均保留一段，两个三角形截面增加六条棱，共 18 条。',
          '原有六个面仍在，再加两个新面，得 8 个面。检验 $12-18+8=2$。',
        ],
        takeaway: '两次独立截角各产生一个新面。',
      },
    ],
    checklist: ['哪些面仍然存在？增加了几个截面？'],
  },
  '215012': {
    goal: '俯视图确定占地，正视图和侧视图给出各方向的最大高度。',
    examples: [
      {
        title: '怎样证明方块数已经最少？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-5E21F354A8E4',
          why: '区分高度下界和可行的实际摆法。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，7 块',
        steps: [
          '两列顶高为 3 和 2，所以至少有两柱分别达到 3 和 2。另两格已占用，每格至少一块，下界为 7。',
          '按行写出高度 $(1,2)$ 和 $(3,1)$。两列最大值为 3、2，两行最大值为 2、3。',
          '这个布置满足全部要求且恰有 7 块，因此下界可以达到。',
        ],
        takeaway: '先从一幅立面图取得下界，再用另一幅检验构造。',
      },
    ],
    checklist: ['摆法是否同时满足正视图和侧视图？'],
  },
  '215013': {
    goal: '先统一实际距离与图上距离的单位，再从出发点的正北方向顺时针量角。',
    examples: [
      {
        title: '交换起点后方位角是多少？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-CF6FBE242744',
          why: '以新起点的正北为参考。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$245^\\circ$',
        steps: [
          '从 A 看 B，方向为正北顺时针 $065^\\circ$。',
          'BA 与 AB 的方向相反，正北参考方向保持一致，所以要转半周。',
          '加上 $180^\\circ$ 得 $245^\\circ$，方向在西南象限。',
        ],
        takeaway: '反向时同时改变东西和南北分量。',
      },
    ],
    checklist: ['反向方位角是否落在一周以内？'],
  },
  '215014': {
    goal: '从垂直高度出发，利用等底、等高和恒定截面把面积或体积化成比例。',
    examples: [
      {
        title: '绝对值方程围成多大面积？',
        source: {
          questionCode: 'TMUA_2021_P1_Q09',
          why: '按坐标符号划分边界。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，2',
        steps: [
          '在第一象限，边界为 $x+y=1$，连接 $(1,0)$ 与 $(0,1)$。',
          '两坐标任意变号不影响方程，四个象限各有一个全等直角三角形区域。',
          '面积为 $4\\times\\tfrac12\\times1\\times1=2$。',
        ],
        takeaway: '先在一个象限去绝对值，再用对称性计算总量。',
      },
    ],
    checklist: ['四个象限中所围区域是否全等？'],
  },
  '215015': {
    goal: '圆柱体积看截面，外露面积看边界。组合后分别检查接合面、端面和内壁。',
    examples: [
      {
        title: '如何找齐所有整数半径？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-59DB4A2F382D',
          why: '把整数半径转化为因数对问题。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'H，I、II、III 均成立',
        steps: [
          '体积条件给出 $(R-r)(R+r)=15$。因 $0<R-r<R+r$，因数对只有 $(1,15)$、$(3,5)$。',
          '解得 $(R,r)=(8,7)$ 或 $(4,1)$，两种厚度都为奇数。',
          '两端圆环总面积为 $30\\pi$，侧面积为 $2\\pi(R+r)$，取最小和 5 后总面积为 $40\\pi$。',
        ],
        takeaway: '平方差分解给出全部整数候选，随后分别计算端面和侧面。',
      },
    ],
    checklist: ['表面积是否计入内壁和两个圆环？'],
  },
  '215016': {
    goal: '弧长与扇形面积占整圆的同一比例。先看所求边界，再决定是否加半径或减三角形。',
    examples: [
      {
        title: '相似扇形的周长差怎样求？',
        source: {
          questionCode: 'TMUA_2022_P1_Q04',
          why: '由弧长和半径共同确定面积差。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'C，8',
        steps: [
          '由图设小半径为 $r$，大半径为 $r+3$。两扇形相似，大弧长为 $6(r+3)/r$。',
          '利用 $S=rs/2$，面积差为 $3[(r+3)^2-r^2]/r=18+27/r=21$，得 $r=9$。',
          '两条弧长分别为 6 和 8，周长差为 $2\\times3+(8-6)=8$。',
        ],
        takeaway: '半径增加量在扇形周长中出现两次。',
      },
    ],
    checklist: ['周长差是否包含两条半径的变化？'],
  },
  '215017': {
    goal: '统一对应顺序和倍率方向，再根据长度、面积或体积选取倍率的次数。',
    examples: [
      {
        title: '怎样从表面积比过渡到体积差？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-07662A63725D',
          why: '在表面积和体积之间建立长度倍率。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，$1216\\,\\mathrm{cm^3}$',
        steps: [
          '面积比 $54:150=9:25$，故对应长度比为 $3:5$。',
          '体积比为 $27:125$，相差 98 份，对应 $784\\,\\mathrm{cm^3}$，每份为 8 立方厘米。',
          '总体积为 $(27+125)\\times8=1216$ 立方厘米。',
        ],
        takeaway: '面积比先开平方，再按体积取立方。',
      },
    ],
    checklist: ['已知的差值对应多少份体积？'],
  },
  '215018': {
    goal: '先定参考角和斜边，再选能直接联系已知量与未知量的三角比。',
    examples: [
      {
        title: '正切互为倒数能否推出两角互余？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-54012ACA7CA6',
          why: '检验两个方向的推理是否都有效。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，充要条件',
        steps: [
          '若 $A+B=90^\\circ$，则 $\\tan B=1/\\tan A$，故乘积为 1。',
          '反之，若乘积为 1，则 $\\tan B=1/\\tan A=\\tan(90^\\circ-A)$。',
          '两角均为锐角，正切在此区间严格递增，故 $B=90^\\circ-A$。',
        ],
        takeaway: '反推角相等要用锐角范围内的一一对应性。',
      },
    ],
    checklist: ['角的取值范围是否足以保证唯一性？'],
  },
  '215019': {
    goal: '选共同起点，把线段比例写成向量系数，再用平行、共线或交点条件确定未知数。',
    examples: [
      {
        title: '同一点的两种表示如何确定交比？',
        question:
          '在三角形 ABC 中，M、N 分别是 AB、AC 的中点，BN 与 CM 交于 X。已知 $\\overrightarrow{AB}=\\mathbf b$、$\\overrightarrow{AC}=\\mathbf c$，求 $\\overrightarrow{AX}$。',
        answer: '$\\overrightarrow{AX}=(\\mathbf b+\\mathbf c)/3$',
        steps: [
          'M、N 为中点，因此 $\\overrightarrow{AM}=\\mathbf b/2$，$\\overrightarrow{AN}=\\mathbf c/2$。',
          '设 $BX/BN=t$、$CX/CM=s$，则 $\\overrightarrow{AX}=(1-t)\\mathbf b+t\\mathbf c/2=s\\mathbf b/2+(1-s)\\mathbf c$。',
          '比较系数得 $1-t=s/2$、$t/2=1-s$，解得 $t=s=2/3$，代回即得。',
        ],
        takeaway: '同一交点在不同线段上的参数应先分别设定。',
      },
    ],
    checklist: ['比较系数前是否已确定两个方向不平行？'],
  },
}
