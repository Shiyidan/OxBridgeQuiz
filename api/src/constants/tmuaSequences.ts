// TMUA 数列与级数学习页的年度例题与独立自测题源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";

export const tmuaSequencesSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2017-P1-Q011": {
    kind: "annual",
    questionCode: "TMUA-2017-P1-Q011",
    year: 2017,
    exam: "TMUA",
    paper: "paper1",
    questionNumber: 11,
    reason: "根据递推值回到首项确定周期，再用项号定位。",
  },
  "TMUA_2023_P2_Q16": {
    kind: "annual",
    questionCode: "TMUA_2023_P2_Q16",
    year: 2023,
    exam: "TMUA",
    paper: "paper2",
    questionNumber: 16,
    reason: "区分递推中始终保留的公因数与可能增大的最大公因数。",
  },
  "TMUA-2018-P1-Q002": {
    kind: "annual",
    questionCode: "TMUA-2018-P1-Q002",
    year: 2018,
    exam: "TMUA",
    paper: "paper1",
    questionNumber: 2,
    reason: "消去公共的前五项，用剩余三项的中项求首项与公差的关系。",
  },
  "TMUA-2020-P2-Q014": {
    kind: "annual",
    questionCode: "TMUA-2020-P2-Q014",
    year: 2020,
    exam: "TMUA",
    paper: "paper2",
    questionNumber: 14,
    reason: "从两段部分和相等反求项数，用正整数限制检验充分性与必要性。",
  },
  "TMUA_2022_P1_Q08": {
    kind: "annual",
    questionCode: "TMUA_2022_P1_Q08",
    year: 2022,
    exam: "TMUA",
    paper: "paper1",
    questionNumber: 8,
    reason: "把第 21 至 30 项与前十项逐项对应，确定最小倍率。",
  },
  "TMUA_2023_P1_Q04": {
    kind: "annual",
    questionCode: "TMUA_2023_P1_Q04",
    year: 2023,
    exam: "TMUA",
    paper: "paper1",
    questionNumber: 4,
    reason: "从正弦值的交替符号识别负公比，检查收敛后求和。",
  },
  "TMUA-2018-P1-Q007": {
    kind: "annual",
    questionCode: "TMUA-2018-P1-Q007",
    year: 2018,
    exam: "TMUA",
    paper: "paper1",
    questionNumber: 7,
    reason: "分别确定两个展开式中产生六次项的选取次数，再比较系数。",
  },
  "TMUA_2022_P2_Q02": {
    kind: "annual",
    questionCode: "TMUA_2022_P2_Q02",
    year: 2022,
    exam: "TMUA",
    paper: "paper2",
    questionNumber: 2,
    reason: "按指数和配对，用二项式系数和计算乘积中的五次项系数。",
  },
  "TMUA-STARLIGHT-R4-DIRECT-030": {
    kind: "bank",
    questionCode: "TMUA-STARLIGHT-R4-DIRECT-030",
    reason: "通过连续两项同时重复确认周期，定位远项。",
  },
  "QB-TMUA-MATHEMATICS2-5BA7662DFB7D": {
    kind: "bank",
    questionCode: "QB-TMUA-MATHEMATICS2-5BA7662DFB7D",
    reason: "检验给定条件能否保证前二十项和为零，再判断逆命题。",
  },
  "TMUA-REMAINING-R4-DIRECT-016": {
    kind: "bank",
    questionCode: "TMUA-REMAINING-R4-DIRECT-016",
    reason: "将收敛条件与无穷和的不等式取交集，再按整数个数计算概率。",
  },
  "QB-TMUA-MATHEMATICS2-61AFA239F35C": {
    kind: "bank",
    questionCode: "QB-TMUA-MATHEMATICS2-61AFA239F35C",
    reason: "枚举乘积中所有产生四次项的组合并保留符号。",
  },
};

export const tmuaSequencesSelfChecks: Record<
  string,
  { title: string; selection: MathematicsLearningSelection }
> = {
  "222001": {
    title: "两项递推的周期与项号",
    selection: tmuaSequencesSources["TMUA-STARLIGHT-R4-DIRECT-030"]!,
  },
  "222002": {
    title: "前二十项和为零的充分条件",
    selection: tmuaSequencesSources["QB-TMUA-MATHEMATICS2-5BA7662DFB7D"]!,
  },
  "222003": {
    title: "无穷和的取值与概率",
    selection: tmuaSequencesSources["TMUA-REMAINING-R4-DIRECT-016"]!,
  },
  "222004": {
    title: "两个展开式乘积的指定项系数",
    selection: tmuaSequencesSources["QB-TMUA-MATHEMATICS2-61AFA239F35C"]!,
  },
};
