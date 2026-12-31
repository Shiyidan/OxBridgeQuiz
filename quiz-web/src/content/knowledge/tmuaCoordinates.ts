// TMUA 坐标几何讲义，按考纲节点组织推导、图解与速记。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaCoordinateFocus } from './tmuaCoordinateFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '223001',
    title: '直线',
    summary: '从已知点和方向写直线。遇到对称、等距或直角，先找能确定方向的那条线。',
    conceptFlow: {
      eyebrow: '直线',
      title: '为什么到两点等距的点落在一条直线上？',
      lead: '固定 $A(-2,-1)$ 和 $B(2,1)$。若 $P(x,y)$ 到两点等距，把距离平方展开，二次项会相消。',
      visualPrompt: '沿虚线移动 P，比较两段距离。即使 P 离中点越来越远，两个距离仍相等。',
      observations: [
        {
          title: '等距条件',
          text: '$(x+2)^2+(y+1)^2=(x-2)^2+(y-1)^2$，整理得 $2x+y=0$。',
        },
        {
          title: '几何检验',
          text: '线段 $AB$ 的中点是原点，斜率为 $1/2$。所得直线过原点且斜率为 $-2$，正好垂直平分 $AB$。',
        },
      ],
      steps: [
        {
          label: '方向 01',
          title: '从两点写直线，何时不能除以横坐标差？',
          paragraphs: [
            '设两点的坐标差为 $\\Delta x, \\Delta y$。当 $\\Delta x\\ne0$ 时，斜率 $m=\\Delta y/\\Delta x$，过 $(x_0,y_0)$ 的直线可写为 $y-y_0=m(x-x_0)$。',
            '若含参数，先用不需要除法的形式 $\\Delta x(y-y_0)=\\Delta y(x-x_0)$。例如过 $(1,2)$ 和 $(1+t,5)$ 的直线满足 $t(y-2)=3(x-1)$，取 $t=0$ 仍得 $x=1$。',
          ],
          takeaway: '==两点须不同。竖直线写成 $x=c$，水平线写成 $y=c$。==',
        },
        {
          label: '垂直 02',
          title: '一般式怎样直接给出垂线？',
          paragraphs: [
            '在 $Ax+By=C$ 中，沿原直线移动 $(B,-A)$，左边不变。与它垂直的方向是 $(A,B)$。',
            '所以过 $(p,q)$ 的垂线为 $B(x-p)-A(y-q)=0$。例如 $2x+3y=7$ 的垂线可写成 $3x-2y=k$，再代点求 $k$。',
          ],
          takeaway: '==两条斜率都存在时，平行方向斜率相同，垂直方向满足 $m_1m_2=-1$。==',
        },
        {
          label: '对称 03',
          title: '怎样验证一个点是镜像？',
          paragraphs: [
            '设 $P$ 关于直线 $l$ 的对称点为 $Q$。若 $P$ 不在 $l$ 上，则 $PQ\\perp l$，且 $PQ$ 的中点在 $l$ 上。',
            '例如把 $(1,1)$ 关于 $x+y=4$ 反射。垂线为 $y=x$，垂足 $M=(2,2)$，由 $Q=2M-P$ 得 $(3,3)$。',
          ],
          takeaway: '==反求对称点时，垂足只走到一半。==',
        },
      ],
    },
    memory: ['点斜式先看斜率是否存在。', '等距找中垂线，反射找垂足和中点。'],
    pitfalls: [
      '把竖直线的斜率写成零。',
      '只验证经过中点就断言是垂直平分线。',
      '两直线斜率相同，还需检查是否重合。',
    ],
  },
  {
    code: '223002',
    title: '圆的坐标几何',
    summary: '配方读出圆心与半径平方，再用距离判断交点个数和参数范围。',
    conceptFlow: {
      eyebrow: '圆的坐标几何',
      title: '直线平移时，两个交点在哪里合并？',
      lead: '圆 $x^2+y^2=4$ 与直线 $y=t$ 联立，得到 $x^2=4-t^2$。右边的符号决定实数解的个数。',
      visualPrompt: '改变 t，观察两个交点怎样靠拢。直线移到圆心下方时，距离仍取非负值。',
      observations: [
        {
          title: '从方程看',
          text: '当 $|t|<2$ 时，$x=\\pm\\sqrt{4-t^2}$。当 $|t|=2$ 时，两根合并为 $x=0$。',
        },
        {
          title: '从距离看',
          text: '圆心到直线的距离为 $|t|$。距离等于半径时相切，大于半径时没有公共点。',
        },
      ],
      steps: [
        {
          label: '配方 01',
          title: '参数方程何时真的表示一个圆？',
          paragraphs: [
            '将 $x^2+y^2+2fx+2gy+h=0$ 的两个一次项分别配成平方。',
            '$$(x+f)^2+(y+g)^2=f^2+g^2-h.$$',
            '圆心为 $(-f,-g)$。若右边为零，只有圆心一个解；小于零则没有实点。若二次项有公共系数，除以前先检查它是否为零。',
          ],
          takeaway: '==表示非退化圆必须满足 $f^2+g^2-h>0$。==',
        },
        {
          label: '相切 02',
          title: '任意直线怎样与圆比较？',
          paragraphs: [
            '设圆心 $(a,b)$，直线 $Ax+By+C=0$。沿垂直方向 $(A,B)$ 投影，圆心到直线的距离为 $d=|Aa+Bb+C|/\\sqrt{A^2+B^2}$。',
            '比较 $d^2$ 和 $r^2$ 可省去开方。若直线为 $x=k$，直接比较 $|k-a|$ 与 $r$。',
          ],
          takeaway: '==在圆上只有一个交点时，垂足就是切点。==',
        },
        {
          label: '两圆 03',
          title: '内切与外切怎样区分？',
          paragraphs: [
            '设圆心距为 $d$，半径为 $R\\ge r>0$。两圆心与交点能组成非退化三角形，等价于 $R-r<d<R+r$。',
            '外切时 $d=R+r$，内切时 $d=R-r>0$。例如半径为 5 和 2，两圆相切时圆心距可以是 7 或 3。',
          ],
          takeaway: '==若 $d=0$ 且 $R=r$，两圆重合，有无穷多个公共点。==',
        },
      ],
    },
    memory: [
      '配方后右端是半径平方，必须为正。',
      '两圆有两个交点时，半径差的绝对值小于圆心距，圆心距小于半径和。',
    ],
    pitfalls: [
      '把配方括号中的常数直接当作圆心坐标。',
      '把半径为零的参数端点计入答案。',
      '两圆相切只列外切，漏掉内切。',
    ],
  },
  {
    code: '223003',
    title: '圆性质',
    summary: '连接圆心、切点与弦中点，把圆中的长度和极值问题转化为直角三角形问题。',
    conceptFlow: {
      eyebrow: '圆性质',
      title: '同一个圆中，哪条弦最长？',
      lead: '设 $AB$ 是半径为 $r$ 的圆的一条弦，$M$ 为弦的中点。两条半径相等，故非直径弦的中线 $OM$ 也是高。',
      visualPrompt: '比较不同高度的弦。弦与圆心相距相同时，移到圆心另一侧会改变长度吗？',
      observations: [
        {
          title: '求半弦',
          text: '记 $OM=d$。由勾股定理，$AM^2=r^2-d^2$，于是 $AB=2\\sqrt{r^2-d^2}$。',
        },
        {
          title: '找最大值',
          text: '当 $d=0$ 时弦经过圆心，弦长等于直径 $2r$。距离越大，弦越短。',
        },
      ],
      steps: [
        {
          label: '切线 01',
          title: '已知切点与只知道圆外一点，分别怎样入手？',
          paragraphs: [
            '设圆心为 $O(a,b)$，切点为 $T(u,v)$。切线垂直于半径 $OT$，过 $T$ 的切线方程为',
            '$$(u-a)(x-u)+(v-b)(y-v)=0.$$',
            '若只给圆外点 $P$，切点还未知。连接 $OP$ 和 $OT$，得到 $PT^2=OP^2-r^2$，所以同一外点引出的两段切线等长。',
          ],
          takeaway: '==代入切点公式前，先验证该点在圆上。==',
        },
        {
          label: '直径 02',
          title: '用直角找轨迹',
          paragraphs: [
            '若 $AB$ 是直径，圆上异于端点的 $P$ 满足 $\\angle APB=90^\\circ$。反过来，若 $PA\\perp PB$，则 $P$ 在以 $AB$ 为直径的圆上。',
            '例如 $A(0,0)$、$B(4,0)$，中点为 $(2,0)$，故轨迹满足 $(x-2)^2+y^2=4$。',
          ],
          takeaway: '==若题目要求角有定义，轨迹要去掉两个端点。==',
        },
        {
          label: '割线 03',
          title: '从同一外点量起，哪些长度相乘？',
          paragraphs: [
            '从外点 $P$ 作两条割线，依次经过 $A,B$ 和 $C,D$。$\\angle PDA$ 与 $\\angle PBC$ 同对弧 $AC$，又有公共角 $P$，故 $\\triangle PAD\\sim\\triangle PCB$。',
            '于是 $PA/PC=PD/PB$，即 $PA\\cdot PB=PC\\cdot PD$。若一条线改为切线，切弦角定理同样给出 $PT^2=PA\\cdot PB$。',
          ],
          takeaway: '==相乘的是外段与全长。若只给弦长，先算 $PB=PA+AB$。==',
        },
      ],
    },
    memory: ['圆心到弦的垂线平分弦。', '切点连半径，直角对直径，割线乘积从同一外点量起。'],
    pitfalls: [
      '将半弦长误当成整条弦长。',
      '给定弦作底时，只比较同侧的高，漏掉圆心另一侧的最远点。',
      '把圆外点当作切点代入切线方程。',
    ],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaCoordinates: KnowledgeLesson = {
  code: '223000',
  partial: false,
  title: 'Coordinate geometry · 坐标几何',
  subtitle: '直线、圆的坐标几何与圆性质',
  intro: '把等距、垂直与相切写成坐标条件，再用图形检验方程给出的解。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-coordinates',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaCoordinateFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '坐标几何的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '直线、圆与相切条件。',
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
