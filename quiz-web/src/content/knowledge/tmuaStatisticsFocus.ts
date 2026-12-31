// TMUA 数学1 统计例题拆解，题干来自已发布试题。
import type { KnowledgeExamFocus } from './types'
export const tmuaStatisticsFocus: Record<string, KnowledgeExamFocus> = {
  '216001': {
    goal: '先确定表格中每个数代表什么，再选择合适的总数作分母。',
    examples: [
      {
        title: '两端频数相等能否保证均值大于 2？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-051735CA9A8C',
          why: '用相对于 2 的偏差消去中间一列。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'B，充分但不必要',
        steps: [
          '总偏差为 $-2p+0q+3r$。均值大于 2 等价于 $3r>2p$。',
          '若 $p=r>0$，总偏差为 $r>0$，所以条件充分。',
          '反过来，取 $(p,q,r)=(1,1,2)$，总偏差为 4，却有 $p\\ne r$。因此条件不必要。',
        ],
        takeaway: '一个反例足以否定逆命题。',
      },
    ],
    checklist: ['比较的是人数还是比例？', '分母是组内总人数，还是所有通过者？'],
  },
  '216002': {
    goal: '直方图用面积表示频数，累计频数图用高度差表示区间人数。',
    examples: [
      {
        title: '柱形面积相等与频数相等是否等价？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-966CD8FBF174',
          why: '检查两个方向是否都用同一比例尺。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'A，充要条件',
        steps: [
          '同图中每个柱形面积 $A_i$ 都满足 $A_i=kf_i$，其中 $f_i$ 是频数，$k>0$ 对所有组相同。',
          '两频数相等时，乘以同一个 $k$，面积相等。',
          '两面积相等时，除以同一个 $k$，频数也相等。两个方向都不要求组宽相等。',
        ],
        takeaway: '若比较的是柱高，还需检查组宽。',
      },
    ],
    checklist: ['是否用组宽乘了柱高？', '组宽不同能否直接比较柱高？'],
  },
  '216003': {
    goal: '均值看总和，中位数看排序位置，比较分散程度还要看极差或四分位距。',
    examples: [
      {
        title: '交换两个数后，如何反推组的大小？',
        source: {
          questionCode: 'TMUA-2018-P1-Q017',
          why: '利用两组总和的改变量大小相等。',
          subject: 'tmua',
          kind: 'annual',
        },
        question: '',
        answer: 'A，$65/4$',
        steps: [
          '设两组人数为 $m,n$。第一组总和增加 $(16-15)m=m$，第二组总和减少 $(20-17)n=3n$。',
          '交换不改变合并总和，因此 $m=3n$。',
          '合并均值为 $(15\\times3+20)/4=65/4$。用交换后的均值计算也得到 $(16\\times3+17)/4$。',
        ],
        takeaway: '先求人数比，实际人数无需确定。',
      },
      {
        title: '未知频数怎样决定四分位距？',
        source: {
          questionCode: 'QB-TMUA-TMUA-MATHS1-295696014FB2',
          why: '用总个数与总和还原排序位置。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'C，3',
        steps: [
          '由总个数得 $p+q=8$，由总和得 $p+15+35+7q=88$，解得 $p=3,q=5$。',
          '四个取值的累计频数为 3、8、15、20。按上下半组分别取中位数，第 5、6 个数都是 3，故 $Q_1=3$。',
          '第 15、16 个数分别为 5、7，故 $Q_3=6$，四分位距为 $6-3=3$。',
        ],
        takeaway: '跨越频数组边界时，要分别查两个名次。',
      },
    ],
    checklist: ['改变数据后中间位置是否换了人？', '所选统计量能反映尾部变化吗？'],
  },
  '216004': {
    goal: '散点图先看趋势与离散程度，再判断异常点、估计范围及因果结论是否有依据。',
    examples: [
      {
        title: '改变一个坐标的方向，哪一步首次出错？',
        source: {
          questionCode: 'QB-TMUA-MATHEMATICS1-3D3E7CF2F58A',
          why: '区分平移、正比例缩放和方向反转。',
          subject: 'tmua',
          kind: 'bank',
        },
        question: '',
        answer: 'D，第 III 行',
        steps: [
          '加上常数只平移点云，第 I、II 行成立。',
          '把 $x$ 乘以 $-3$，相当于放大后再左右反射。反射改变相关系数的符号，所以第 III 行首次出错。',
          '新的相关系数为 $+0.7$。旧结果落在允许范围内，只能说明它通过了范围检查。',
        ],
        takeaway: '检查推理链时，指出首次不成立的等价关系。',
      },
    ],
    checklist: ['趋势向上还是向下？', '判断强弱是否只看了斜率？'],
  },
}
