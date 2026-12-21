// ESAT 数学1几何讲义：以结构、对应关系和真实题源覆盖十九个考纲知识点。
import type { KnowledgeLesson } from './types'
import { geometryInferenceMethods, circleVocabularyMethods, solidVocabularyMethods, plansElevationsMethods } from './geometryReadingMethods'
import { geometryNotationMethods, anglePropertiesMethods, shapePropertiesMethods, triangleCongruenceMethods } from './geometryFoundationMethods'
import { coordinateMethods, transformationMethods } from './coordinateTransformMethods'
import { similarityMethods, trigonometryMethods, vectorReasoningMethods } from './geometryReasoningMethods'
import { mapsBearingsMethods, basicMeasureMethods, circularSolidsMethods, sectorMethods } from './geometryMeasurementMethods'

export const esatGeometry: KnowledgeLesson = {
  code: '110500',
  title: 'Geometry · 几何',
  subtitle: '认清结构、找准对应，再把角度、长度、面积与体积连起来',
  intro:
    '几何题不靠量图猜答案。先将题设变成明确的平行、垂直、等长与共线关系，再选择角度追踪、全等相似、勾股、坐标或向量这条最短路径。每节用互动模型核对条件，再拆解真实题源；公式保持精确值，计算完成后回到题目所求。',
  memory: [
    '**角看顶点，边看对应。**同一幅图里相似、全等、平行各有使用条件。',
    '**长度、面积、体积分别是 k、k²、k³。**先识别给定比例属于哪一层。',
    '**勾股与三角比先找直角。**圆和立体常需要补一条垂线。',
    '**周长走边界，表面积数外露面。**圆柱底面、空心体与拼接面不要漏算或多算。',
    '**向量终点减起点。**变换顺序、角的方向和正负数必须跟着题设。',
  ],
  sections: [
    {
      code: '110501',
      title: '几何术语与记号',
      summary: '用点的位置、夹角和对称条件判断解的个数，构造反例检验推断。',
      memory: geometryNotationMethods.memory,
      paragraphs: [
        '点表示位置，线段有两个端点，直线向两侧无限延伸；射线有一个端点。三维图形的边界线称棱，平的表面位于平面内。不要把图上画出的线段长度当作实际长度。',
        '读角 ∠ABC 时，中间的 B 是顶点，两边是 BA、BC。AB ∥ CD 表示平行，AB ⟂ CD 表示垂直；等长刻痕、直角小方框、平行箭头才是能写进推理的条件。',
        '正多边形要求所有边相等且所有内角相等。反射对称需要沿一条直线折叠重合；旋转对称的阶数是在一周内重合的次数，包含最终回到原位。正 n 边形有 n 条对称轴，旋转对称阶数为 n。',
        '做题先圈出“中心、端点、夹角、共线、平行”等词。图画得像正方形不能证明它是正方形；not to scale 意味着图只帮助认关系，不提供可量取的角度或边长。',
      ],
      rules: [
        {
          title: '角的名称',
          text: '∠PRQ 的顶点是 R；夹在 PR 与 QR 两条边之间。',
        },
        {
          title: '条件与外观分开',
          text: '图上未给的等长、平行或垂直必须证明，不能从外观补充。',
        },
        {
          title: '对称并非全等判据',
          text: '一个图形对称与两个三角形全等是不同问题；先识别对象再引用性质。',
        },
      ],
      pitfalls: ['把 ∠ABC 的顶点当作 A。', '把四边相等直接当成正方形。', '靠测图替代题设条件。'],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '先把语言变成图上的关系：角看中间字母，平行和垂直看明确标记。',
        pastPaperSummary:
          '在复合图形中准确读角和共线；按端点与方向读向量记号。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '在复合图形中准确读角和共线',
            description:
              '多边形延长线、正五边形与等边三角形叠加、切线与弦，都要求从字母顺序确定所求角。',
            reference: '2016、2018 年度真题',
            sourceCodes: [
              'ENGAA_2016_S1-Q027',
              'ESAT_LEGACY_2018_ENGAA_Q15',
              'ESAT_LEGACY_2018_ENGAA_Q21',
            ],
          },
          {
            form: '按端点与方向读向量记号',
            description: '分点题先区分 XP 和 PX，再沿指定方向走，不能只看向量长度。',
            reference: '2023 年度真题',
            sourceCodes: ['NSAA_2023_S1-Q017'],
          },
        ],
        pastPaperNote: '当前年度题以综合应用承载术语，本节题库例题单独检验“夹角”的读法。',
        examples: [
          {
            title: '先把语言变成图上的关系：角看中间字母，平行和垂直看明确标记',
            source: {
              subject: 'mathematics1',
              kind: 'bank',
              questionCode: 'ESAT-TMUA-A20-M1-20260828-010-R4',
              why: '先找两条边的公共端点，再写夹角。',
            },
            question: '',
            answer: 'C · $\\angle PRQ=\\angle VUW$',
            steps: [
              '第一组三角形已知 PR 与 QR，公共端点 R 就是夹角顶点。',
              '第二组已知 UV 与 UW，夹角顶点为 U。',
              '所以 SAS 需要 ∠PRQ = ∠VUW，选 C；其他角没有夹在已知两边之间。',
            ],
            takeaway: '==先找两条边的公共端点，再写夹角==。',
          },
        ],
        checklist: [
          '角的名称：能解释使用条件。',
          '条件与外观分开：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110502',
      title: '角度性质',
      summary: '用外角反推正多边形边数，结合整数条件与角度范围筛选解。',
      memory: anglePropertiesMethods.memory,
      paragraphs: [
        '一点周角为 360°，直线上相邻角之和为 180°，垂直相交形成 90°，对顶角相等。平行线被截时，同位角、内错角相等，同旁内角互补；这些关系必须先有平行条件。',
        '三角形内角和 180°，外角等于两个不相邻内角之和；四边形内角和 360°。把 n 边形从一个顶点分成 n−2 个三角形，可得内角和 (n−2)×180°。',
        '沿凸多边形边界走一圈，累计转向 360°。正 n 边形每个外角是 360°/n，每个内角是 180°−360°/n。比较不同边数的正多边形时，外角表达式通常更短。',
        '钟面题要同时移动两根针：分针每分钟走 6°，时针每分钟走 0.5°。先算相对 12 点方向，再取角差；问较小角时还要与 360°−角差比较。',
      ],
      rules: [
        {
          title: '内外角联动',
          text: '$I+E=180^\\circ,\\quad E=360^\\circ/n$。',
        },
        {
          title: '正多边形数量差',
          text: '“n+3 边”放进分母，不是在角度上直接加 3。',
        },
        {
          title: '角度图拆解',
          text: '从已知角出发，每写一个角值同时写上平行、等腰或角和的依据。',
        },
      ],
      pitfalls: ['未说明平行就套内错角。', '把外角和误当成 180°。', '钟面题把时针固定在整点。'],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '遇多边形先想外角，遇交线先找平行，再把角度关系写成等式。',
        pastPaperSummary:
          '正多边形与代数联立；熟悉图形叠加追角；角随时间连续变化。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '正多边形与代数联立',
            description:
              '由外角差、边数倍数或外接等腰结构列方程；包括 n 与 n+3、三倍边数再两倍边数。',
            reference: '2016、2017、2022 年度真题',
            sourceCodes: ['ENGAA_2016_S1-Q027', 'ENGAA_2017_S1-Q017', 'ESAT_LEGACY_2022_NSAA_Q018'],
          },
          {
            form: '熟悉图形叠加追角',
            description: '正五边形与等边三角形、方位角等腰结构、切线等腰三角形共同考查角度传递。',
            reference: '2018 年度真题',
            sourceCodes: [
              'ESAT_LEGACY_2018_ENGAA_Q15',
              'ESAT_LEGACY_2018_ENGAA_Q19',
              'ESAT_LEGACY_2018_ENGAA_Q21',
            ],
          },
          {
            form: '角随时间连续变化',
            description: '钟面用两根指针各自的转速求相对角，不能只计算分针。',
            reference: '2017 年度真题',
            sourceCodes: ['ENGAA_2017_S1-Q021'],
          },
        ],
        examples: [
          {
            title: '遇多边形先想外角，遇交线先找平行，再把角度关系写成等式',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ENGAA_2017_S1-Q017',
              why: '比较正多边形，先用外角 360°/n。',
            },
            question: '',
            answer: 'C · 15',
            steps: [
              '设两种正多边形外角分别为 360/n 与 360/(n+3)。',
              '由相差 4° 得 360/n−360/(n+3)=4，即 n(n+3)=270。',
              '解得 n=15 或 −18，边数只能取正整数，故选 C。',
            ],
            takeaway: '==比较正多边形，先用外角 360°/n==。',
          },
        ],
        checklist: [
          '内外角联动：能解释使用条件。',
          '正多边形数量差：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110503',
      title: '四边形与三角形性质',
      summary: '分清对角线性质，用半对角线、半底和三角不等式解决问题。',
      memory: shapePropertiesMethods.memory,
      paragraphs: [
        '平行四边形的对边平行且等长，对角相等，对角线互相平分。矩形再增加四个直角，因此对角线等长；菱形再增加四边等长，因此对角线互相垂直并平分顶角；正方形同时满足两组性质。',
        '梯形有一组对边平行，面积中的高是这两条平行线的垂直距离。风筝形有两组相邻等边，一条对角线是对称轴并垂直平分另一条；不能把“互相平分”套给一般风筝形。',
        '等腰三角形的等边对应等底角，顶角向底边的高同时平分底边和顶角。等边三角形三个角均为 60°。直角三角形的斜边对着直角且最长。',
        '证明四边形性质时常画对角线，将问题变成两组三角形。求菱形边长时，半条对角线是直角边；求等腰三角形斜边时，应先把底边减半。',
      ],
      rules: [
        {
          title: '包含关系',
          text: '正方形 → 矩形、菱形 → 平行四边形；反向通常不成立。',
        },
        {
          title: '菱形对角线',
          text: '$s^2=(d_1/2)^2+(d_2/2)^2$，面积为 $d_1d_2/2$。',
        },
        {
          title: '等腰三角形',
          text: '底边 b、高 h、腰 s 满足 $s^2=h^2+(b/2)^2$。',
        },
      ],
      pitfalls: [
        '矩形对角线相等不代表互相垂直。',
        '将菱形的整条对角线作为直角边。',
        '将梯形斜边当作高。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '性质要能推出，分类要有包含关系：正方形同时是矩形和菱形。',
        pastPaperSummary:
          '对角线与高作为隐藏直角边；特殊图形组合。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '对角线与高作为隐藏直角边',
            description: '菱形对角线、圆内矩形对角线、等腰三角形高都需要先解释结构再计算。',
            reference: '2016、2018 年度真题',
            sourceCodes: [
              'NSAA_2016_S1-Q017',
              'ESAT_LEGACY_2018_ENGAA_Q07',
              'ESAT_LEGACY_2018_ENGAA_Q23',
            ],
          },
          {
            form: '特殊图形组合',
            description:
              '正五边形与等边三角形共边，或平行四边形放入坐标系，利用等边/平行关系减少未知量。',
            reference: '2017、2018 年度真题',
            sourceCodes: ['ESAT_LEGACY_2018_ENGAA_Q15', 'NSAA_2017_S1-Q008'],
          },
        ],
        examples: [
          {
            title: '性质要能推出，分类要有包含关系：正方形同时是矩形和菱形',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2016_S1-Q017',
              why: '先用图形性质造直角三角形，再求尺度。',
            },
            question: '',
            answer: 'C · $2\\sqrt2$',
            steps: [
              '菱形两对角线互相垂直平分，所以原边长平方为 (5/2)²+(3/2)²=34/4。',
              '原边长为 √34/2，新边长为 √68。',
              '长度放大倍数为 √68÷(√34/2)=2√2，选 C。',
            ],
            takeaway: '==先用图形性质造直角三角形，再求尺度==。',
          },
        ],
        checklist: [
          '包含关系：能解释使用条件。',
          '菱形对角线：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110504',
      title: '三角形全等',
      summary: '对应要正确，判据要够用；重点辨清 SAS、RHS 与一般 SSA。',
      memory: triangleCongruenceMethods.memory,
      paragraphs: [
        '全等三角形可以通过平移、旋转、反射完全重合，对应边和对应角分别相等。写 △ABC ≅ △DEF 时，必须对应 A↔D、B↔E、C↔F。',
        'SSS 是三边对应相等；SAS 是两边及它们的夹角对应相等；ASA 是两角及夹边对应相等。已知两角和另一边也可先用角和补第三角，再转成 ASA。',
        'RHS 只适用于已知直角的三角形：斜边与一条直角边对应相等。AAA 只能保证相似，通常不能保证全等；一般 SSA 的角不是夹角，可能形成两个三角形。',
        '使用全等解距离题时，全等先保证对应长度和角相同，随后仍需找到所求线段的位置。并排的两条等长斜边不一定能直接相加。',
      ],
      rules: [
        {
          title: 'SAS 的 A 是夹角',
          text: '两条已知边共用的顶点决定所需角，不能任意补一个角。',
        },
        {
          title: 'RHS 前提',
          text: '先确认两图都有直角，再确认最长边是已知斜边。',
        },
        {
          title: '对应次序',
          text: '先按角或边的特征配对，再写全等式；换序会改变结论。',
        },
      ],
      pitfalls: ['把 AAA 当成全等。', 'SSA 未判断条件就套用。', '由全等直接把斜边相加当水平距离。'],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '全等不只说明大小相同，还必须给出正确的顶点对应顺序。',
        pastPaperSummary:
          '全等直角三角形求跨图距离。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '全等直角三角形求跨图距离',
            description: '利用共同的 3–4–5 结构和对应投影，把斜边信息转成水平距离。',
            reference: '2019 年度真题',
            sourceCodes: ['NSAA_2019_S1-Q011'],
          },
        ],
        examples: [
          {
            title: '全等不只说明大小相同，还必须给出正确的顶点对应顺序',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2019_S1-Q011',
              why: '全等先给对应关系，再按所求方向投影。',
            },
            question: '',
            answer: 'E · $6.4$',
            steps: [
              '两图都是 3–4–5 直角三角形，因此 PR=RT=5，整条 PT 长 10。',
              '沿 PT 作投影，P 到 Q 的水平投影为 3²/5=1.8，高为 3×4/5=2.4；另一侧对称，S 的高度相同。',
              'QS=10−1.8−1.8=6.4，选 E；直接算 4+4 会忽略倾斜。',
            ],
            takeaway: '==全等先给对应关系，再按所求方向投影==。',
          },
        ],
        checklist: [
          'SAS 的 A 是夹角：能解释使用条件。',
          'RHS 前提：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110505',
      title: '角、全等与相似推理',
      summary: '先判定全等或相似，再对应边角；分段比先换成整段占比。',
      memory: geometryInferenceMethods.memory,
      paragraphs: [
        '几何推理常用链条是“平行 → 相等角 → 三角形相似 → 对应边比例”。每个箭头都应能说出依据，不能看到两图形外观相像就直接写比例。',
        '相似三角形可用 AA、三边成比例、两边成比例且夹角相等来判定。全等是对应长度比为 1 的特殊相似；两边比例相同但夹角不相等，不足以保证相似。',
        '平行截线切出的顶端小三角形，与整个大三角形共享顶角且对应角相等。分母必须用大三角形的整条边，不是剩余一段；例如 PS/PQ 而不是 PS/SQ。',
        '证明两条线平行可以反过来寻找同位角或内错角相等。证明两段相等可以选全等；求长度比选相似。先确定结论，再选择最短证据链。',
      ],
      rules: [
        {
          title: '比例的对应',
          text: '$PS/PQ=ST/QR$，其中 PQ=PS+SQ。',
        },
        {
          title: '结论强弱',
          text: '同形但大小未定是相似；尺寸也对应相等才是全等。',
        },
        {
          title: '排除无效解',
          text: '长度、比例必须为正；代数出现负根时要回到图形约束。',
        },
      ],
      pitfalls: [
        '小段除以剩余段却配上小边除大边。',
        '“三角形有一个相同角”就认相似。',
        '只写相等结果，不说明角的来源。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '每一步只引用已有证据：先证对应角，再写对应边的比例。',
        pastPaperSummary:
          '平行截线与方程；特殊图形中的等边和等角论证。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '平行截线与方程',
            description: '由平行证明相似，含代数边长时建立比例并排除负根。',
            reference: '2022 年度真题',
            sourceCodes: ['ESAT_LEGACY_2022_NSAA_Q016'],
          },
          {
            form: '特殊图形中的等边和等角论证',
            description: '全等直角三角形、正多边形与等边三角形，均需要先建立对应关系再求目标。',
            reference: '2018、2019 年度真题',
            sourceCodes: ['NSAA_2019_S1-Q011', 'ESAT_LEGACY_2018_ENGAA_Q15'],
          },
        ],
        examples: [
          {
            title: '每一步只引用已有证据：先证对应角，再写对应边的比例',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT_LEGACY_2022_NSAA_Q016',
              why: '比例先对齐整边，最后确认问的是哪一条。',
            },
            question: '',
            answer: 'B · \\(2+\\sqrt{13}\\)',
            steps: [
              'ST∥QR，因此 △PST 与 △PQR 相似。大边 PQ=3+(x+2)=x+5。',
              '对应边给出 3/(x+5)=x/(2x+1)，整理为 x²−x−3=0。',
              '取正根 x=(1+√13)/2，题目问 QR=2x+1=2+√13，选 B。',
            ],
            takeaway: '==比例先对齐整边，最后确认问的是哪一条==。',
          },
        ],
        checklist: [
          '比例的对应：能解释使用条件。',
          '结论强弱：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110506',
      title: '几何变换与平移向量',
      summary: '用不变量辨认变换，围绕中心计算；用中间位置和逆序还原控制组合过程。',
      memory: transformationMethods.memory,
      paragraphs: [
        '平移用列向量 (a,b) 表示所有点横坐标加 a、纵坐标加 b。反射必须给出对称轴；旋转必须给出中心、角度和顺/逆时针方向。三者保持边长和角度，反射会改变图形的朝向。',
        '以原点为中心顺时针旋转 90°，(x,y) 变为 (y,−x)；旋转 180° 变为 (−x,−y)。关于 x 轴反射为 (x,−y)。中心不在原点时，先减去中心坐标，再变换，再加回中心。',
        '以 C 为中心、倍数 k 放缩时，新点在向量 k·CP 的终点。0<k<1 是缩小，k<0 位于中心另一侧，长度乘 |k|；负倍数不是负长度。放缩保持角度，通常不保持长度。',
        '组合变换按题目先后逐步记录中间坐标。平移会同样移动线段中点，旋转和反射也保持中点关系，因此有时先变换中点比逐个变换两端更省算。',
      ],
      rules: [
        {
          title: '平移合成',
          text: '$\\mathbf{u}+\\mathbf{v}$ 按两个分量分别相加。',
        },
        {
          title: '非原点旋转',
          text: '从中心出发的相对向量先旋转，再回到全局坐标。',
        },
        {
          title: '放缩',
          text: '$P^{\\prime}=C+k(P-C)$；k 为负时穿过中心到另一侧。',
        },
      ],
      pitfalls: [
        '把顺时针 90°写成 (−y,x)。',
        '绕点 P 旋转却直接套原点公式。',
        '负倍数放缩仍画在中心同一侧。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '变换要交代中心、方向和顺序；同样两步，交换顺序可能改变终点。',
        pastPaperSummary:
          '旋转后反射或平移；两次平移反求参数。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '旋转后反射或平移',
            description: '检查旋转中心，并利用中点在刚体变换下保持对应的性质减少计算。',
            reference: '2019、2020 年度真题',
            sourceCodes: ['NSAA_2019_S1-Q014', 'ESAT-2020-MATHS1-020'],
          },
          {
            form: '两次平移反求参数',
            description: '总位移等于两个向量之和，转成二元一次方程。',
            reference: '2022 年度真题',
            sourceCodes: ['ESAT_LEGACY_2022_NSAA_Q019'],
          },
        ],
        examples: [
          {
            title: '变换要交代中心、方向和顺序',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT_LEGACY_2022_NSAA_Q019',
              why: '先求终点减起点，再拆成分量方程。',
            },
            question: '',
            answer: 'D · \\(-1\\)',
            steps: [
              '总位移为 (3−(−1),2−5)=(4,−3)。',
              '按分量列式 3p+q=4、−4p−2q=−3。',
              '由 q=4−3p 得 2p−8=−3，因此 p=5/2，q=−7/2。p+q=−1，选 D。',
            ],
            takeaway: '==先求终点减起点，再拆成分量方程==。',
          },
        ],
        checklist: [
          '平移合成：能解释使用条件。',
          '非原点旋转：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110507',
      title: '勾股定理',
      summary: '识别隐藏的直角关系，在平方层面消元、比较和判断几何条件。',
      memory: [
        '**先标直角和斜边。**已知两直角边用平方和；已知斜边和一直角边用平方差。',
        '**比例先识别。**$3:4:5$、$1:\\sqrt3:2$、$1:1:\\sqrt2$ 可先判断结构，再按长度比例缩放。',
        '**平方不是长度。**比较或求面积时可保留平方；求长度要开方，根式不能拆成边长之和。',
        '**判断条件。**逆定理先确认最长边和三角形存在；空间对角线需要三个方向互相垂直。',
      ],
      paragraphs: [
        '只有直角三角形才能直接使用 a²+b²=c²，其中 c 必须是直角对面的斜边。求斜边用平方和，求直角边用平方差；开方后长度取正值。',
        '看到圆内矩形，先想到对角线是圆的直径；看到菱形，先想到对角线互相垂直平分；看到等腰三角形，先作高并把底边平分。勾股的难点往往是找到合适的直角三角形。',
        '同一条直角边连接两个直角三角形时，可把两式相减消去公共平方项。长度成比例时，平方项的比例也要平方，不能把 QR=4QT 写成 QR²=4QT²。',
        '长方体体对角线满足 d²=l²+w²+h²：先求底面对角线，再与垂直高度组成直角三角形。体对角线与面内对角线不同；曲面最短路径常要展开后再用勾股。',
      ],
      rules: [
        {
          title: '基本式',
          text: '$c^2=a^2+b^2$；逆命题可用于检验三边是否构成直角三角形。',
        },
        {
          title: '三维',
          text: '$d=\\sqrt{l^2+w^2+h^2}$。',
        },
        {
          title: '保持精确值',
          text: '中途保留根式，面积、比例往往可以约去根号。',
        },
      ],
      pitfalls: [
        '把斜边当成直角边加入平方和。',
        '把 a+b 当作 √(a²+b²)。',
        '比例进入平方时忘记平方倍数。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '把几何条件转为平方关系，优先消元、利用比例并保留精确值。',
        pastPaperSummary:
          '图形条件转化为直角边；两个三角形共享信息；三维对角线与放缩。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '图形条件转化为直角边',
            description: '矩形外接圆、等腰三角形高、代数边长和菱形对角线先确定斜边再列式。',
            reference: '2016、2018、2019 年度真题',
            sourceCodes: [
              'ESAT_LEGACY_2018_ENGAA_Q07',
              'ESAT_LEGACY_2018_ENGAA_Q23',
              'NSAA_2019_S1-Q008',
              'NSAA_2016_S1-Q017',
            ],
          },
          {
            form: '两个三角形共享信息',
            description: '共享边、边长比例或相同斜边，让平方关系可消元而不是逐个求所有边。',
            reference: '2021、2022 年度真题',
            sourceCodes: ['ESAT_LEGACY_2021_NSAA_Q009', 'ESAT_LEGACY_2022_NSAA_Q002'],
          },
          {
            form: '三维对角线与放缩',
            description: '先把相似长方体的体对角线按长度倍数换算，再求未知棱。',
            reference: '2021 年度真题',
            sourceCodes: ['ESAT_LEGACY_2021_NSAA_Q017'],
          },
        ],
        examples: [
          {
            title: '先确定直角和斜边，再平方',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT_LEGACY_2022_NSAA_Q002',
              why: '有公共边，优先用两个平方关系相减。',
            },
            question: '',
            answer: 'D · \\(\\frac65\\sqrt5\\)',
            steps: [
              '设 QT=t，题设给 QR=4t。记公共直角边 PQ=u。',
              '小三角形：u²+t²=36；大三角形：u²+16t²=144。',
              '相减得 15t²=108，因此 t²=36/5，QT=6√5/5，选 D。',
            ],
            takeaway: '==有公共边，优先用两个平方关系相减==。',
          },
        ],
        checklist: [
          '基本式：能解释使用条件。',
          '三维：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110508',
      title: '圆的术语',
      summary: '由圆心到直线的距离判断交点数与弦长，比较同弧扇形和弓形的边界。',
      memory: circleVocabularyMethods.memory,
      paragraphs: [
        '圆心到圆上一点的线段是半径，过圆心且两端在圆上的弦是直径。弦只要求两端在圆上，不必过圆心。切线只在切点与圆相切，并与该点半径垂直。',
        '弧是圆周的一部分；扇形由两条半径和一条弧围成，弓形由一条弦和一条弧围成。优弧、优扇形和优弓形取较大的那一部分，劣弧等取较小的部分；直径把圆分成两个相等半圆。',
        '圆内矩形的对角线经过圆心，是直径；边长通常不是半径。半圆的周长包含半圆弧和直径，而“curved edge”只问弧长。',
        '圈出题目究竟求长度还是面积：半径 r、直径 2r、周长 2πr 都是一维长度；圆面积 πr² 是二维面积。相同数字出现在不同单位中不代表能直接相等。',
      ],
      rules: [
        {
          title: '三个长度',
          text: '$d=2r,\\quad C=2\\pi r=\\pi d$。',
        },
        {
          title: '半圆边界',
          text: '曲边长 πr；完整周长 πr+2r。',
        },
        {
          title: '圆内矩形',
          text: '对角线是直径，求出对角线后还需除以 2 才得半径。',
        },
      ],
      pitfalls: ['扇形与弓形混用。', '将弦一律看作直径。', '把半圆的曲边长当完整周长。'],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '分清圆上的线、弧和区域；“半径、直径、周长”不能互换。',
        pastPaperSummary:
          '圆内图形辨认半径和直径；曲边与封闭区域。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '圆内图形辨认半径和直径',
            description: '矩形顶点都在圆上，或圆心位于正方形边中点，需要用定义选对半径。',
            reference: '2017、2018 年度真题',
            sourceCodes: ['ESAT_LEGACY_2018_ENGAA_Q07', 'ENGAA_2017_S1-Q025'],
          },
          {
            form: '曲边与封闭区域',
            description: '组合圆弧面积、圆周与等边三角形的外接圆，都依赖圆心和半径的正确选择。',
            reference: '2020 年度真题',
            sourceCodes: ['ESAT-2020-MATHS1-003', 'ESAT-2020-MATHS1-008'],
          },
        ],
        examples: [
          {
            title: '分清圆上的线、弧和区域',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT_LEGACY_2018_ENGAA_Q07',
              why: '先辨认直径，再做半径换算。',
            },
            question: '',
            answer: 'D · \\(2\\sqrt{15}\\)',
            steps: [
              '令矩形短边 a、长边 2a。面积 2a²=96，所以 a²=48。',
              '矩形对角线平方为 a²+(2a)²=240，故直径为 4√15。',
              '半径是直径的一半，为 2√15，选 D。',
            ],
            takeaway: '==先辨认直径，再做半径换算==。',
          },
        ],
        checklist: [
          '三个长度：能解释使用条件。',
          '半圆边界：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110509',
      title: '圆定理',
      summary: '先识别弦、弧、顶点和切点，再把圆定理连接成完整的追角或求长路径。',
      memory: [
        '**同弧看顶点**：先找弦的两端，再确认圆周角截取的弧；顶点在同一弓形时，对同弦的圆周角相等。',
        '**大角看反角**：圆周角大于 $90^\\circ$ 时，对应的圆心角是反角；较小圆心角需用 $360^\\circ$ 减去反角。',
        '**切点连圆心**：切线与切点半径垂直；切弦角需核对切线射线和另一弓形。',
        '**四点共圆看对角**：内接四边形对角互补；求长度时可从圆心向弦作垂线，先明确半弦。',
      ],
      paragraphs: [
        '同弧所对的圆心角等于圆周角的两倍。大圆周角可能对应优弧，因此圆心角有时是反角；不能看到圆心就一律把较小角乘二。',
        '直径所对的圆周角为 90°；同一弓形内、同一条弦所对的圆周角相等。圆内接四边形的对角互补，外角等于内对角。用这些关系时先确认顶点都在同一个圆上。',
        '切线与过切点的半径垂直。切线与弦的夹角，等于该弦在另一弓形内所对的圆周角（弦切角定理）。等弦对应相等的圆心角；过圆心且垂直于弦的直线平分弦。',
        '多步题常先用圆定理求中心角，再利用两条半径构成的等腰三角形；求弦或半径则向弦作垂线，把弦和角都减半，进入直角三角比。',
      ],
      rules: [
        {
          title: '同弧角关系',
          text: '$\\angle AOB=2\\angle ACB$，须选与圆周角相对应的那段弧。',
        },
        {
          title: '内接四边形',
          text: '$A+C=180^\\circ,\\quad B+D=180^\\circ$。',
        },
        {
          title: '弦与半径',
          text: '若小圆心角为 2θ，半弦长为 r sinθ。',
        },
      ],
      pitfalls: [
        '把 140° 圆周角对应的 280°反角误作小中心角。',
        '切线垂直的是切点半径，不是任意弦。',
        '未核对同弧就直接令角相等。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '先找同一条弦、同一段弧和切点，再决定用哪条定理。',
        pastPaperSummary:
          '切线、弦与等腰三角形追角；圆周角到弦长/半径。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '切线、弦与等腰三角形追角',
            description: '由切点直角、弦切角或相等半径推回所求角；题图多个角需要连续论证。',
            reference: '2018、2023 年度真题',
            sourceCodes: ['ESAT_LEGACY_2018_ENGAA_Q21', 'ENGAA_2023_S1-Q027'],
          },
          {
            form: '圆周角到弦长/半径',
            description: '把反角换为小中心角，再将弦一分为二，用直角三角比建立半径表达式。',
            reference: '2021 年度真题',
            sourceCodes: ['ESAT_LEGACY_2021_NSAA_Q014'],
          },
        ],
        examples: [
          {
            title: '先找同一条弦、同一段弧和切点，再决定用哪条定理',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT_LEGACY_2021_NSAA_Q014',
              why: '大圆周角先处理反角，再平分弦与中心角。',
            },
            question: '',
            answer: 'E · \\(\\frac{3.5}{\\sin40^\\circ}\\)',
            steps: [
              '圆周角 140° 对应的圆心反角为 280°，所以小圆心角是 80°。',
              '从圆心向弦 PR 作垂线，弦长一半为 3.5，小中心角一半为 40°。',
              '在所得直角三角形中 sin40°=3.5/r，所以 r=3.5/sin40°，选 E。',
            ],
            takeaway: '==大圆周角先处理反角，再平分弦与中心角==。',
          },
        ],
        checklist: [
          '同弧角关系：能解释使用条件。',
          '内接四边形：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110510',
      title: '坐标几何问题',
      summary: '先用图形性质减少未知，再选坐标关系；分清顶点身份，并用原条件筛选参数解。',
      memory: coordinateMethods.memory,
      paragraphs: [
        '两点距离来自勾股，横向差与纵向差都要平方。中点则分别取两坐标平均。线段长度不能用两个点到原点的距离相减，除非已知它们在同一射线上。',
        '直线斜率是 Δy/Δx：平行的非竖直直线斜率相同，互相垂直且都非竖直的直线斜率乘积为 −1。竖直线的斜率不存在，水平线斜率为 0，要单独处理。',
        '平行四边形可用对边向量相等定位第四个顶点；菱形可用对角线互相垂直平分。坐标轴提供垂直方向，面积常可直接取“底×坐标高度”。',
        '参数题先列关系，再记录分母不为零、坐标象限和长度为正等限制。两个给定点是正方形相邻顶点还是对角顶点，题目未说明时必须分别讨论。',
      ],
      rules: [
        {
          title: '距离与中点',
          text: '$AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$；中点为 $((x_A+x_B)/2,(y_A+y_B)/2)$。',
        },
        {
          title: '斜率符号',
          text: '有限正斜率要求分母非零，并且 Δx 与 Δy 同号。',
        },
        {
          title: '平行四边形',
          text: '按顺序 O、P、Q、R，有 $\\overrightarrow{OP}=\\overrightarrow{RQ}$。',
        },
      ],
      pitfalls: [
        '斜率倒写为 Δx/Δy。',
        '约去分母后忘记原来不能取的值。',
        '遗漏两点作为对角顶点的可能。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '把图形性质翻译成坐标差、距离、中点或斜率，再检查特殊情况。',
        pastPaperSummary:
          '含参数斜率的范围；图形性质与坐标/面积联立。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '含参数斜率的范围',
            description: '坐标差形成分式，判断正负时要同时处理零点与分母为零的排除。',
            reference: '2016 年度真题',
            sourceCodes: ['NSAA_2016_S1-Q018'],
          },
          {
            form: '图形性质与坐标/面积联立',
            description: '平行四边形用底高求参数；正方形需区分边与对角线；分点向量连接坐标。',
            reference: '2017、2020、2023 年度真题',
            sourceCodes: ['NSAA_2017_S1-Q008', 'ESAT-2020-MATHS1-017', 'NSAA_2023_S1-Q017'],
          },
        ],
        examples: [
          {
            title: '把图形性质翻译成坐标差、距离、中点或斜率，再检查特殊情况',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2017_S1-Q008',
              why: '用几何性质减少未知，再让象限筛掉无效根。',
            },
            question: '',
            answer: 'B · $(1,3)$',
            steps: [
              '底 OR=3a/2，高为 Q 的纵坐标 a+1。面积条件给 (3a/2)(a+1)=9。',
              '解 a²+a−6=0，得 a=2 或 −3；第一象限且底长为正，所以取 2。',
              'R=(3,0)，Q=(4,3)，故 OP=RQ=(1,3)，P=(1,3)，选 B。',
            ],
            takeaway: '==用几何性质减少未知，再让象限筛掉无效根==。',
          },
        ],
        checklist: [
          '距离与中点：能解释使用条件。',
          '斜率符号：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110511',
      title: '三维图形术语',
      summary: '由面对角线反推空间距离，区分穿过内部和沿表面的最短路径。',
      memory: solidVocabularyMethods.memory,
      paragraphs: [
        '长方体有 6 个矩形面、12 条棱、8 个顶点；正方体是六个面全为正方形的长方体。面内对角线连接同一个面上的不相邻顶点，体对角线连接不在同一面内的一对顶点。',
        '直棱柱沿长度方向保持同样的截面，两个底面全等且平行；三角柱的底面是三角形，并不要求摆放时三角形在下方。棱锥有一个多边形底面，侧面三角形汇聚在一个顶点。',
        '圆柱有两个圆形平面底面和一个曲面；圆锥有一个圆形底面、一个曲面及一个尖顶；球只有连续曲面；半球另有一个圆形平面底面。谈“面数、棱数”时先看是否将曲面和圆形边界另列，不能把多面体公式机械套用到球。',
        '尺寸名称影响计算：圆柱的直径先减半才是半径，棱锥/圆锥的垂直高度不是斜高。表面积是外露表面总和，体积是占据空间；拼接面若不外露就不计入表面积。',
      ],
      rules: [
        {
          title: '棱柱体积',
          text: '体积 = 固定截面积 × 垂直于截面的长度。',
        },
        {
          title: '长方体体对角线',
          text: '$d^2=l^2+w^2+h^2$，不是任一面的两边平方和。',
        },
        {
          title: '表面辨认',
          text: '封闭半球表面包括曲面与圆形底面；只问曲面时不加底面。',
        },
      ],
      pitfalls: [
        '把圆柱的曲面当平面。',
        '圆锥斜高代替垂直高计算体积。',
        '把体对角线放在一个矩形面内。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '分清平面面、曲面、棱和顶点，尤其不要把面内对角线当体对角线。',
        pastPaperSummary:
          '长方体棱与体对角线；尺寸名称决定公式。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '长方体棱与体对角线',
            description: '相似长方体给出体对角线和部分棱长，需要正确辨认三维距离。',
            reference: '2021 年度真题',
            sourceCodes: ['ESAT_LEGACY_2021_NSAA_Q017'],
          },
          {
            form: '尺寸名称决定公式',
            description:
              '空心管的内外直径、圆锥的垂直高与半球半径、棱锥的高，均嵌入表面积或体积题。',
            reference: '2017、2019、2020 年度真题',
            sourceCodes: ['ENGAA_2017_S1-Q027', 'NSAA_2019_S1-Q018', 'ESAT-2020-MATHS1-019'],
          },
        ],
        examples: [
          {
            title: '分清平面面、曲面、棱和顶点，尤其不要把面内对角线当体对角线',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT_LEGACY_2021_NSAA_Q017',
              why: '先认清体对角线，再把三个方向一起平方。',
            },
            question: '',
            answer: 'A · \\(\\frac52\\)',
            steps: [
              '原长方体体对角线为 √77。所有长度减半后，新体对角线为 √77/2。',
              '对较小长方体列 2²+3²+x²=77/4。',
              'x²=25/4，长度取正值 x=5/2，选 A。',
            ],
            takeaway: '==先认清体对角线，再把三个方向一起平方==。',
          },
        ],
        checklist: [
          '棱柱体积：能解释使用条件。',
          '长方体体对角线：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110512',
      title: '平面图与立面图',
      summary: '用俯视图和两个立面图限制柱高，求方块总数的上下界。',
      memory: plansElevationsMethods.memory,
      paragraphs: [
        '平面图通常从正上方看，表示哪些位置被占据；正面立面图从指定箭头方向水平看，表示每个横向位置的最高轮廓；侧面立面图则从垂直的另一方向看。',
        '若单位立方体竖直堆叠，一列后面的较矮方块会被挡住。因此立面上高度为 3，表示该视线方向至少有一摞达到 3，而不表示每一摞都是 3。',
        '求最多方块时，在不超过各方向轮廓的条件下尽量加高；有正视与侧视两组上界时，每个位置高度不能超过两上界的较小值。还要检查每行每列的最高轮廓确实能达到。',
        '求最少方块时，占据格至少放一个，再用尽量少的高摞满足轮廓；同一摞可能同时满足两个方向的最高要求。没有足够视图时，立体不一定唯一。',
      ],
      rules: [
        {
          title: '二维视图不是透视图',
          text: '俯视格给占地，立面格给轮廓，不把同一立方体在两个视图中重复计数。',
        },
        {
          title: '上界',
          text: '$h_{ij}\\leq\\min(F_i,S_j)$；空的俯视格必须为 0。',
        },
        {
          title: '求和与最大值',
          text: '体积取所有格高度之和；正面/侧面轮廓取视线方向的最大值。',
        },
      ],
      pitfalls: [
        '把正视图格数直接当总方块数。',
        '漏掉被前排遮挡的方块。',
        '加高后改变了给定轮廓仍算可行。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '俯视看占地，正视看列的最高处；看到的格子数不等于立方体总数。',
        pastPaperSummary: '当前收录的年度真题没有直接匹配，采用真实题库题练习核心方法。',
        pastPaperPatterns: [],
        pastPaperNote:
          '当前 2016—2023 数学1年度题中未发现直接考查平面图与立面图的题目。例题与自测采用现有题库唯一的直接匹配题，供隔次遮答案复核；不将其称为历年真题。',
        examples: [
          {
            title: '俯视看占地，正视看列的最高处',
            source: {
              subject: 'mathematics1',
              kind: 'bank',
              questionCode: 'ESAT-TMUA-R22-M1-20260827-004-V2',
              why: '先逐格套上界，再加总；不要只数轮廓。',
            },
            question: '',
            answer: 'D · $11$',
            steps: [
              '俯视图左列有 3 个占据位置，右列有 1 个占据位置。',
              '对齐的正视轮廓分别允许左列高度最多 3、右列高度最多 2。',
              '求最大值时左列三摞都取 3，右列一摞取 2，总数 3×3+2=11，选 D。',
            ],
            takeaway: '==先逐格套上界，再加总；不要只数轮廓==。',
          },
        ],
        checklist: [
          '二维视图不是透视图：能解释使用条件。',
          '上界：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110513',
      title: '地图、比例图与方位角',
      summary: '先统一尺度和单位，再标观察点与北线；区分路线、位移和最终方位。',
      memory: mapsBearingsMethods.memory,
      paragraphs: [
        '地图比例 1:n 表示图上 1 个长度单位对应实际 n 个同种单位。换算距离先统一单位；比例图的长度倍数不改变角度，面积比则是长度比的平方。',
        '三位数方位角从所在地的正北方向开始，顺时针量至目标方向：东 090°、南 180°、西 270°。060° 是北偏东 60°，不是从水平线量起。',
        '同一区域的正北线可视为平行；把方位角换成三角形内角时，可用同位角、内错角和直线角和。反方向方位角相差 180°，结果规范到 000°—359°。',
        '有等长路线时先看等腰或等腰直角三角形，常能避免计算三角函数。若必须分解位移，方位角 β 对应东向分量 d sinβ、北向分量 d cosβ。',
      ],
      rules: [
        {
          title: '反向方位角',
          text: '加或减 180°，最后归到一周内。',
        },
        {
          title: '地图距离',
          text: '图长 × 比例分母 = 实距，前提是长度单位相同。',
        },
        {
          title: '方向感检查',
          text: '答案处于哪个象限，应与最终位置的东/西、南/北一致。',
        },
      ],
      pitfalls: [
        '从东开始量方位角。',
        '求 A 从 B 的方向却用了 B 从 A。',
        '只把方向数字相减就当三角形内角。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '方位角从北向顺时针量，必须说清“从谁看谁”。',
        pastPaperSummary:
          '方位角与直角三角形；等腰结构反求方向；比例模型与单位/体积。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '方位角与直角三角形',
            description: '两地点的北线平行，方向差转为内角，再用精确三角比求距离。',
            reference: '2016 年度真题',
            sourceCodes: ['ENGAA_2016_S1-Q011'],
          },
          {
            form: '等腰结构反求方向',
            description: '船与灯塔、等长两段路线和城镇位置，利用等边对应等角并检查最终象限。',
            reference: '2017、2018、2019 年度真题',
            sourceCodes: ['ENGAA_2017_S1-Q019', 'ESAT_LEGACY_2018_ENGAA_Q19', 'NSAA_2019_S1-Q016'],
          },
          {
            form: '比例模型与单位/体积',
            description: '模型比例先作用于线性尺寸，再立方进入体积并进行米与厘米换算。',
            reference: '2018 年度真题',
            sourceCodes: ['ESAT_LEGACY_2018_ENGAA_Q13'],
          },
        ],
        examples: [
          {
            title: '方位角从北向顺时针量，必须说清“从谁看谁”',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ENGAA_2016_S1-Q011',
              why: '每个地点各画一条北向线，先转成内角。',
            },
            question: '',
            answer: 'B · $2\\sqrt3$ km',
            steps: [
              'B 到 A 正东，因此从 B 看 BC 的 060° 与 BA 的夹角为 30°。',
              '从 A 到 B 朝西为 270°，AC 方位为 330°，所以 A 处内角为 60°；C 处为 90°。',
              'AB=4 是斜边，BC=4cos30°=2√3，选 B。',
            ],
            takeaway: '==每个地点各画一条北向线，先转成内角==。',
          },
        ],
        checklist: [
          '反向方位角：能解释使用条件。',
          '地图距离：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110514',
      title: '基础图形面积与体积',
      summary: '把底与垂直高配对，用分割、补集或固定截面减少未知，再由几何限制筛选尺寸。',
      memory: basicMeasureMethods.memory,
      paragraphs: [
        '三角形面积为底×垂直高的一半，平行四边形面积为底×垂直高，梯形面积为两平行边之和×垂直高的一半。高度可以落在图形外，不必等于图上的斜边。',
        '长方体体积是长×宽×高；直棱柱体积是固定截面积×长度。面积单位要平方换算、体积单位要立方换算，不能因为公式都含高度就把面积和体积混在一起。',
        '不规则平面区域可用“分割后相加”或“外框减空白”。正多边形常连圆心分成全等三角形；方形内的三角形可减去几个边角区域，避免引入不必要的斜边。',
        '给面积等于某表达式或体积数值等于表面积数值时，先分别写出公式，再形成代数方程。题目比较的是给定单位下的数值，不意味着面积和体积是同一物理量。',
      ],
      rules: [
        {
          title: '三类面积',
          text: '$A_\\triangle=bh/2,\\ A_{\\rm para}=bh,\\ A_{\\rm trap}=(a+b)h/2$。',
        },
        {
          title: '棱柱体积',
          text: '$V=A_{\\rm cross}\\,L$，L 垂直于固定截面。',
        },
        {
          title: '反向求长',
          text: '平方方程得到两个根时，用所有边长为正筛选。',
        },
      ],
      pitfalls: ['底乘斜边代替底乘高。', '梯形只取一条平行边。', '面积差当作长度差。'],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '先找垂直高和固定截面，再决定加、减还是建立方程。',
        pastPaperSummary:
          '面积或体积条件反求尺寸；分割与补集计算面积；与圆及表面积综合。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '面积或体积条件反求尺寸',
            description: '梯形、等腰三角形、长方体及棱锥，用面积/体积/表面积建立方程并保留正长度。',
            reference: '2016、2018、2019 年度真题',
            sourceCodes: [
              'ENGAA_2016_S1-Q015',
              'ESAT_LEGACY_2018_ENGAA_Q03',
              'ESAT_LEGACY_2018_ENGAA_Q23',
              'NSAA_2019_S1-Q018',
            ],
          },
          {
            form: '分割与补集计算面积',
            description: '正六边形分成六个等边三角形，正方形内阴影通过周围小区域相减。',
            reference: '2017、2023 年度真题',
            sourceCodes: ['NSAA_2017_S1-Q018', 'NSAA_2023_S1-Q005'],
          },
          {
            form: '与圆及表面积综合',
            description: '圆内矩形由面积定位边长，再求对角线；球与多个闭圆柱比较要先统计所有表面。',
            reference: '2018、2023 年度真题',
            sourceCodes: ['ESAT_LEGACY_2018_ENGAA_Q07', 'NSAA_2023_S1-Q001'],
          },
        ],
        examples: [
          {
            title: '先找垂直高和固定截面，再决定加、减还是建立方程',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ENGAA_2016_S1-Q015',
              why: '先写几何公式，再解代数，最后回到题目所求。',
            },
            question: '',
            answer: 'E · 15 cm',
            steps: [
              '梯形两平行边为 x−1 与 x+5，高为 x。',
              '面积为 ((x−1)+(x+5))x/2=x(x+2)=120。',
              '解 x²+2x−120=0 得 x=10 或 −12，取 10；所求 RS=x+5=15，选 E。',
            ],
            takeaway: '==先写几何公式，再解代数，最后回到题目所求==。',
          },
        ],
        checklist: [
          '三类面积：能解释使用条件。',
          '棱柱体积：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110515',
      title: '圆、圆柱与复合立体',
      summary: '先确定半径和统计范围，再处理展开、挖空与拼接；材料体积和外露面积分别清点。',
      memory: circularSolidsMethods.memory,
      paragraphs: [
        '圆周长 2πr、圆面积 πr²、直圆柱体积 πr²h 是基本关系。圆柱侧面展开为长 2πr、宽 h 的矩形；闭圆柱表面积还要加两个圆形底面。',
        '把矩形卷成圆柱时，一条边成为圆周，另一条边成为高，原矩形边不能直接当半径。若交换卷法，侧面积保持不变，但半径、体积和底面积会改变。',
        '空心管的材料体积是外圆柱减内圆柱，即 π(R²−r²)h，不是 π(R−r)²h。求质量还需乘密度并统一单位；空洞不贡献材料质量。',
        '复合图形的周长只数外边界，粘接面的表面积不重复计入。球、棱锥、圆锥的所需公式会在考试题中给出，读清半径、垂直高及曲面/总表面积，比盲目背更多公式更重要。',
      ],
      rules: [
        {
          title: '闭圆柱',
          text: '$S=2\\pi rh+2\\pi r^2$；只取侧面时为 $2\\pi rh$。',
        },
        {
          title: '空心体',
          text: '$V=\\pi(R^2-r^2)h$，先半径平方再相减。',
        },
        {
          title: '卷纸辨认',
          text: '圆周 C 是矩形的卷绕方向边长，r=C/(2π)。',
        },
      ],
      pitfalls: [
        'closed cylinders 漏掉两个底面。',
        '内外直径不减半。',
        '共享接触面仍作为外露面重复相加。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '先列哪些边或面真正外露，再套公式；空心和封闭是两类不同条件。',
        pastPaperSummary:
          '展开、交换半径与高；空心材料与复合区域；表面积相等或倍数约束；外接圆半径的定位。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '展开、交换半径与高',
            description: '矩形卷圆柱、交换两圆柱的直径和高，检验侧面积与底面积哪些相同。',
            reference: '2016、2021 年度真题',
            sourceCodes: ['ENGAA_2016_S1-Q019', 'ESAT_LEGACY_2021_NSAA_Q005'],
          },
          {
            form: '空心材料与复合区域',
            description: '空心管体积差乘密度，圆与正方形阴影用差面积，圆锥与半球用给定公式比体积。',
            reference: '2017、2020 年度真题',
            sourceCodes: ['ENGAA_2017_S1-Q027', 'ENGAA_2017_S1-Q025', 'ESAT-2020-MATHS1-019'],
          },
          {
            form: '表面积相等或倍数约束',
            description: '闭圆柱与正方体/球比较，先补齐端面，再形成半径与高的代数关系。',
            reference: '2022、2023 年度真题',
            sourceCodes: ['ESAT_LEGACY_2022_NSAA_Q013', 'NSAA_2023_S1-Q001'],
          },
          {
            form: '外接圆半径的定位',
            description: '利用圆内矩形对角线求半径，再计算圆的面积或比例。',
            reference: '2018 年度真题',
            sourceCodes: ['ESAT_LEGACY_2018_ENGAA_Q07'],
          },
        ],
        examples: [
          {
            title: '先列哪些边或面真正外露，再套公式',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2023_S1-Q001',
              why: '先算一件的所有外露面，再乘件数。',
            },
            question: '',
            answer: 'A · \\(R=5r\\)',
            steps: [
              '一个闭圆柱的侧面积为 2πr(4r)=8πr²，两底面积为 2πr²，总面积 10πr²。',
              '10 个圆柱总面积为 100πr²，与球面 4πR² 相等。',
              '约去 4π 得 R²=25r²，半径为正，所以 R=5r，选 A。',
            ],
            takeaway: '==先算一件的所有外露面，再乘件数==。',
          },
        ],
        checklist: [
          '闭圆柱：能解释使用条件。',
          '空心体：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110516',
      title: '弧长与扇形',
      summary: '用角度占比连接弧长与面积，按边界区分扇形、弓形及圆环扇形。',
      memory: sectorMethods.memory,
      paragraphs: [
        '同一圆内，弧长和扇形面积都按圆心角占整周的比例缩放。用度数 θ 时，占比为 θ/360°；不要用弧长占比去线性缩放半径平方。',
        '弧长是圆周的一部分，扇形周长还包括两条半径。扇形面积是两半径与弧围成的区域；弓形面积可由扇形减去相应三角形，但优弓形要重新确认取哪一侧。',
        '复合弧形题先逐个标出圆心与半径。例如同一条长为 x 的边，作为四分之一圆的半径时是 x，作为半圆直径时半径是 x/2。',
        '数学1用角度比例即可解决本节核心题。若题库拓展明确给弧度 θ，则弧长 rθ、扇形面积 r²θ/2；不能把 60° 直接当作弧度公式里的 60。',
      ],
      rules: [
        {
          title: '弧长',
          text: '$l=(\\theta/360^\\circ)\\,2\\pi r$。',
        },
        {
          title: '扇形面积',
          text: '$A=(\\theta/360^\\circ)\\,\\pi r^2$。',
        },
        {
          title: '边界核对',
          text: '扇形周长 l+2r；圆环扇形还要加内弧及两段半径差。',
        },
      ],
      pitfalls: [
        '弧长与面积都写成 πr² 的倍数。',
        '把扇形弧长当周长。',
        '两个圆共边就误认半径相同。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '把整圆乘上角度占比；求周长时记得加上两条半径。',
        pastPaperSummary:
          '两个圆弧的差面积；半圆与内接图形组合。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '两个圆弧的差面积',
            description: '以不同点为圆心，识别四分之一圆和半圆的不同半径，再取区域之差。',
            reference: '2020 年度真题',
            sourceCodes: ['ESAT-2020-MATHS1-003'],
          },
          {
            form: '半圆与内接图形组合',
            description: '圆心在正方形边中点时，先以勾股求半径平方，再从半圆面积扣除方形。',
            reference: '2017 年度真题',
            sourceCodes: ['ENGAA_2017_S1-Q025'],
          },
        ],
        examples: [
          {
            title: '把整圆乘上角度占比',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'ESAT-2020-MATHS1-003',
              why: '同一段线在不同圆中，可能一次是半径、一次是直径。',
            },
            question: '',
            answer: 'A · $\\frac18\\pi x^2$',
            steps: [
              '以 P 为圆心的外弧围成半径 x 的四分之一圆，面积 πx²/4。',
              '以 M 为圆心的内弧围成直径 x 的半圆，半径 x/2，面积 πx²/8。',
              '阴影是前者减后者，面积 πx²/8，选 A。',
            ],
            takeaway: '==同一段线在不同圆中，可能一次是半径、一次是直径==。',
          },
        ],
        checklist: [
          '弧长：能解释使用条件。',
          '扇形面积：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110517',
      title: '全等、相似与比例关系',
      summary: '先判定、再对应；区分长度、面积与体积比例，处理同高、截线和剩余区域。',
      memory: similarityMethods.memory,
      paragraphs: [
        '相似图形的对应角相等，对应长度成同一个比例 k。只有角相等不足以说明任意多边形相似，例如所有矩形的角相同，长宽比却可能不同；三角形的 AA 判据才允许以两角判相似。',
        '长度比例为 k 时，面积比例 k²、体积比例 k³。反过来给面积比 a，要先开平方得到长度比，再立方得到体积比，不能把面积比直接当体积比。',
        '平行截线得到的小三角形与大三角形相似，小三角形面积占比是对应长度占比的平方；剩下梯形的面积则用 1 减去这个平方。',
        '相似关系也适用于对角线、周长和圆的半径。给两个已知点时，正方形可能用这两点作为相邻顶点或对角顶点，要分别求尺寸，再按题目比较最大和最小。',
      ],
      rules: [
        {
          title: '维度阶梯',
          text: '$L_2/L_1=k,\\ A_2/A_1=k^2,\\ V_2/V_1=k^3$。',
        },
        {
          title: '剩余部分',
          text: '顶端小三角形线性比 k，底部梯形面积比为 1−k²。',
        },
        {
          title: '同一比例',
          text: '每对对应边比值必须相同，不能仅凭面积比认定相似。',
        },
      ],
      pitfalls: [
        '面积翻倍就认为体积翻倍。',
        '边长减半就认为剩余梯形面积减半。',
        '用错误对应边取比例。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '长度乘 k，面积乘 k²，体积乘 k³；先判断题目给的是哪一层比例。',
        pastPaperSummary:
          '长度、面积、体积与成本转换；相似与其他几何性质混合。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '长度、面积、体积与成本转换',
            description: '蛋糕、饮料杯、模型柱和球缩小，先把线性倍数立方，再换价格、密度或数量。',
            reference: '2017、2018、2019、2023 年度真题',
            sourceCodes: [
              'NSAA_2017_S1-Q014',
              'ESAT_LEGACY_2018_ENGAA_Q09',
              'ESAT_LEGACY_2018_ENGAA_Q13',
              'NSAA_2019_S1-Q007',
              'NSAA_2023_S1-Q013',
            ],
          },
          {
            form: '相似与其他几何性质混合',
            description:
              '菱形边长、正方形边/对角线两种位置、长方体体对角线、平行截线代数比例，都需要先定位对应长度。',
            reference: '2016、2020、2021、2022 年度真题',
            sourceCodes: [
              'NSAA_2016_S1-Q017',
              'ESAT-2020-MATHS1-017',
              'ESAT_LEGACY_2021_NSAA_Q017',
              'ESAT_LEGACY_2022_NSAA_Q016',
            ],
          },
        ],
        examples: [
          {
            title: '长度乘 k，面积乘 k²，体积乘 k³',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2023_S1-Q013',
              why: '面积比先开方，再进入体积比。',
            },
            question: '',
            answer: 'H · \\(4+\\sqrt{2}\\)',
            steps: [
              '表面积 Y:X=2:1，所以长度比为 √2:1，体积比为 2√2:1。',
              '设 X 的体积为 V，体积差条件为 (2√2−1)V=7√2。',
              '有理化得 V=7√2(2√2+1)/7=4+√2，选 H。',
            ],
            takeaway: '==面积比先开方，再进入体积比==。',
          },
        ],
        checklist: [
          '维度阶梯：能解释使用条件。',
          '剩余部分：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110518',
      title: '直角三角形三角比',
      summary: '固定参考角，选择直接连接已知量与目标的比；用边比、精确值和共享高度减少计算。',
      memory: trigonometryMethods.memory,
      paragraphs: [
        '对锐角 θ，sinθ=对边/斜边，cosθ=邻边/斜边，tanθ=对边/邻边。对边和邻边随所选锐角改变，斜边始终对着直角。',
        '特殊角用两种三角形记：等腰直角三角形边比 1:1:√2；等边三角形劈成两半得到 30°–60°–90°边比 1:√3:2。由此重建精确值，比孤立背小数可靠。',
        '需要熟悉 sin、cos 在 0°、30°、45°、60°、90° 的精确值，以及 tan 在 0°、30°、45°、60° 的值。tan90° 没有定义；不能把 sin90°=1 直接迁移过去。',
        '一般三角形可作高分成直角三角形，三维图形则选取垂直截面。数学1不要求正弦定理或余弦定理；看见非直角三角形，先思考能否作高而非强套公式。',
        '给 tanθ 以及斜边时，先把两条直角边写成同比例的倍数，再用勾股定理求倍数；不必先算 θ。',
      ],
      rules: [
        {
          title: '精确值',
          text: 'sin30°=1/2，cos30°=√3/2；sin45°=cos45°=√2/2；sin60°=√3/2，cos60°=1/2。',
        },
        {
          title: '正切',
          text: 'tan0°=0，tan30°=√3/3，tan45°=1，tan60°=√3。',
        },
        {
          title: '不用先求角',
          text: 'tanθ=√2 可设对边=√2a、邻边=a，斜边=√3a。',
        },
      ],
      pitfalls: [
        '对边与邻边按画面左右固定。',
        '在非直角三角形中直接用对边/斜边。',
        '提前用小数替代精确根式。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '相对指定角认对边和邻边，再选一个只含已知量与目标量的比。',
        pastPaperSummary:
          '精确值与根式运算；几何图中先造直角三角形；三角比联动长度与面积。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '精确值与根式运算',
            description: '将特殊角三角值代入表达式，或用共同斜边连接两个特殊直角三角形。',
            reference: '2021 年度真题',
            sourceCodes: ['ESAT_LEGACY_2021_NSAA_Q013', 'ESAT_LEGACY_2021_NSAA_Q016'],
          },
          {
            form: '几何图中先造直角三角形',
            description:
              '外接圆与等边三角形、共高两三角形、弦与半径、梯形拆分，都靠辅助垂线确定对邻斜。',
            reference: '2020、2021、2022 年度真题',
            sourceCodes: [
              'ESAT-2020-MATHS1-008',
              'ESAT-2020-MATHS1-016',
              'ESAT_LEGACY_2021_NSAA_Q014',
              'ESAT_LEGACY_2022_NSAA_Q011',
            ],
          },
          {
            form: '三角比联动长度与面积',
            description:
              '由正切给出两直角边比例，再用斜边求尺度与面积；方位角题可用特殊角直接求距离。',
            reference: '2016、2023 年度真题',
            sourceCodes: ['NSAA_2023_S1-Q010', 'ENGAA_2016_S1-Q011'],
          },
        ],
        examples: [
          {
            title: '相对指定角认对边和邻边，再选一个只含已知量与目标量的比',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2023_S1-Q010',
              why: '三角比给边的比例，勾股给实际尺度。',
            },
            question: '',
            answer: 'B · \\(9\\sqrt{2}\\)',
            steps: [
              'tanθ=√2，设两条直角边为 a、√2a。',
              '斜边平方为 3a²=(3√6)²=54，所以 a²=18。',
              '面积为 a×√2a/2=9√2，选 B；全程无需求出角 θ。',
            ],
            takeaway: '==三角比给边的比例，勾股给实际尺度==。',
          },
        ],
        checklist: [
          '精确值：能解释使用条件。',
          '正切：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
    {
      code: '110519',
      title: '向量与几何论证',
      summary: '统一起点与方向，用分点和两条路径建立等式，再核验共线、平行和交点的位置。',
      memory: vectorReasoningMethods.memory,
      paragraphs: [
        '向量用方向与大小描述位移，列向量第一项横向、第二项纵向。向量加法是首尾相接，减法可看作加相反向量；位置向量满足 AB=b−a。',
        '数乘 k·v 使长度变成 |k| 倍；k<0 时方向相反。两个非零向量互为倍数则平行；若 AB=t·AC，它们又从同一点 A 出发，才可据此说明 A、B、C 共线。',
        '分点条件 AP:PB=m:n 且 P 在 AB 上时，AP=m/(m+n)·AB。题目给 AP 而要求 PB 时，先判断两者同向还是反向，不要把每段都当作整条。',
        '如果 u、v 不平行，au+bv=cu+dv 意味着 a=c 且 b=d。这是交点和共线证明的常用工具；若两个基础向量平行，就不能直接分别比较系数。',
        '解题可选任意路径到达同一点：直接路径与绕行路径的向量和应相等。写完坐标，沿原题箭头代回一遍，能迅速发现把 QY 写成 YQ 的错误。',
      ],
      rules: [
        {
          title: '终点减起点',
          text: '$\\overrightarrow{AB}=\\mathbf b-\\mathbf a$。',
        },
        {
          title: '路径无关',
          text: '$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$。',
        },
        {
          title: '同向分点',
          text: '若 XP:PY=1:2，且 P 在 XY 上，则 PY=2XP，XY=3XP。',
        },
      ],
      pitfalls: [
        '只用长度比却漏掉方向。',
        '从 P 倒退到 X 时仍加 XP。',
        '基础向量平行时仍按系数分别相等。',
      ],
      visual: 'maths-geometry',
      sourceIds: ['esat-spec-m5', 'openstax-geometry'],
      examFocus: {
        goal: '向量要带方向；共线要说明同一直线上的起点关系，而不只说“平行”。',
        pastPaperSummary:
          '分点与未知起点；向量与变换联立。下列归纳依据当前已收录的相关年度题，题库例题单独标注。',
        pastPaperPatterns: [
          {
            form: '分点与未知起点',
            description: '由比值放大已知向量，再根据 QY 的方向从终点倒推 Q。',
            reference: '2023 年度真题',
            sourceCodes: ['NSAA_2023_S1-Q017'],
          },
          {
            form: '向量与变换联立',
            description: '总位移分解成两次含参数平移，或结合旋转后中点位置求平移向量。',
            reference: '2020、2022 年度真题',
            sourceCodes: ['ESAT_LEGACY_2022_NSAA_Q019', 'ESAT-2020-MATHS1-020'],
          },
        ],
        examples: [
          {
            title: '向量要带方向',
            source: {
              subject: 'mathematics1',
              kind: 'annual',
              questionCode: 'NSAA_2023_S1-Q017',
              why: '沿箭头加，逆箭头减；每一步都写起点与终点。',
            },
            question: '',
            answer: 'E · \\((-7,-7)\\)',
            steps: [
              'XP=(4,−3)，XP:PY=1:2，所以 PY=(8,−6)。',
              'P=(−8,5)，加上 PY 得 Y=(0,−1)。',
              'QY=(7,6) 表示 Y−Q=(7,6)，因此 Q=Y−(7,6)=(−7,−7)，选 E。',
            ],
            takeaway: '==沿箭头加，逆箭头减；每一步都写起点与终点==。',
          },
        ],
        checklist: [
          '终点减起点：能解释使用条件。',
          '路径无关：能独立写出关系。',
          '能指出本节常见错误，并代回题设检查答案。',
        ],
      },
    },
  ],
  sources: [
    {
      id: 'esat-spec-m5',
      title: 'UAT-UK ESAT 2026/27 · Mathematics 1 M5',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165424/ESAT_Content_Specification.pdf',
      note: '对照 M5.1—M5.19 核对范围；数学1不要求正弦定理、余弦定理。历年题型结论另由项目年度真题逐题归纳。',
    },
    {
      id: 'openstax-geometry',
      title: 'OpenStax · Geometry formulas',
      url: 'https://openstax.org/books/prealgebra-2e/pages/c-geometric-formulas',
      note: '用于核对基础几何公式；中文讲解与互动模型按本平台复习路径重新组织。',
    },
  ],
}
