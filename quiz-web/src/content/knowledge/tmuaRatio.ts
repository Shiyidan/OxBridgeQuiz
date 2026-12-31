// TMUA 数学1 比与比例章节的概念、推理与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaRatioFocus } from './tmuaRatioFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '213001',
    title: '比例因子、比例图与地图',
    summary: '比例尺给出同单位下的长度比，面积换算需要把长度因子平方。',
    conceptFlow: {
      eyebrow: '比例因子、比例图与地图',
      title: '地图上的 1 厘米究竟代表多远？',
      lead: '比例尺 $1:20\\,000$ 表示图上 1 厘米对应实地 20 000 厘米，即 200 米。',
      observations: [
        {
          title: '长度',
          text: '图上 3 厘米对应实地 600 米。',
        },
        {
          title: '面积',
          text: '图上边长 1 厘米的正方形对应边长 200 米的地块，面积为 40 000 平方米。',
        },
      ],
      visualPrompt: '比较两幅地图上同一段 600 米道路的图上长度。',
      steps: [
        {
          label: '反推 01',
          title: '从两段长度确定比例尺',
          paragraphs: [
            '图上 4 厘米代表实地 1 千米。统一成厘米，得到 $4:100\\,000=1:25\\,000$。若用 $4:1$，比较的两个数尚未使用相同单位。',
          ],
          takeaway: '==统一单位后才可以约比。==',
        },
        {
          label: '重绘 02',
          title: '图纸放大后检查比例尺',
          paragraphs: [
            '原图比例尺为 $1:25\\,000$，把图纸各边印成原来的 $125\\%$。同一实物对应的图上距离变为 1.25 倍，新比例尺为 $1.25:25\\,000=1:20\\,000$。',
          ],
          takeaway: '==实地距离固定时，图上长度与比例尺分母成反比。==',
        },
      ],
    },
    memory: ['图上到实地，长度乘比例尺分母，面积乘其平方。'],
    pitfalls: ['把长度换算因子直接用于面积。'],
  },
  {
    code: '213002',
    title: '一个量占另一个量的分数',
    summary: '先确定比较对象，再用同一单位表示分子和分母。',
    conceptFlow: {
      eyebrow: '一个量占另一个量的分数',
      title: '甲是乙的几分之几，和甲占总量的几分之几有何区别？',
      lead: '若甲有 6 个，乙有 9 个，分子都可以是 6，分母取决于问法。',
      observations: [
        {
          title: '以乙为准',
          text: '$6/9=2/3$。',
        },
        {
          title: '以总量为准',
          text: '$6/(6+9)=2/5$。',
        },
      ],
      visualPrompt: '换成以甲为基准，检查所得分数为什么可以大于 1。',
      steps: [
        {
          label: '换向 01',
          title: '反过来比较用倒数',
          paragraphs: [
            '若正数 $A=(3/4)B$，则 $B=(4/3)A$。由此 $A$ 比 $B$ 少 $1/4$，而 $B$ 比 $A$ 多 $1/3$，因为同一差额用了不同分母。',
          ],
          takeaway: '==“多几分之几”用差额除以参照量。==',
        },
        {
          label: '串联 02',
          title: '中间量怎样约掉？',
          paragraphs: [
            '若 $A/B=2/5$ 且 $B/C=3/4$，则 $A/C=(A/B)(B/C)=3/10$。若已知的是 $C/B$，先取倒数再连接。',
          ],
          takeaway: '==中间量应在一个分子的同时出现在另一个分母。==',
        },
      ],
    },
    memory: ['“甲是乙的几分之几”写作甲除以乙。'],
    pitfalls: ['把部分与部分的比当作部分占整体的份额。'],
  },
  {
    code: '213003',
    title: '比的记号',
    summary: '用共同倍数表示同一个比，不同的比先判断是否共用同一份。',
    conceptFlow: {
      eyebrow: '比的记号',
      title: '两组比为什么不能直接逐项相加？',
      lead: '已知 $A:B=2:3$，$C:D=1:2$。可写成 $(2s,3s)$ 和 $(t,2t)$，其中 $s,t>0$。',
      observations: [
        {
          title: '同一份',
          text: '当 $s=t$ 时，$(A+C):(B+D)=3:5$。',
        },
        {
          title: '不同份',
          text: '当 $s=1,t=2$ 时，合并后为 $4:7$。',
        },
      ],
      visualPrompt: '固定第一组，检查第二组放大后合并比是否改变。',
      steps: [
        {
          label: '化简 01',
          title: '分数比先同乘公分母',
          paragraphs: [
            '$(1/2):(2/3):(3/4)$ 各项同乘 12 得 $6:8:9$。所有项必须乘同一个正数，才能保持每一对量的比值。',
          ],
          takeaway: '==三个量化为最简整数比时，检查全部项的公因数。==',
        },
        {
          label: '连比 02',
          title: '把共同量化成同样份数',
          paragraphs: [
            '$A:B=2:3$，$B:C=4:5$。将中间项都化为 12，第一组变为 $8:12$，第二组为 $12:15$，故 $A:B:C=8:12:15$。',
          ],
          takeaway: '==共同量确定两组比例之间的倍率。==',
        },
      ],
    },
    memory: ['正数比 $a:b=m:n$ 可写成 $a=mk,b=nk$，$k>0$。'],
    pitfalls: ['对无共同参照的两组比使用同一个倍数。'],
  },
  {
    code: '213004',
    title: '按比例分配',
    summary: '先把已知的总量、差额或某一份换成份数，再求每份实际值。',
    conceptFlow: {
      eyebrow: '按比例分配',
      title: '同一个 30，究竟对应几份？',
      lead: '两份数量之比为 $2:3$。若较小量为 $2t$，较大量为 $3t$，题目给出的 30 可能代表不同关系。',
      observations: [
        {
          title: '已知总量',
          text: '$5t=30$，故 $t=6$。',
        },
        {
          title: '已知差额',
          text: '$3t-2t=30$，故 $t=30$。',
        },
      ],
      visualPrompt: '比较总量、差额和较小量分别为 30 时的结果。',
      steps: [
        {
          label: '整数 01',
          title: '无法整分时先检查最简比',
          paragraphs: [
            '按 $4:6$ 分配物件，应先约为 $2:3$。总数为 15 时，按 5 份分，每份 3 个，得到 6 和 9。若直接要求总数能被 10 整除，会漏掉这一解。',
          ],
          takeaway: '==按最简整数比精确分配整数物件，总数需为份数和的倍数。==',
        },
        {
          label: '变化 02',
          title: '用调整后的比例反推原量',
          paragraphs: [
            '两人原有 $2t,3t$ 元，后一人给前一人 6 元后恰好相等。由 $2t+6=3t-6$ 得 $t=12$。两人原先相差 12 元。',
          ],
          takeaway: '==内部转移不改变总量，但差额会变化转移量的两倍。==',
        },
      ],
    },
    memory: ['已知差除以份数差，已知总和除以份数和。'],
    pitfalls: ['把每份价值与份数相加。'],
  },
  {
    code: '213005',
    title: '实际情境中的比',
    summary: '用成分量跟踪混合过程，每次变化后重新确定总量和占比。',
    conceptFlow: {
      eyebrow: '实际情境中的比',
      title: '取出一部分混合物会改变比例吗？',
      lead: '一桶 20 升的均匀果汁饮料含 6 升纯果汁。取出 5 升饮料时，纯果汁也被取走四分之一。',
      observations: [
        {
          title: '取出后',
          text: '剩余纯果汁 $6\\times3/4=4.5$ 升，占比仍是 $30\\%$。',
        },
        {
          title: '补水后',
          text: '加回 5 升水，纯果汁量不变，占比降至 $4.5/20=22.5\\%$。',
        },
      ],
      visualPrompt: '比较两步中各自保持不变的量。',
      steps: [
        {
          label: '混合 01',
          title: '两种占比如何合并？',
          paragraphs: [
            '按体积可加计算，2 升浓度为 $10\\%$ 的饮料与 3 升浓度为 $40\\%$ 的饮料混合，浓度为 $(2\\times0.1+3\\times0.4)/5=28\\%$。',
          ],
          takeaway: '==两种浓度不同时，只有等量混合才能直接取算术平均。==',
        },
        {
          label: '逆推 02',
          title: '从最后一次加入的成分倒推',
          paragraphs: [
            '若总量始终为 $V$，先取出比例 $r$ 再等量补入纯果汁，原纯果汁量 $A$ 变为 $(1-r)A+rV$。已知终值，先扣去新增量，再除以保留比例。',
          ],
          takeaway: '==只有充分混匀，取出部分的占比才与取出前整体一致。==',
        },
      ],
    },
    memory: ['混合先加成分量，再除以合计总量。'],
    pitfalls: ['第二次取出时仍按最初浓度计算。'],
  },
  {
    code: '213006',
    title: '比例与分数/函数',
    summary: '用函数值之比消去比例常数，再比较不同变化条件的强弱。',
    conceptFlow: {
      eyebrow: '比例与分数/函数',
      title: '输入变为两倍，输出一定变为两倍吗？',
      lead: '设 $f(x)=kx^n$，$x,k>0$。输入乘 $a>0$ 后，$f(ax)/f(x)=a^n$。',
      observations: [
        {
          title: '线性',
          text: '$n=1$ 时，输入倍率就是输出倍率。',
        },
        {
          title: '非线性',
          text: '$n=2$ 时，输入乘 2，输出乘 4。$n=-1$ 时，输出减半。',
        },
      ],
      visualPrompt: '比较输入连续翻倍与一次变为四倍的结果。',
      steps: [
        {
          label: '识别 01',
          title: '比较函数值确定指数',
          paragraphs: [
            '已知幂函数满足 $f(3x)=9f(x)$，即 $3^n=9$，故 $n=2$。若只给出两个数据点且未限定模型，不能据此断定整个函数是二次幂函数。',
          ],
          takeaway: '==先确认函数形式，再用倍率求指数。==',
        },
        {
          label: '推理 02',
          title: '把“对任意输入”转为参数范围',
          paragraphs: [
            '例如 $f(3x)>f(x)$ 对所有正数 $x$ 成立，当且仅当 $3^n>1$，即 $n>0$。若底数换成 $1/3$，同一不等式则要求 $n<0$。',
          ],
          takeaway: '==正的函数值才可直接约去并保持不等号方向。==',
        },
      ],
    },
    memory: ['幂函数的输出倍率等于输入倍率的相应次幂。'],
    pitfalls: ['把平方正比误读为输入输出同比变化。'],
  },
  {
    code: '213007',
    title: '比例题中的分数',
    summary: '先写出各部分的实际倍率，再把变化后的数量重新化为比。',
    conceptFlow: {
      eyebrow: '比例题中的分数',
      title: '只减少一部分，另一部分的占比会怎样变？',
      lead: '甲、乙两类物品数量之比为 $2:3$。甲移走一半，乙保持不变。',
      observations: [
        {
          title: '数量比',
          text: '原数量为 $2t,3t$，现在为 $t,3t$，新比为 $1:3$。',
        },
        {
          title: '占整体',
          text: '甲原来占 $2/5$，现在占 $1/4$。总量随之减少，甲的占比并没有减半。',
        },
      ],
      visualPrompt: '比较两类都减半和只有一类减半。',
      steps: [
        {
          label: '局部 01',
          title: '两部分分别乘不同倍率',
          paragraphs: [
            '若两类原比为 $m:n$，变化倍率为 $r,s$，新比为 $rm:sn$。例如第一类增加 $1/3$，第二类减少 $1/4$，应使用 $4/3$ 和 $3/4$。',
          ],
          takeaway: '==移除比例要先变成保留比例。==',
        },
        {
          label: '逆推 02',
          title: '从目标份额恢复原数量',
          paragraphs: [
            '某组女生占 $2/5$，加入 6 名女生后占一半。设原来女生 $2t$ 人、男生 $3t$ 人，则 $2t+6=3t$，原来共有 30 人。',
          ],
          takeaway: '==找出不变的部分，让前后两个比例共用同一实际数量。==',
        },
      ],
    },
    memory: ['只调整其中一项时，整体和其他部分的占比也会变。'],
    pitfalls: ['将占原总量的分数直接当成占新总量的分数。'],
  },
  {
    code: '213008',
    title: '百分比与百分比变化',
    summary: '百分比变化以原值为分母，连续变化和逆推都用倍率。',
    conceptFlow: {
      eyebrow: '百分比与百分比变化',
      title: '从 80 到 100 与从 100 到 80，变化率相同吗？',
      lead: '两次变化的绝对差都是 20，但变化率用变化前的数值作分母。',
      observations: [
        {
          title: '上涨',
          text: '$20/80=25\\%$。',
        },
        {
          title: '下降',
          text: '$20/100=20\\%$。',
        },
      ],
      visualPrompt: '比较互为倒数的两个倍率。',
      steps: [
        {
          label: '连续变化 01',
          title: '同幅度涨跌为什么会亏损？',
          paragraphs: [
            '令变化率为 $r$，$0<r<1$。先涨后跌的倍率为 $(1+r)(1-r)=1-r^2$。例如先涨再跌各 $10\\%$，最终减少 $1\\%$。',
          ],
          takeaway: '==纯倍率变化可以交换次序，若中途加减固定金额则要重新判断。==',
        },
        {
          label: '比例变化 02',
          title: '百分比和百分点的区别',
          paragraphs: [
            '通过率从 $40\\%$ 增至 $50\\%$，两者相差 10 个百分点。相对增幅为 $(0.5-0.4)/0.4=25\\%$。',
          ],
          takeaway: '==问相差多少个百分点时直接作差，问相对增幅时再除以原比例。==',
        },
      ],
    },
    memory: ['反推原值时，用现值除以总倍率。'],
    pitfalls: ['连续变化直接相加百分数。'],
  },
  {
    code: '213009',
    title: '正比例与反比例',
    summary: '正比例检查商，反比例检查积。多个变量共同变化时先找固定量。',
    conceptFlow: {
      eyebrow: '正比例与反比例',
      title: '两个量一增一减就能说成反比例吗？',
      lead: '正数 $x,y$ 成反比例要求 $xy=k$ 保持不变。仅仅随 $x$ 增大而减小，无法保证这一点。',
      observations: [
        {
          title: '满足',
          text: '$y=12/x$ 时，输入翻倍，输出减半。',
        },
        {
          title: '反例',
          text: '$y=12-x$ 在 $0<x<12$ 上递减，但 $xy$ 会变化。',
        },
      ],
      visualPrompt: '取三个输入，检查两种关系的乘积。',
      steps: [
        {
          label: '辨认 01',
          title: '固定增量与固定比值',
          paragraphs: [
            '$y=3x+5$ 的斜率为 3，但 $y/x=3+5/x$ 随 $x$ 改变。只有截距为零的直线 $y=kx$ 才符合正比例形式。',
          ],
          takeaway: '==判断正比例要看非零输入时的商是否恒定。==',
        },
        {
          label: '分段 02',
          title: '工作量固定时如何换人数？',
          paragraphs: [
            '同效率下，6 人工作 10 天需要 60 人天。若先由 6 人工作 4 天，剩 36 人天，改为 9 人后再做 4 天，共 8 天。',
          ],
          takeaway: '==人数改变时先扣除已完成的工作量，再计算余下用时。==',
        },
      ],
    },
    memory: ['正比例 $y/x=k$，反比例 $xy=k$，均需明确哪些条件保持不变。'],
    pitfalls: ['把同向变化当作正比例，把反向变化当作反比例。'],
  },
  {
    code: '213010',
    title: '长度、面积、体积比',
    summary: '先确认哪些方向按同一倍率变化，再决定面积比和体积比用几次幂。',
    conceptFlow: {
      eyebrow: '长度、面积、体积比',
      title: '底边扩大两倍，面积一定变为四倍吗？',
      lead: '三角形面积为 $bh/2$。底边乘 2，若高不变，面积只乘 2。若高也乘 2，面积才乘 4。',
      observations: [
        {
          title: '相似图形',
          text: '对应长度均乘正数 $k$，面积乘 $k^2$，相似立体的体积乘 $k^3$。',
        },
        {
          title: '固定高度',
          text: '柱体底面积乘 $k^2$ 而高度不变，体积只乘 $k^2$。',
        },
      ],
      visualPrompt: '对照长方体的三个方向，数一数实际放大了几次。',
      steps: [
        {
          label: '反推 01',
          title: '用长度比连接面积和体积',
          paragraphs: [
            '相似立体的体积比为 $8:27$，开立方得到对应长度比 $2:3$，再平方得表面积比 $4:9$。这一步依赖于三个方向共享同一长度比。',
          ],
          takeaway: '==面积或体积之比不能单独证明相似。==',
        },
        {
          label: '比较 02',
          title: '面积与体积的比值如何变化？',
          paragraphs: [
            '相似立体放大 $k$ 倍后，表面积与体积之比变为原来的 $k^2/k^3=1/k$。总表面积随放大增加，单位体积对应的表面积却减少。',
          ],
          takeaway: '==比较比值时，要将分子和分母各自的倍率相除。==',
        },
      ],
    },
    memory: ['相似时，长度、面积、体积倍率依次为 $k,k^2,k^3$。'],
    pitfalls: ['仅凭一个方向的长度比就直接平方或立方。'],
  },
  {
    code: '213011',
    title: '增长、衰减与迭代',
    summary: '区分每轮乘固定倍率和额外增加固定量的过程，用临界前后两项验证最小次数。',
    conceptFlow: {
      eyebrow: '增长、衰减与迭代',
      title: '每轮增加固定量后，还能按同一倍率计算吗？',
      lead: '设 $u_0=20$，每轮保留原值的 $80\\%$，再加 6，即 $u_{n+1}=0.8u_n+6$。原数列的相邻项比值不固定。',
      observations: [
        {
          title: '不动点',
          text: '若 $L=0.8L+6$，则 $L=30$。从 30 出发，下一轮仍为 30。',
        },
        {
          title: '差值',
          text: '两式相减得 $30-u_{n+1}=0.8(30-u_n)$。每轮缩小为原来八成的是到 30 的差。',
        },
      ],
      visualPrompt: '比较数值列与差值列中相邻两项的比。',
      steps: [
        {
          label: '倍率 01',
          title: '复合增长与衰减',
          paragraphs: [
            '若每轮只乘固定倍率 $q$，从 $u_0$ 出发，$n$ 轮后为 $u_0q^n$。本例改用差值后得 $30-u_n=10(0.8)^n$，所以数值逐渐接近 30。',
          ],
          takeaway: '==从第 0 项到第 $n$ 项恰好进行了 $n$ 次更新。==',
        },
        {
          label: '门槛 02',
          title: '首次超过和首次达到不同',
          paragraphs: [
            '若 $u_n>24$，则差值要小于 6。第 2 轮差为 6.4，第 3 轮差为 5.12。差值始终递减，所以第 3 轮首次超过 24。',
          ],
          takeaway: '==严格不等式下，恰好相等仍须再检查下一轮。==',
        },
      ],
    },
    memory: ['遇到固定加项，先尝试找到更新后保持不变的值。'],
    pitfalls: ['把期初数量算作已经完成一次迭代。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaRatio: KnowledgeLesson = {
  code: '213000',
  partial: false,
  title: 'Ratio and proportion · 比与比例',
  subtitle: '比较基准、比例模型与迭代',
  intro: '从一份的实际含义出发，确定变化前后的参照量，判断比例关系何时成立。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-ratio',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaRatioFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '比与比例的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '比较基准、比例模型与迭代。',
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
