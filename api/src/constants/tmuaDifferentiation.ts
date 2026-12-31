// TMUA 微分学习页的精选真题与独立自测。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaDifferentiationSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2018-P1-Q011": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q011",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 11,
    "reason": "把切点横坐标与法线斜率联系起来。"
  },
  "TMUA_2023_P2_Q19": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q19",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 19,
    "reason": "用具体多项式逐一验证存在性。"
  },
  "QB-TMUA-MATHEMATICS2-DE66D96C8D24": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-DE66D96C8D24",
    "reason": "辨认切线斜率对应的差商极限。"
  },
  "TMUA-2017-P2-Q001": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P2-Q001",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 1,
    "reason": "先展开平方，再把每一项单独写成幂。"
  },
  "TMUA_2022_P1_Q03": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q03",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 3,
    "reason": "把二阶导数为常数转成二次式，再使用端点与积分条件。"
  },
  "TMUA-STARLIGHT-R4-DIRECT-006": {
    "kind": "bank",
    "questionCode": "TMUA-STARLIGHT-R4-DIRECT-006",
    "reason": "展开负整数幂后求二阶导数。"
  },
  "TMUA_2022_P2_Q01": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q01",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 1,
    "reason": "先看导数中还有哪些因子能为零。"
  },
  "TMUA_2023_P1_Q14": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P1_Q14",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 14,
    "reason": "由驻点高度给出参数范围，并检查边界。"
  },
  "TMUA-REMAINING-R4-DIRECT-006": {
    "kind": "bank",
    "questionCode": "TMUA-REMAINING-R4-DIRECT-006",
    "reason": "比较区间端点与内部驻点的函数值。"
  }
};
export const tmuaDifferentiationSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "226001": {
    "title": "切线斜率的等价表述",
    "selection": tmuaDifferentiationSources["QB-TMUA-MATHEMATICS2-DE66D96C8D24"]!
  },
  "226002": {
    "title": "负整数幂的二阶导数",
    "selection": tmuaDifferentiationSources["TMUA-STARLIGHT-R4-DIRECT-006"]!
  },
  "226003": {
    "title": "闭区间上的最大值",
    "selection": tmuaDifferentiationSources["TMUA-REMAINING-R4-DIRECT-006"]!
  }
};
