// TMUA 数学1 几何讲义，按考纲组织判定、测量和空间推理。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaGeometryFocus } from './tmuaGeometryFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '215001',
    title: '几何术语与记号',
    summary: '从角名读出顶点和边，区分图中标记与需要证明的性质。',
    conceptFlow: {
      eyebrow: '几何术语与记号',
      title: '同一顶点，怎样指明所求角？',
      lead: '在 $\\angle ABC$ 中，B 是顶点，BA 和 BC 是两条边。若从 B 再引一条射线 BD，只写 $\\angle B$ 就可能有歧义。',
      visualPrompt: '读出两条射线，再检查等角标记。',
      observations: [
        {
          title: '分角',
          text: '当 BD 在角内时，$\\angle ABC=\\angle ABD+\\angle DBC$。',
        },
        {
          title: '平分',
          text: '平分还需两个小角相等。仅凭 D 落在 AC 上，不能推出 BD 平分这个角。',
        },
      ],
      steps: [
        {
          label: '记号 01',
          title: '点的顺序何时重要？',
          paragraphs: [
            '线段 AB 与 BA 等长，角 ABC 与 CBA 的两边相同。射线 BA 的起点是 B，而射线 AB 的起点是 A。',
          ],
          takeaway: '==向量还记录方向，$\\overrightarrow{AB}=-\\overrightarrow{BA}$。==',
        },
        {
          label: '条件 02',
          title: '区分中线、高和角平分线',
          paragraphs: [
            '若 D 是 AC 的中点，BD 是中线。若 $BD\\perp AC$，BD 是高。当 $AB=BC$ 且 D 是中点时，可用三边全等证明两侧角相等，BD 也平分顶角。',
          ],
          takeaway: '==三条线重合需要额外条件。==',
        },
      ],
    },
    memory: ['中间字母是角的顶点。', '等长、平行和垂直都要有依据。'],
    pitfalls: ['把图上看似等长的边当成已知。', '把角平分线直接当作中线。'],
  },
  {
    code: '215002',
    title: '角度性质',
    summary: '先找角之间的等量或互补关系，再检查反推平行所需的条件。',
    conceptFlow: {
      eyebrow: '角度性质',
      title: '一条截线能确定几个角？',
      lead: '同一交点处，对顶角相等，邻补角之和为 $180^\\circ$。把角传到另一个交点，还要知道两条直线的关系。',
      visualPrompt: '沿截线找相同位置，区分锐角和它的邻补角。',
      observations: [
        {
          title: '平行',
          text: '两条平行线被截，同位角相等、内错角相等，同旁内角互补。',
        },
        {
          title: '逆推',
          text: '同一截线产生的一对内错角相等，也能反过来证明两直线平行。',
        },
      ],
      steps: [
        {
          label: '追角 01',
          title: '利用三角形外角缩短推导',
          paragraphs: [
            '把三角形一边延长，所得外角与相邻内角互补。用 $180^\\circ$ 减去相邻内角，恰得另两个内角的和。',
          ],
          takeaway: '==外角等于两个不相邻内角之和。==',
        },
        {
          label: '多边形 02',
          title: '先看能否使用正多边形条件',
          paragraphs: [
            '从凸 $n$ 边形的一个顶点连出对角线，得到 $n-2$ 个三角形，内角和为 $(n-2)180^\\circ$。绕一周的外角和为 $360^\\circ$，正多边形每个外角是 $360^\\circ/n$。',
          ],
          takeaway: '==已知角和不代表每个角都相等。==',
        },
      ],
    },
    memory: ['对顶角相等不依赖平行条件。', '同旁内角互补可用于判平行。'],
    pitfalls: ['把同旁内角当作内错角。', '将延长线上的交点当作边上的点。'],
  },
  {
    code: '215003',
    title: '四边形与三角形性质',
    summary: '根据边、角和对角线的条件判断图形类别，用反例排除过强结论。',
    conceptFlow: {
      eyebrow: '四边形与三角形性质',
      title: '对角线互相平分能确定什么？',
      lead: '若 AC 与 BD 相交于 O，且 $AO=OC$、$BO=OD$，两组对顶角使相对的小三角形分别全等。',
      visualPrompt: '同一组短线只标同一条对角线的两半。',
      observations: [
        {
          title: '基本结论',
          text: '由对应角相等得到两组对边分别平行，所以 ABCD 是平行四边形。',
        },
        {
          title: '附加条件',
          text: '在此基础上，对角线等长可判矩形，垂直可判菱形，两者同时成立可判正方形。',
        },
      ],
      steps: [
        {
          label: '推理 01',
          title: '把四边形拆成三角形',
          paragraphs: [
            '平行四边形的一条对角线分出两个全等三角形，两组平行线提供内错角，对角线为公共边，故对边等长、对角相等。',
          ],
          takeaway: '==先用已有平行条件得到等角。==',
        },
        {
          label: '反例 02',
          title: '一组性质能否唯一确定图形？',
          paragraphs: [
            '等腰梯形也可以有等长对角线，风筝形可以有垂直对角线却只有一条被平分。检验命题时，应保留所有前提再改变形状。',
          ],
          takeaway: '==对角线等长本身不足以判矩形。==',
        },
        {
          label: '三角形 03',
          title: '先检查边长可行性',
          paragraphs: [
            '给两边 $a,b$，第三边 $c$ 满足 $|a-b|<c<a+b$。两端取等号时三个顶点共线。若两边相等，它们的对角也相等，反之亦然。',
          ],
          takeaway: '==边长范围两端都不能取等号。==',
        },
      ],
    },
    memory: ['对角线互相平分是平行四边形的充要条件。', '正方形同时是矩形和菱形。'],
    pitfalls: ['把一条对角线被平分理解为互相平分。', '把菱形的对角线当作必然等长。'],
  },
  {
    code: '215004',
    title: '三角形全等',
    summary: '核对对应顺序和夹角位置，判断条件能否唯一确定三角形的形状与大小。',
    conceptFlow: {
      eyebrow: '三角形全等',
      title: '已知两边和一个角，为什么有时能画出两个三角形？',
      lead: '固定 AB 和射线 AC。若还知道 BC 的长度，C 必须在以 B 为圆心、BC 为半径的圆上。',
      visualPrompt: '比较两个候选点到 B 和到 A 的距离。',
      observations: [
        {
          title: '两个交点',
          text: '射线与圆有两个不同交点时，两个三角形的 AB、BC 和 A 角相同，AC 的长度却不同。',
        },
        {
          title: '夹角条件',
          text: '若给定 AB、AC 和 A 角，C 到 A 的距离已知，射线上的位置就确定了。',
        },
      ],
      steps: [
        {
          label: '判定 01',
          title: '哪些信息固定形状和大小？',
          paragraphs: [
            '三边对应相等用 SSS，两边和夹角对应相等用 SAS。两角和一条对应边相等用 ASA 或 AAS，因为第三角也随之确定。',
          ],
          takeaway: '==AAA 只固定形状，缺少长度条件。==',
        },
        {
          label: '直角 02',
          title: '为什么斜边和一条直角边足够？',
          paragraphs: [
            '两三角形都为直角三角形，若斜边为 $c$、一条直角边为 $a$，另一条必为 $\\sqrt{c^2-a^2}$，于是满足 SSS。这就是 RHS 判定。',
          ],
          takeaway: '==先确认两个直角，再使用 RHS。==',
        },
      ],
    },
    memory: ['SAS 的角须夹在两条已知边之间。', '证明全等后按顶点顺序读取对应边。'],
    pitfalls: ['把任意两边一角都当成 SAS。', '只由角相等推出全等。'],
  },
  {
    code: '215005',
    title: '角、全等与相似推理',
    summary: '先由平行线和公共角建立对应，再决定用全等还是相似传递条件。',
    conceptFlow: {
      eyebrow: '角、全等与相似推理',
      title: '平行于底边的截线保留了什么？',
      lead: 'D、E 分别在 AB、AC 内部，$DE\\parallel BC$。小三角形 ADE 与大三角形 ABC 共用顶角 A。',
      visualPrompt: '从 A 出发，分清小三角形的边与大三角形的整条边。',
      observations: [
        {
          title: '对应角',
          text: '由平行得 $\\angle ADE=\\angle ABC$，所以 $\\triangle ADE\\sim\\triangle ABC$。',
        },
        {
          title: '对应边',
          text: '按顶点顺序写出 $AD/AB=AE/AC=DE/BC$。三组比相等，并不要求它们都等于 1。',
        },
      ],
      steps: [
        {
          label: '选法 01',
          title: '缺少角标记时怎样判相似？',
          paragraphs: [
            '两角对应相等可用 AA。已知两组对应边成比例，还要夹角相等才能用相似的 SAS 判定。若三组对应边成比例，直接用 SSS。',
          ],
          takeaway: '==两组边比相同还需检查夹角。==',
        },
        {
          label: '比例 02',
          title: '整边与余段分开处理',
          paragraphs: [
            '若 $AD:DB=2:3$，则 $AD:AB=2:5$，所以 $DE:BC=2:5$。同样 $AE:AC=2:5$，可推得 $AE:EC=2:3$。',
          ],
          takeaway: '==对应边的顺序决定比例式，不能把余段换成整边。==',
        },
      ],
    },
    memory: ['AA 可证相似，另有一组对应边相等才可由相似推出全等。'],
    pitfalls: ['只核对两组边比。', '把相似关系中结论的等角用作判定依据。'],
  },
  {
    code: '215006',
    title: '几何变换与平移向量',
    summary: '用坐标追踪每一步，分清连续平移和不同类型变换的先后顺序。',
    conceptFlow: {
      eyebrow: '几何变换与平移向量',
      title: '相同两步，终点一定相同吗？',
      lead: '从 $P(1,0)$ 出发，向右平移 2 个单位，并绕原点逆时针旋转 $90^\\circ$。',
      visualPrompt: '连线只表示变换前后的位置，虚线标出旋转前后的对应点。',
      observations: [
        {
          title: '先平移',
          text: '$(1,0)\\to(3,0)\\to(0,3)$。新增的水平位移也随点一起旋转。',
        },
        {
          title: '先旋转',
          text: '$(1,0)\\to(0,1)\\to(2,1)$。最后一次平移仍沿水平方向。',
        },
      ],
      steps: [
        {
          label: '识别 01',
          title: '用对应点确定变换',
          paragraphs: [
            '平移时每组对应点的位移相同。反射轴垂直平分每一对不重合对应点的连线。旋转中心到对应点等距，可由两条不平行的垂直平分线相交确定。',
          ],
          takeaway: '==确定候选中心后，还要检查旋转角和方向。==',
        },
        {
          label: '缩放 02',
          title: '相对中心计算坐标',
          paragraphs: [
            "以 C 为中心、倍率 $k$ 缩放时，$\\overrightarrow{CP'}=k\\overrightarrow{CP}$。负倍率使像点位于中心另一侧。非零倍率的逆变换倍率是 $1/k$。",
          ],
          takeaway: '==中心不在原点时先减去中心坐标。==',
        },
        {
          label: '逆推 03',
          title: '多步变换如何还原？',
          paragraphs: [
            '若先平移再旋转，回推要先反向旋转，再加原位移的相反向量。两次平移则可直接相加，交换顺序也不影响结果。',
          ],
          takeaway: '==逆变换要从最后一步开始。==',
        },
      ],
    },
    memory: ['绕原点逆时针旋转 $90^\\circ$ 得 $(-y,x)$。', '关于直线 $y=x$ 反射时两坐标交换。'],
    pitfalls: ['改变操作顺序却沿用原终点。', '把缩放中心默认在原点。'],
  },
  {
    code: '215007',
    title: '勾股定理',
    summary: '从直角建立平方关系，用逆定理检验直角，再把平面关系推广到空间距离。',
    conceptFlow: {
      eyebrow: '勾股定理',
      title: '不求边长，能直接判断角吗？',
      lead: '设三角形最长边为 $c$，另外两边为 $a,b$。若 $a^2+b^2=c^2$，则 $c$ 所对的角为直角。',
      visualPrompt: '先定位直角对面的边，区分已知直角和待证直角。',
      observations: [
        {
          title: '正向',
          text: '直角边为 5 和 12 时，斜边平方为 $25+144=169$。',
        },
        {
          title: '逆向',
          text: '已知三边为 5、12、13，构造直角边为 5 和 12 的直角三角形。第三边恰为 13，由 SSS 知原三角形也有直角。',
        },
      ],
      steps: [
        {
          label: '消元 01',
          title: '两次勾股共用同一条高',
          paragraphs: [
            '若高 $h$ 将底边分为 $p,q$，两腰为 $a,b$，则 $a^2=h^2+p^2$、$b^2=h^2+q^2$。相减后 $a^2-b^2=(p-q)(p+q)$，无需先求高。',
          ],
          takeaway: '==只比较长度时可保留平方。==',
        },
        {
          label: '空间 02',
          title: '选出包含所求线段的直角三角形',
          paragraphs: [
            '长方体的三边为 $a,b,c$。底面对角线平方为 $a^2+b^2$，竖棱垂直于底面，因此空间对角线长 $\\sqrt{a^2+b^2+c^2}$。',
          ],
          takeaway: '==空间中两条线画成交叉状，不能据此判定垂直。==',
        },
      ],
    },
    memory: ['斜边最长，且与直角相对。', '正向求长度，逆向判直角。'],
    pitfalls: ['将短边当成斜边。', '未确定直角就列平方和。'],
  },
  {
    code: '215008',
    title: '圆的术语',
    summary: '分清弦、弧和由它们围成的区域，用圆心到弦的垂线建立直角三角形。',
    conceptFlow: {
      eyebrow: '圆的术语',
      title: '为什么半弦比整条弦更适合计算？',
      lead: 'A、B 在圆上，连接 AB 得弦。若 $OM\\perp AB$ 且 O 为圆心，M 就是弦的中点。',
      visualPrompt: '阴影边界只有一条弦和一条弧，属于弓形。',
      observations: [
        {
          title: '依据',
          text: '当弦不过圆心时，直角三角形 OMA 与 OMB 斜边均为半径，且共用 OM，由 RHS 得 $AM=MB$。',
        },
        {
          title: '计算',
          text: '若半径为 5，圆心到弦的距离为 3，半弦长 $\\sqrt{25-9}=4$，弦长为 8。',
        },
      ],
      steps: [
        {
          label: '辨认 01',
          title: '哪一种线段一定经过圆心？',
          paragraphs: [
            '直径是经过圆心的弦，长为 $2r$。一般弦不超过直径。切线只接触圆一次，割线穿过圆上两个不同点。',
          ],
          takeaway: '==两端都在圆上只能保证是弦。==',
        },
        {
          label: '区域 02',
          title: '同一对端点可以确定两条弧',
          paragraphs: [
            '非直径的弦把圆周分成优弧与劣弧。两条半径和所选弧围成扇形，弦和所选弧围成弓形。若 AB 为直径，两条弧都是半圆弧。',
          ],
          takeaway: '==边界含直线段时，周长要把直线段也计入。==',
        },
      ],
    },
    memory: ['圆心距为 $d$ 的弦长为 $2\\sqrt{r^2-d^2}$。'],
    pitfalls: ['把半弦当整弦。', '把圆心到弦的距离当作半径。'],
  },
  {
    code: '215009',
    title: '圆定理',
    summary: '先找角所对的弧，再判断顶点在圆上、圆心还是切点。',
    conceptFlow: {
      eyebrow: '圆定理',
      title: '同一条弦所对的圆周角一定相等吗？',
      lead: '弦 AB 的两侧各有一段弧。圆周角所对的弧是端点为 A、B 且不含角顶点的那一段。',
      visualPrompt: '从 C 和 E 分别观察 AB，追踪不含观察点的弧。',
      observations: [
        {
          title: '同侧',
          text: '若 C、D 在弦的同侧，两角所对的弧相同，所以 $\\angle ACB=\\angle ADB$。',
        },
        {
          title: '异侧',
          text: '若 E 在弦另一侧，两角所对的弧合为一周，故 $\\angle ACB+\\angle AEB=180^\\circ$。',
        },
      ],
      steps: [
        {
          label: '圆周角 01',
          title: '先选对应的圆心角',
          paragraphs: [
            '同弧的圆心角为圆周角的两倍。若所对的是优弧，圆心角要取大于 $180^\\circ$ 的角。直径所对弧为半圆，所以圆周角为直角。',
          ],
          takeaway: '==内接四边形对角互补，邻角一般没有这个关系。==',
        },
        {
          label: '切线 02',
          title: '在切点连接半径',
          paragraphs: [
            '半径垂直于该点切线。由圆外点 P 引切线 PA、PB，连接 OP，得到两个共斜边、半径相等的直角三角形，故 $PA=PB$ 且 OP 平分两切线夹角。',
          ],
          takeaway: '==切线与弦的夹角等于另一弓形内该弦所对的圆周角。==',
        },
      ],
    },
    memory: ['同弧圆周角相等，圆心角为其两倍。', '切点连半径得到直角。'],
    pitfalls: ['忽略角顶点在弦的哪一侧。', '把优弧对应的圆心角误取为较小角。'],
  },
  {
    code: '215010',
    title: '坐标几何问题',
    summary: '把等距、垂直和分点条件写成坐标关系，按可能的位置完整分类。',
    conceptFlow: {
      eyebrow: '坐标几何问题',
      title: '到两个定点等距的点在哪里？',
      lead: '给定 $A(-2,0)$ 与 $B(2,2)$，点 $P(x,y)$ 满足 $PA=PB$。两段距离非负，可以直接比较平方。',
      visualPrompt: '虚线是垂直平分线，橙点为 AB 的中点。',
      observations: [
        {
          title: '化简',
          text: '$(x+2)^2+y^2=(x-2)^2+(y-2)^2$，两边二次项抵消，得 $2x+y=1$。',
        },
        {
          title: '核验',
          text: '直线经过中点 $(0,1)$，斜率为 $-2$，与 AB 的斜率 $1/2$ 乘积为 $-1$。',
        },
      ],
      steps: [
        {
          label: '表达 01',
          title: '按条件选坐标工具',
          paragraphs: [
            '两点坐标差为 $(\\Delta x,\\Delta y)$，距离平方为 $(\\Delta x)^2+(\\Delta y)^2$，中点坐标分别取平均。若 $\\Delta x=0$，直线竖直，不写斜率分式。',
          ],
          takeaway: '==两条斜率都存在的直线垂直时，斜率乘积为 $-1$。==',
        },
        {
          label: '分类 02',
          title: '未指定直角顶点时检查三个位置',
          paragraphs: [
            '若直角在 A，可写 $AB^2+AC^2=BC^2$。直角在 B 或 C 时同样更换斜边。每个方程求根后，还要排除顶点重合。',
          ],
          takeaway: '==由直角三角形推出垂直时，先弄清哪两边相交。==',
        },
      ],
    },
    memory: ['等距点的轨迹是两定点连线的垂直平分线。'],
    pitfalls: ['遗漏竖直线。', '只检查一个可能的直角顶点。'],
  },
  {
    code: '215011',
    title: '三维图形术语',
    summary: '用底面的边数推算顶点、棱和面的数量，截角时分别记录新增与保留部分。',
    conceptFlow: {
      eyebrow: '三维图形术语',
      title: '三棱柱为什么有九条棱？',
      lead: '三棱柱有两个全等、平行的三角形底面，三个侧面连接对应的底边。',
      visualPrompt: '虚线表示被遮挡的棱，计数时也要包括。',
      observations: [
        {
          title: '底面',
          text: '两个底面各提供 3 个顶点、3 条棱，共有 6 个顶点。',
        },
        {
          title: '连接',
          text: '再连三组对应顶点，增加 3 条棱，总计 9 条棱和 5 个面。',
        },
      ],
      steps: [
        {
          label: '推广 01',
          title: '比较棱柱和棱锥',
          paragraphs: [
            '以 $n$ 边形为底，棱柱有 $2n$ 个顶点、$3n$ 条棱和 $n+2$ 个面。棱锥只有一个底面，另加一个顶点，所以分别是 $n+1,2n,n+1$。',
          ],
          takeaway: '==棱是相邻两个面的公共边。==',
        },
        {
          label: '截面 02',
          title: '把截角看作局部替换',
          paragraphs: [
            '在立方体顶点附近切一刀，若切到相邻三条棱的内部，旧顶点消失，出现三个新顶点和一个三角形截面。旧棱只被缩短，新截面贡献三条棱。',
          ],
          takeaway: '==凸多面体可用 $V-E+F=2$ 复核。==',
        },
      ],
    },
    memory: ['数面要包括底面，数棱要避免重复。'],
    pitfalls: ['把面上的对角线当作棱。', '只统计可见的部分。'],
  },
  {
    code: '215012',
    title: '平面图与立面图',
    summary: '俯视图确定占地，正视图和侧视图给出各方向的最大高度。',
    conceptFlow: {
      eyebrow: '平面图与立面图',
      title: '三张视图能唯一确定体积吗？',
      lead: '把每格从地面连续堆起的方块数记为高度。正视图压去深度，侧视图压去宽度。',
      visualPrompt: '比较两张高度表。右下角的变化会影响哪一个最大值？',
      observations: [
        {
          title: '读取',
          text: '正面每列取最大值，侧面每行取最大值。一个高柱可以同时满足两个方向的要求。',
        },
        {
          title: '改变',
          text: '若某格升高后仍不超过所在行、列已有的最大值，且占地不变，三个视图就可以保持不变。',
        },
      ],
      steps: [
        {
          label: '上界 01',
          title: '求最多方块数',
          paragraphs: [
            '设第 $i$ 行侧视高度为 $r_i$，第 $j$ 列正视高度为 $c_j$。占用格至多堆 $\\min(r_i,c_j)$ 层。把各格都填到上限，再逐行逐列核对投影。',
          ],
          takeaway: '==俯视图空格必须保持为零。==',
        },
        {
          label: '下界 02',
          title: '求最少方块数',
          paragraphs: [
            '先给每个占用格放一块。考虑最高柱可放在哪里，使它同时满足一行和一列。若某方向的最高要求尚未达到，再补足必要高度。',
          ],
          takeaway: '==最小值需要证明不能更少，并给出达到下界的摆法。==',
        },
      ],
    },
    memory: ['看轮廓取最大值，算体积加各格高度。'],
    pitfalls: ['把各方向高度直接相加。', '只给出一种摆法就宣称最少。'],
  },
  {
    code: '215013',
    title: '地图、比例图与方位角',
    summary: '先统一实际距离与图上距离的单位，再从出发点的正北方向顺时针量角。',
    conceptFlow: {
      eyebrow: '地图、比例图与方位角',
      title: '两段方位角相减就是三角形内角吗？',
      lead: '从 A 到 B 的方位角为 $060^\\circ$，从 B 到 C 为 $150^\\circ$。所求 $\\angle ABC$ 的两条射线都从 B 发出。',
      visualPrompt: '先把起点移到 B，比较从同一条北向线量出的角。',
      observations: [
        {
          title: '反向',
          text: '从 B 看 A，方位角为 $060^\\circ+180^\\circ=240^\\circ$。',
        },
        {
          title: '内角',
          text: 'BA 和 BC 的方向差为 $240^\\circ-150^\\circ=90^\\circ$。',
        },
      ],
      steps: [
        {
          label: '方向 01',
          title: '跨越正北时取较小夹角',
          paragraphs: [
            '若两个方位角为 $350^\\circ$ 和 $020^\\circ$，直接相减的绝对值为 $330^\\circ$。三角形内角应取 $360^\\circ-330^\\circ=30^\\circ$。',
          ],
          takeaway: '==反向方位角相差半周，超过一周时减去 $360^\\circ$。==',
        },
        {
          label: '比例 02',
          title: '先换成相同单位',
          paragraphs: [
            '比例尺 $1:25000$ 表示图上 1 厘米对应实际 250 米。图上 4 厘米对应 1 千米。若比较区域面积，两条独立的长度都要换算。',
          ],
          takeaway: '==面积比例为长度比例的平方。==',
        },
      ],
    },
    memory: ['方位角从出发点的正北顺时针量取。'],
    pitfalls: ['直接相减起点不同的方位角。', '把图上厘米与实际千米直接相除。'],
  },
  {
    code: '215014',
    title: '基础图形面积与体积',
    summary: '从垂直高度出发，利用等底、等高和恒定截面把面积或体积化成比例。',
    conceptFlow: {
      eyebrow: '基础图形面积与体积',
      title: '顶点沿平行线移动，面积怎样变化？',
      lead: '底边 AB 长为 8，C 与 D 在距 AB 为 3 的同一条平行线上。顶点可以移动到使垂足落在底边外的位置。',
      visualPrompt: '虚线为高。D 的垂足落在 AB 的延长线上。',
      observations: [
        {
          title: '不变量',
          text: '两个三角形面积都为 $\\tfrac12\\times8\\times3=12$，垂直高度没有改变。',
        },
        {
          title: '比例',
          text: '若 E 在 AB 上，$AE:EB=3:5$，则三角形 ACE 和 ECB 共高，面积比也为 $3:5$。',
        },
      ],
      steps: [
        {
          label: '拆分 01',
          title: '梯形为什么用两底之和？',
          paragraphs: [
            '连接一条对角线，得到两个三角形，底边分别长 $a,b$，高都为 $h$。相加得 $S=(a+b)h/2$。若 $a=b$，就得到平行四边形面积 $ah$。',
          ],
          takeaway: '==斜边长度一般不能代替高。==',
        },
        {
          label: '体积 02',
          title: '检查沿高度方向截面是否恒定',
          paragraphs: [
            '直棱柱体积为底面积乘高，长方体是底面积为长乘宽的特例。棱锥向顶点逐渐收窄，体积为同底等高棱柱的 $1/3$。',
          ],
          takeaway: '==空心棱柱先求材料的截面积，再乘长度。==',
        },
      ],
    },
    memory: ['同高三角形的面积比等于底边比。', '体积使用立方单位。'],
    pitfalls: ['把斜高当垂直高。', '截面变化时直接用底面积乘高。'],
  },
  {
    code: '215015',
    title: '圆、圆柱与复合立体',
    summary: '圆柱体积看截面，外露面积看边界。组合后分别检查接合面、端面和内壁。',
    conceptFlow: {
      eyebrow: '圆、圆柱与复合立体',
      title: '两个圆柱叠在一起，哪些面消失？',
      lead: '小圆柱半径 $r$，大圆柱半径 $R>r$。小圆柱底面完全贴合大圆柱的顶面。',
      visualPrompt: '虚线是被盖住的接合面边缘，体积没有重叠。',
      observations: [
        {
          title: '接合',
          text: '小圆柱底面与大圆柱顶面被盖住的部分都不外露，合计从原表面积中减去 $2\\pi r^2$。',
        },
        {
          title: '保留',
          text: '大圆柱顶面剩下一个面积为 $\\pi(R^2-r^2)$ 的圆环。两段侧面都保留。',
        },
      ],
      steps: [
        {
          label: '展开 01',
          title: '圆柱侧面展开成矩形',
          paragraphs: [
            '半径 $r$、高 $h$ 的直圆柱侧面展开后长为周长 $2\\pi r$，宽为 $h$。封闭时还要加两个圆面，得到 $2\\pi rh+2\\pi r^2$。',
          ],
          takeaway: '==开口容器按实际存在的底面计数。==',
        },
        {
          label: '挖空 02',
          title: '体积相减，侧面要加',
          paragraphs: [
            '沿轴线贯穿钻孔后材料体积为 $\\pi(R^2-r^2)h$。若内外壁均外露，两者面积之和为 $2\\pi(R+r)h$，两个端面还要加 $2\\pi(R^2-r^2)$。',
          ],
          takeaway: '==挖去材料可能增加外露面积。==',
        },
      ],
    },
    memory: ['圆周长 $2\\pi r$，圆面积 $\\pi r^2$。', '贴合两面均需扣除。'],
    pitfalls: ['把圆环面积写成半径差的平方乘圆周率。', '漏算孔的内壁。'],
  },
  {
    code: '215016',
    title: '弧长与扇形',
    summary: '弧长与扇形面积占整圆的同一比例。先看所求边界，再决定是否加半径或减三角形。',
    conceptFlow: {
      eyebrow: '弧长与扇形',
      title: '已知弧长和半径，能跳过圆心角吗？',
      lead: '设圆半径 $r$、弧长 $s$，扇形面积为 $S$。弧与扇形占整圆的比例都等于圆心角占一周的比例。',
      visualPrompt: '连接两端点，比较扇形与阴影小弓形的边界。',
      observations: [
        {
          title: '消去角度',
          text: '$S/(\\pi r^2)=s/(2\\pi r)$，约分得 $S=rs/2$。',
        },
        {
          title: '周长',
          text: '普通扇形由一段弧和两条半径围成，周长为 $s+2r$。',
        },
      ],
      steps: [
        {
          label: '角度 01',
          title: '度数和弧度分别处理',
          paragraphs: [
            '圆心角为 $\\theta^\\circ$ 时，弧长为 $2\\pi r\\theta/360$，面积为 $\\pi r^2\\theta/360$。若角的弧度数为 $t$，则 $s=rt$，$S=r^2t/2$。',
          ],
          takeaway: '==直接用 $s=rt$ 时，角必须用弧度表示。==',
        },
        {
          label: '弓形 02',
          title: '先算劣弧对应的小扇形',
          paragraphs: [
            '当圆心角为 $90^\\circ$ 时，扇形面积为 $\\pi r^2/4$，两条半径围成的直角三角形面积为 $r^2/2$。两者相减得到小弓形，大弓形用整圆减去小弓形。',
          ],
          takeaway: '==弓形周长为弧长加弦长。==',
        },
      ],
    },
    memory: ['扇形面积 $S=rs/2$。', '扇形和弓形共用弧，直线边界不同。'],
    pitfalls: ['把弧长当成扇形周长。', '求优弧时仍使用较小圆心角。'],
  },
  {
    code: '215017',
    title: '全等、相似与比例关系',
    summary: '统一对应顺序和倍率方向，再根据长度、面积或体积选取倍率的次数。',
    conceptFlow: {
      eyebrow: '全等、相似与比例关系',
      title: '面积增加到四倍，周长也增加到四倍吗？',
      lead: '两个相似三角形对应边长为 3、4、5 和 6、8、10。由小到大的长度倍率为 2。',
      visualPrompt: '观察两组直角边。面积比有两个独立的长度因子。',
      observations: [
        {
          title: '周长',
          text: '所有边都乘 2，周长从 12 变成 24。',
        },
        {
          title: '面积',
          text: '底和高各乘 2，面积从 6 变成 24，倍率为 $2^2=4$。',
        },
      ],
      steps: [
        {
          label: '前提 01',
          title: '什么情况下可以统一使用倍率？',
          paragraphs: [
            '相似图形对应角相等，对应长度全部按同一正倍率 $k$ 变化。若 $k=1$ 就是全等。仅知道两个长方形面积相同，不能断言其相似或全等。',
          ],
          takeaway: '==先证明相似，再对所有对应长度使用同一倍率。==',
        },
        {
          label: '反推 02',
          title: '已知体积比时先开立方',
          paragraphs: [
            '相似立体长、宽、高均乘 $k$，体积乘 $k^3$，表面积乘 $k^2$。体积比为 $8:27$ 时，长度比为 $2:3$，表面积比为 $4:9$。',
          ],
          takeaway: '==体积差对应两份立方数之差，不能把长度差直接立方。==',
        },
      ],
    },
    memory: ['相似图形对应高度和周长也按长度倍率变化。'],
    pitfalls: ['混用放大与缩小的倍率。', '由面积相同反推全等。'],
  },
  {
    code: '215018',
    title: '直角三角形三角比',
    summary: '先定参考角和斜边，再选能直接联系已知量与未知量的三角比。',
    conceptFlow: {
      eyebrow: '直角三角形三角比',
      title: '换一个锐角，哪两条边会交换角色？',
      lead: '直角三角形 ABC 中，B 为直角，$AB=4$、$BC=3$、$AC=5$。斜边 AC 始终与直角相对。',
      visualPrompt: '对照两个锐角，找出每个角不接触的那条边。',
      observations: [
        {
          title: '以 A 为准',
          text: '$\\sin A=3/5$，$\\cos A=4/5$，$\\tan A=3/4$。',
        },
        {
          title: '以 C 为准',
          text: '$\\sin C=4/5$，$\\cos C=3/5$，$\\tan C=4/3$。',
        },
      ],
      steps: [
        {
          label: '选比 01',
          title: '只涉及高度和水平距离时用正切',
          paragraphs: [
            '若仰角为 $\\theta$，视线相对水平线升高 $h$，水平距离为 $d$，则 $h=d\\tan\\theta$。若已知视线长度 $L$，则 $h=L\\sin\\theta$，$d=L\\cos\\theta$。',
          ],
          takeaway: '==观察点离地有高度时，先求高度差。==',
        },
        {
          label: '精确值 02',
          title: '从特殊三角形恢复比例',
          paragraphs: [
            '边长为 2 的等边三角形作高后，半底长 1，高为 $\\sqrt3$，可读出 $\\sin30^\\circ=1/2$、$\\tan60^\\circ=\\sqrt3$。等腰直角三角形两直角边相等，故 $\\tan45^\\circ=1$。',
          ],
          takeaway: '==互余锐角的正弦与余弦互换，正切互为倒数。==',
        },
      ],
    },
    memory: ['正弦是对边比斜边，余弦是邻直角边比斜边。'],
    pitfalls: ['混淆参考角。', '将倾斜的视线长度当水平距离。'],
  },
  {
    code: '215019',
    title: '向量与几何论证',
    summary: '选共同起点，把线段比例写成向量系数，再用平行、共线或交点条件确定未知数。',
    conceptFlow: {
      eyebrow: '向量与几何论证',
      title: '三角形两边的中点连线为何平行于第三边？',
      lead: '取 A 为起点，记 $\\overrightarrow{AB}=\\mathbf b$，$\\overrightarrow{AC}=\\mathbf c$。M、N 分别是 AB、AC 的中点。',
      visualPrompt: '从 M 经 A 到 N，第一段与 AM 的方向相反。',
      observations: [
        {
          title: '作差',
          text: '$\\overrightarrow{MN}=\\overrightarrow{AN}-\\overrightarrow{AM}=(\\mathbf c-\\mathbf b)/2$。',
        },
        {
          title: '比较',
          text: '$\\overrightarrow{BC}=\\mathbf c-\\mathbf b$，故 MN 与 BC 平行、同向，长度为其一半。',
        },
      ],
      steps: [
        {
          label: '分点 01',
          title: '先把分段比换成占整段的比例',
          paragraphs: [
            '若 $AP:PB=m:n$ 且 P 在线段 AB 内，则 $\\overrightarrow{AP}=m\\overrightarrow{AB}/(m+n)$。若 P 在延长线上，系数可以大于 1 或小于 0。',
          ],
          takeaway: '==正负号记录方向，系数的绝对值给出长度比。==',
        },
        {
          label: '交点 02',
          title: '同一点从两条路径表示',
          paragraphs: [
            '若 X 在直线 PQ 上，其位置向量可写成 $\\mathbf p+t(\\mathbf q-\\mathbf p)$。再从另一条直线表示 X，展开后比较两个不平行基向量的系数。',
          ],
          takeaway: '==只有 $0\\le t\\le1$ 才能断言 X 在线段 PQ 上。==',
        },
      ],
    },
    memory: ['同起点的位置向量相减，终点减起点。', '证明共线还要确认两向量所在直线有公共点。'],
    pitfalls: ['把分段比直接当成整段倍数。', '未确认基向量不平行就比较系数。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaGeometry: KnowledgeLesson = {
  code: '215000',
  partial: false,
  title: 'Geometry · 几何',
  subtitle: '平面几何、空间测量与向量论证',
  intro: '从几何条件识别对应关系，用角度、长度、坐标和向量验证结论。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-geometry',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaGeometryFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '几何的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '几何性质与度量。',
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
