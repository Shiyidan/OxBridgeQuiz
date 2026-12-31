// TMUA 积分学习页的精选真题与独立自测。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaIntegrationSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2020-P1-Q014": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P1-Q014",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 14,
    "reason": "两曲线交换上下位置，带符号积分会相消。"
  },
  "TMUA-2019-P1-Q010": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P1-Q010",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 10,
    "reason": "区分改变表达式和改变积分符号的两个位置。"
  },
  "QB-TMUA-TMUA-MATHS2-4DA57B542042": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-4DA57B542042",
    "reason": "在横轴两侧分别求正面积。"
  },
  "TMUA-2018-P1-Q001": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q001",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 1,
    "reason": "把根式分母写成一个幂。"
  },
  "TMUA-2017-P1-Q017": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P1-Q017",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 17,
    "reason": "先固定 n 对 x 积分，再处理严格不等式。"
  },
  "QB-TMUA-TMUA-MATHS2-A5548FE9EFAB": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-A5548FE9EFAB",
    "reason": "由求导检验括号内一次项的系数。"
  },
  "TMUA-2020-P2-Q016": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q016",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 16,
    "reason": "把分拆、定理应用和后续运算逐行分开检查。"
  },
  "QB-TMUA-TMUA-MATHS2-9416FB342AF4": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-9416FB342AF4",
    "reason": "由导数积分求函数值的变化。"
  },
  "TMUA-2019-P1-Q016": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P1-Q016",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 16,
    "reason": "把两个相邻区间的积分分别记为未知数。"
  },
  "TMUA-2020-P2-Q013": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q013",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 13,
    "reason": "比较两个区间时先消去公共部分。"
  },
  "QB-TMUA-TMUA-MATHS2-6F9B8FBEA515": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-6F9B8FBEA515",
    "reason": "先补齐区间，再合并常数倍。"
  },
  "TMUA_2023_P1_Q10": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P1_Q10",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 10,
    "reason": "将几何精确值和数值近似分开求。"
  },
  "TMUA-2019-P2-Q013": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P2-Q013",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 13,
    "reason": "分别比较采样点与真实积分。"
  },
  "TMUA-REMAINING-R4-DIRECT-012": {
    "kind": "bank",
    "questionCode": "TMUA-REMAINING-R4-DIRECT-012",
    "reason": "比较梯形近似与二次函数的真实积分。"
  },
  "TMUA-2019-P1-Q012": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P1-Q012",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 12,
    "reason": "用平方差化简，再直接计算增量。"
  },
  "TMUA_2023_P1_Q19": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P1_Q19",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 19,
    "reason": "负半轴上先还原绝对值的符号。"
  },
  "QB-TMUA-MATHEMATICS2-F2D6299A6992": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-F2D6299A6992",
    "reason": "用给定初值还原函数。"
  }
};
export const tmuaIntegrationSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "227001": {
    "title": "曲线与横轴围成的总面积",
    "selection": tmuaIntegrationSources["QB-TMUA-TMUA-MATHS2-4DA57B542042"]!
  },
  "227002": {
    "title": "复合幂的系数",
    "selection": tmuaIntegrationSources["QB-TMUA-TMUA-MATHS2-A5548FE9EFAB"]!
  },
  "227003": {
    "title": "由导数求端点值",
    "selection": tmuaIntegrationSources["QB-TMUA-TMUA-MATHS2-9416FB342AF4"]!
  },
  "227004": {
    "title": "相邻区间与线性组合",
    "selection": tmuaIntegrationSources["QB-TMUA-TMUA-MATHS2-6F9B8FBEA515"]!
  },
  "227005": {
    "title": "二次函数的梯形误差",
    "selection": tmuaIntegrationSources["TMUA-REMAINING-R4-DIRECT-012"]!
  },
  "227006": {
    "title": "由变化率和初值求终值",
    "selection": tmuaIntegrationSources["QB-TMUA-MATHEMATICS2-F2D6299A6992"]!
  }
};
