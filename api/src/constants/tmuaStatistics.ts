// TMUA 数学1 统计例题与独立自测题源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaStatisticsSources: Record<string, MathematicsLearningSelection> = {
  "QB-TMUA-MATHEMATICS1-11118D679D85": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-11118D679D85",
    "reason": "从条形图求两类合计占比"
  },
  "QB-TMUA-MATHEMATICS1-051735CA9A8C": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-051735CA9A8C",
    "reason": "用相对于 2 的偏差消去中间一列。"
  },
  "QB-TMUA-MATHEMATICS1-BCEBB7ED5E1F": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-BCEBB7ED5E1F",
    "reason": "从直方图计算指定区间的比例"
  },
  "QB-TMUA-MATHEMATICS1-966CD8FBF174": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-966CD8FBF174",
    "reason": "检查两个方向是否都用同一比例尺。"
  },
  "QB-TMUA-TMUA-MATHS1-E1099C79FDD9": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS1-E1099C79FDD9",
    "reason": "线性变换后的均值与标准差"
  },
  "TMUA-2018-P1-Q017": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q017",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 17,
    "reason": "利用两组总和的改变量大小相等。"
  },
  "QB-TMUA-TMUA-MATHS1-295696014FB2": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS1-295696014FB2",
    "reason": "用总个数与总和还原排序位置。"
  },
  "QB-TMUA-MATHEMATICS1-30A8F25949B0": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-30A8F25949B0",
    "reason": "辨认偏离负线性趋势的点"
  },
  "QB-TMUA-MATHEMATICS1-3D3E7CF2F58A": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-3D3E7CF2F58A",
    "reason": "区分平移、正比例缩放和方向反转。"
  }
};
export const tmuaStatisticsSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "216001": {
    "title": "从条形图求两类合计占比",
    "selection": tmuaStatisticsSources["QB-TMUA-MATHEMATICS1-11118D679D85"]!
  },
  "216002": {
    "title": "从直方图计算指定区间的比例",
    "selection": tmuaStatisticsSources["QB-TMUA-MATHEMATICS1-BCEBB7ED5E1F"]!
  },
  "216003": {
    "title": "线性变换后的均值与标准差",
    "selection": tmuaStatisticsSources["QB-TMUA-TMUA-MATHS1-E1099C79FDD9"]!
  },
  "216004": {
    "title": "辨认偏离负线性趋势的点",
    "selection": tmuaStatisticsSources["QB-TMUA-MATHEMATICS1-30A8F25949B0"]!
  }
};
