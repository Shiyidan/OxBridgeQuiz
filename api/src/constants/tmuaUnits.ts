// TMUA 数学1 单位章节的例题与自测来源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaUnitsSources: Record<string, MathematicsLearningSelection> = {
  "QB-TMUA-MATHEMATICS1-4D386F891D45": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-4D386F891D45",
    "reason": "平方要作用于整个速度单位。"
  },
  "TMUA-2018-P2-Q003": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q003",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 3,
    "reason": "从两段用时判断反例，无须逐项计算全程速率。"
  },
  "QB-TMUA-MATHEMATICS1-C6C2948D9AE5": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-C6C2948D9AE5",
    "reason": "把不同单位下的两个整数写成同一参数的倍数。"
  },
  "QB-TMUA-MATHEMATICS1-5A5FEFAD9B7E": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-5A5FEFAD9B7E",
    "reason": "同时换算长度和时间单位。"
  },
  "QB-TMUA-MATHEMATICS1-ABF46A52260C": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-ABF46A52260C",
    "reason": "将流量与时间相乘，再把升换成立方米。"
  }
};
export const tmuaUnitsSelfChecks = {
  "211001": { title: "传送速率的复合单位", selection: tmuaUnitsSources["QB-TMUA-MATHEMATICS1-5A5FEFAD9B7E"]! },
  "211002": { title: "流量、时间与体积换算", selection: tmuaUnitsSources["QB-TMUA-MATHEMATICS1-ABF46A52260C"]! },
};
