// TMUA 数学1 单位讲义，按考纲组织复合单位和换算推理。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaUnitFocus } from './tmuaUnitFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '211001',
    title: '标准单位与复合单位',
    summary: '从单位读出量之间的关系，再判断公式是否合理、两段速率能否直接平均。',
    conceptFlow: {
      eyebrow: '标准单位与复合单位',
      title: '两段速率能直接取平均吗？',
      lead: '速率的单位 $\\mathrm{km/h}$ 表示每小时行驶的路程。全程平均速率要用总路程除以总时间。',
      visualPrompt: '对照两种行程，观察慢速段占总时间的比例。',
      observations: [
        {
          title: '等时间',
          text: '各走 1 小时，共走 $30+60=90$ 千米，平均速率为 $45\\,\\mathrm{km/h}$。',
        },
        {
          title: '等路程',
          text: '各走 60 千米，分别用时 2 小时和 1 小时，平均速率为 $120/3=40\\,\\mathrm{km/h}$。',
        },
      ],
      steps: [
        {
          label: '读式 01',
          title: '从“每”确定分母',
          paragraphs: [
            '长度、质量、时间可分别用 $\\mathrm{m}$、$\\mathrm{kg}$、$\\mathrm{s}$ 表示。复合单位把这些单位按数量关系组合起来。',
            '例如 $\\mathrm{kg\\,m^{-3}}$ 表示每立方米的质量。已知密度和体积，二者相乘时 $\\mathrm{m^{-3}}$ 与 $\\mathrm{m^3}$ 抵消，剩下 $\\mathrm{kg}$。',
          ],
          takeaway: '==负指数标明相应单位在分母中。==',
        },
        {
          label: '反推 02',
          title: '单位相符能证明公式正确吗？',
          paragraphs: [
            '若 $s=kt^2$，路程用米、时间用秒，则 $k=s/t^2$ 的单位为 $\\mathrm{m\\,s^{-2}}$。若写成 $kt$，结果的单位是速度，不能表示路程。',
            '但 $kt^2$ 和 $2kt^2$ 都有长度单位。只检查单位无法区分这两个式子，数值系数还需由题设确定。',
          ],
          takeaway: '==单位一致是等式成立的必要条件，单凭它不能证明等式成立。==',
        },
        {
          label: '论证 03',
          title: '什么时候可以直接平均？',
          paragraphs: [
            '设两段速率为 $u,v$，用时为 $t_1,t_2>0$。令 $\\frac{ut_1+vt_2}{t_1+t_2}=\\frac{u+v}{2}$，交叉相乘并合并同类项，得到 $(u-v)(t_1-t_2)=0$。',
            '因此两段速率相等或用时相等都可以直接平均。若已知速率不同，等时间就是直接平均的充要条件。',
          ],
          takeaway: '==反驳“总能直接平均”，只需找一组速率和用时都不同的行程。==',
        },
      ],
    },
    memory: ['求单位时，先把未知量单独放在等号一边。', '平均速率按各段用时加权。'],
    pitfalls: ['把单位相同当作两个量数值相等的依据。', '把等路程误当作等时间。'],
  },
  {
    code: '211002',
    title: '单位换算',
    summary: '换算时保留单位，按指数处理长度、面积和体积。若换算前后都要求整数，再用最简比判断。',
    conceptFlow: {
      eyebrow: '单位换算',
      title: '从厘米到米，乘还是除以 100？',
      lead: '同一个长度用米表示，数值变为原来的 $1/100$。若长度单位出现在分母，换算因子也随之取倒数。',
      visualPrompt: '比较同一段电缆的长度和每米费用，检查总价是否保持不变。',
      observations: [
        {
          title: '长度',
          text: '$250\\,\\mathrm{cm}=2.5\\,\\mathrm m$。长度单位变大，表示这段电缆的数值变小。',
        },
        {
          title: '单价',
          text: '每厘米 0.04 元，相当于每米 $0.04\\times100=4$ 元。长度乘以单价，长度单位抵消，剩下元。',
        },
      ],
      steps: [
        {
          label: '幂次 01',
          title: '先写长度等式，再整体乘方',
          paragraphs: [
            '由 $1\\,\\mathrm m=100\\,\\mathrm{cm}$，平方得 $1\\,\\mathrm{m^2}=10^4\\,\\mathrm{cm^2}$，立方得 $1\\,\\mathrm{m^3}=10^6\\,\\mathrm{cm^3}$。',
            '容量与体积可通过 $1\\,\\mathrm L=1\\,\\mathrm{dm^3}$ 联系起来。因为 $1\\,\\mathrm{dm}=0.1\\,\\mathrm m$，所以 $1\\,\\mathrm L=10^{-3}\\,\\mathrm{m^3}$。',
          ],
          takeaway: '==单位上的指数也作用于换算因子。==',
        },
        {
          label: '复合 02',
          title: '分子和分母分别换算',
          paragraphs: [
            '把 $1\\,\\mathrm{km/h}$ 写成 $1000\\,\\mathrm m$ 除以 $3600\\,\\mathrm s$，约分得 $\\frac5{18}\\,\\mathrm{m/s}$。反向换算乘 $18/5$。',
            '若时间单位带平方，换算也要平方。例如每秒速度增加 $1\\,\\mathrm{m/s}$，则一分钟内增加 $60\\,\\mathrm{m/s}$，即 $3600\\,\\mathrm{m/min}$。所以 $1\\,\\mathrm{m/s^2}=3600\\,\\mathrm{m/min^2}$。',
          ],
          takeaway: '==分母单位换算后，再按分母的幂次相除。==',
        },
        {
          label: '整数 03',
          title: '把换算比例写成所有可能的整数对',
          paragraphs: [
            '同一时长用分钟和小时表示，若两种数值都为整数，则分钟数必须是 60 的倍数。一般地，若正整数 $a:b=p:q$ 且 $p,q$ 互质，则 $qa=pb$。',
            '由于 $p$ 与 $q$ 互质，$p$ 必须整除 $a$。写成 $a=pt$ 后代回得 $b=qt$，其中 $t$ 为正整数。反过来每个这样的 $t$ 都符合原比例。',
          ],
          takeaway: '==最简比给出全部整数解，便于比较两个整除条件是否等价。==',
        },
      ],
    },
    memory: [
      '面积和体积分别使用长度换算因子的平方与立方。',
      '从 $\\mathrm{km/h}$ 换到 $\\mathrm{m/s}$ 乘 $5/18$。',
    ],
    pitfalls: ['只换分子，忘记分母中的时间单位。', '未约成最简比就要求倍数为整数，漏掉可行解。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaUnits: KnowledgeLesson = {
  code: '211000',
  partial: false,
  title: 'Units · 单位',
  subtitle: '标准单位、复合单位与换算',
  intro: '由单位还原数量关系，用不变量检查换算，再判断结论成立的条件。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-units',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaUnitFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '单位的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '复合单位与数量关系。',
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
