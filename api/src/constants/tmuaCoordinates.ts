// TMUA 坐标几何学习页的精选真题与独立自测。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaCoordinatesSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2017-P1-Q003": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P1-Q003",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 3,
    "reason": "先确定轴上的底边，避免计算两条斜边。"
  },
  "TMUA_2021_P2_Q02": {
    "kind": "annual",
    "questionCode": "TMUA_2021_P2_Q02",
    "year": 2021,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 2,
    "reason": "正方形对角线互相垂直平分，能直接得到一点和方向。"
  },
  "TMUA-STARLIGHT-R4-DIRECT-032": {
    "kind": "bank",
    "questionCode": "TMUA-STARLIGHT-R4-DIRECT-032",
    "reason": "用垂线和中点确定轴对称点。"
  },
  "TMUA_2022_P1_Q02": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q02",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 2,
    "reason": "配方后检查半径平方的符号。"
  },
  "TMUA_2022_P2_Q04": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q04",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 4,
    "reason": "用距离表达式判断选项所给的信息是否充分。"
  },
  "TMUA-DIRECT-R12-P1-Q006": {
    "kind": "bank",
    "questionCode": "TMUA-DIRECT-R12-P1-Q006",
    "reason": "同时检查内切与外切的参数。"
  },
  "TMUA-2017-P1-Q006": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P1-Q006",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 6,
    "reason": "把切线段看作斜边，用两种底高组合表示同一个面积。"
  },
  "TMUA_2022_P1_Q14": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q14",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 14,
    "reason": "先筛选圆心角，再判断最远点与圆心的位置。"
  },
  "QB-TMUA-MATHEMATICS2-97F635C357A8": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-97F635C357A8",
    "reason": "由两条割线的外段与全长求未知量。"
  }
};
export const tmuaCoordinatesSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "223001": {
    "title": "点关于直线的对称点",
    "selection": tmuaCoordinatesSources["TMUA-STARLIGHT-R4-DIRECT-032"]!
  },
  "223002": {
    "title": "两圆相切的所有参数",
    "selection": tmuaCoordinatesSources["TMUA-DIRECT-R12-P1-Q006"]!
  },
  "223003": {
    "title": "两条割线的长度关系",
    "selection": tmuaCoordinatesSources["QB-TMUA-MATHEMATICS2-97F635C357A8"]!
  }
};
