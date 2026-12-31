// TMUA 数学1 统计讲义，按考纲节点组织方法与推理。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaStatisticsFocus } from './tmuaStatisticsFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '216001',
    title: '表格、图表与图示',
    summary: '先确定表格中每个数代表什么，再选择合适的总数作分母。',
    conceptFlow: {
      eyebrow: '表格、图表与图示',
      title: '通过人数更多，通过率就更高吗？',
      lead: '甲组 20 人中有 12 人通过，乙组 40 人中有 20 人通过。两组人数不同，比较表现时要把通过人数放回各自的组内。',
      visualPrompt: '对照最后一行，看看合并后的通过率更接近哪一组。',
      observations: [
        {
          title: '组内比较',
          text: '甲组通过率 $12/20=60\\%$，乙组 $20/40=50\\%$。乙组通过人数更多，通过率却更低。',
        },
        {
          title: '反向提问',
          text: '若从通过者中抽一人，来自甲组的概率为 $12/32$。同样是 12 人，这次分母换成了所有通过者。',
        },
      ],
      steps: [
        {
          label: '读图 01',
          title: '把图上的量还原为人数',
          paragraphs: [
            '条形图先读纵轴单位和刻度。扇形图中圆心角占整圆的比例就是该类占比，$72^\\circ$ 对应 $1/5$。',
            '两个班的扇形图中，角度较大的类别只保证占比较大。若要比较实际人数，还要分别乘以班级人数。',
          ],
          takeaway: '==先确认两图的总量是否相同。==',
        },
        {
          label: '合并 02',
          title: '先合并计数，再求比例',
          paragraphs: [
            '两组合计有 32 人通过、60 人参加，通过率为 $8/15$。直接平均两个百分比会得到 $55\\%$，等于误把两组人数看成相同。',
          ],
          takeaway: '==合并比例按各组人数加权，结果落在两个组内比例之间。==',
        },
        {
          label: '推理 03',
          title: '从频数表判断均值是否超过目标',
          paragraphs: [
            '取值 $x_i$ 出现 $f_i$ 次。比较均值与 $a$，可以直接算 $\\sum f_i(x_i-a)$ 的符号，因为总频数为正。',
            '取值恰为 $a$ 的项目贡献为 0。增加这类项目会让均值靠近 $a$，但不会令它越过 $a$。',
          ],
          takeaway: '==先减去比较基准，常能消掉一列未知频数。==',
        },
      ],
    },
    memory: [
      '条件决定分母。合并比例用总成功数除以总次数。',
      '频数表中每个取值按出现次数计入总和。',
    ],
    pitfalls: ['把组内比例和某类中各组的占比混用。', '只凭扇形角度比较不同总体中的人数。'],
  },
  {
    code: '216002',
    title: '分组数据图与直方图',
    summary: '直方图用面积表示频数，累计频数图用高度差表示区间人数。',
    conceptFlow: {
      eyebrow: '分组数据图与直方图',
      title: '较高的柱子一定代表更多人吗？',
      lead: '把等待时间按分钟分组。若纵轴为频数密度，每根柱子的高度表示该组平均每分钟对应的人数。',
      visualPrompt: '对照前两根柱子，再比较后两根柱子的面积。',
      observations: [
        {
          title: '同面积',
          text: '前两组的组宽分别为 5、10，柱高分别为 4、2。两组频数都是 20。',
        },
        {
          title: '同高度',
          text: '第三组宽 15，高 2，频数为 30。它与第二组一样高，却多了 10 人。',
        },
      ],
      steps: [
        {
          label: '还原 01',
          title: '纵轴没有刻度时用面积比',
          paragraphs: [
            '若某一柱的频数已知，可用频数除以图上面积，得到每单位面积代表的人数。求占比时，同一张图的比例因子会抵消。',
            '图中三组共有 70 人，等待至少 5 分钟的有 50 人，占 $5/7$。',
          ],
          takeaway: '==组宽取区间两端之差。==',
        },
        {
          label: '累计 02',
          title: '从累计人数中分离一组',
          paragraphs: [
            '记 $F(t)$ 为等待时间小于 $t$ 的人数。图中 $F(5)=20$，$F(15)=40$，所以 $5\\le t<15$ 的人数为 $40-20=20$。',
            '在累计频数图上，从总人数的一半处作水平线，再向下读横坐标，可以估计中位数。',
          ],
          takeaway: '==累计值包含前面所有组，单组频数要作差。==',
        },
        {
          label: '估计 03',
          title: '区间边界落在组内时',
          paragraphs: [
            '若只知道第二组有 20 人，不能断定其中恰有 10 人在 10 分钟前结束。假设组内均匀分布，才可按半个组宽估计为 10 人。',
            '用组中点乘频数再求均值，同样是用代表值替代未知的原始数据。',
          ],
          takeaway: '==完整分组可以精确计数，切入组内通常只能估计。==',
        },
      ],
    },
    memory: ['频数密度等于频数除以组宽。', '同图面积比等于频数比。'],
    pitfalls: ['把最高的柱子当成人数最多的一组。', '把按组宽比例分配得到的人数当成精确值。'],
  },
  {
    code: '216003',
    title: '统计量与比较',
    summary: '均值看总和，中位数看排序位置，比较分散程度还要看极差或四分位距。',
    conceptFlow: {
      eyebrow: '统计量与比较',
      title: '只改最大值，哪些统计量会变？',
      lead: '把排好序的 $2,3,4,5,6$ 中的 6 改成 16。数据个数和中间位置不变，总和增加了 10。',
      visualPrompt: '观察最右侧的点和均值标记分别移动了多少。',
      observations: [
        {
          title: '中心',
          text: '均值增加 $10/5=2$，从 4 变为 6。第三个数仍是 4，中位数不变。',
        },
        {
          title: '分散',
          text: '极差从 $6-2=4$ 增至 $16-2=14$。只报中位数会漏掉这次变化。',
        },
      ],
      steps: [
        {
          label: '合并 01',
          title: '把均值转换成总和',
          paragraphs: [
            '两组分别有 $m,n$ 个数，均值为 $a,b$，合并均值为 $\\frac{ma+nb}{m+n}$。两组间交换数据时，合并总和不变。',
            '如果第一组均值上升 2、第二组下降 5，则 $2m=5n$。均值变化较小的组反而人数更多。',
          ],
          takeaway: '==均值变化量乘组内人数，才是总和变化量。==',
        },
        {
          label: '排序 02',
          title: '用累计频数定位四分位数',
          paragraphs: [
            '先确定排序后需要的名次，再用累计频数查取值。若中间两个名次落在不同取值上，要取两数平均。',
            '四分位距 $Q_3-Q_1$ 描述中间一半数据的跨度。它与中位数配合，适合比较带有极端值的两组数据。',
          ],
          takeaway: '==众数看出现次数，中位数看所在位置。==',
        },
        {
          label: '变换 03',
          title: '平移改变中心，缩放改变距离',
          paragraphs: [
            '每个数据都变成 $ax+b$ 时，均值和中位数也变成原值乘 $a$ 再加 $b$。当 $a<0$ 时，排序方向反转。',
            '任意两数的距离变为原来的 $|a|$ 倍，极差和四分位距也按 $|a|$ 缩放。',
          ],
          takeaway: '==整体平移不改变数据间的距离。==',
        },
      ],
    },
    memory: ['总和等于均值乘个数。', '四分位距描述中间一半数据的跨度。'],
    pitfalls: ['直接平均两个不同大小组的均值。', '把累计频数的名次当成数据值。'],
  },
  {
    code: '216004',
    title: '散点图与相关性',
    summary: '散点图先看趋势与离散程度，再判断异常点、估计范围及因果结论是否有依据。',
    conceptFlow: {
      eyebrow: '散点图与相关性',
      title: '趋势线越陡，相关性就越强吗？',
      lead: '将同一组观测的纵坐标全部乘 2，横坐标不变。趋势线的斜率变为原来的两倍，点的纵向偏差也同比放大。',
      visualPrompt: '两幅图使用相同刻度。对比相同横坐标处的点和虚线。',
      observations: [
        {
          title: '方向',
          text: '两组点都随 $x$ 增大而总体上升，呈正相关。斜率描述每增加一个单位时的预测变化量。',
        },
        {
          title: '强度',
          text: '换纵轴单位可以改变斜率，却不会改变线性相关系数。完全线性相关要求所有点都在同一条非水平、非竖直直线上。',
        },
      ],
      steps: [
        {
          label: '判断 01',
          title: '先看点云形状，再看离群点',
          paragraphs: [
            '若点大致沿一条下降的直线分布，呈负线性相关。若点呈 U 形，线性相关可能很弱，但仍存在明显的曲线关系。',
            '离群点可能改变拟合线方向。检查是否录入错误，并比较保留和去掉它时的结论。',
          ],
          takeaway: '==偏离趋势本身不足以成为删除数据的理由。==',
        },
        {
          label: '预测 02',
          title: '在已观测范围内读趋势线',
          paragraphs: [
            '给定 $x$，沿竖直方向找到趋势线，再水平读出估计的 $y$。手绘趋势线应穿过点云中心附近，两侧都留有散点。',
            '范围内的插值也有误差。超出观测范围的外推还依赖趋势继续成立，距离越远越要谨慎。',
          ],
          takeaway: '==趋势线给出估计，单个观测可以偏离它。==',
        },
        {
          label: '解释 03',
          title: '排查共同影响因素',
          paragraphs: [
            '某地区冰饮销量与泳池客流量同时增加，气温可能同时影响两者。仅凭散点图无法区分共同因素和直接作用。',
            '若把一个坐标的方向反转，上升趋势会变成下降趋势。两个坐标同时反转，相关方向保持不变。',
          ],
          takeaway: '==相关方向取决于变量如何定义，因果判断还需要额外证据。==',
        },
      ],
    },
    memory: ['斜率表示变化率，线性相关强度看相关系数的绝对值。', '超出已观测范围属于外推。'],
    pitfalls: ['认为线性相关为零就没有任何关系。', '把相关性直接解释为因果关系。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaStatistics: KnowledgeLesson = {
  code: '216000',
  partial: false,
  title: 'Statistics · 统计',
  subtitle: '图表读数、分布比较与相关性',
  intro: '从图表还原数据，用总和与排序比较分布，区分趋势和因果。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-statistics',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaStatisticsFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '统计的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '统计与数学推理。',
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
