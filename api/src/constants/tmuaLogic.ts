// TMUA 逻辑与证明 论证逻辑例题与独立自测题源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaLogicSources: Record<string, MathematicsLearningSelection> = {
  "QB-TMUA-TMUA-LOGICPROOF-1D9113E68538": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-1D9113E68538",
    "reason": "用逆否命题判断整除性"
  },
  "TMUA_2023_P2_Q09": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q09",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 9,
    "reason": "先用内角和证明一个方向，再判断另外两个命题。"
  },
  "TMUA-2018-P2-Q006": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q006",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 6,
    "reason": "检验反例时，两个“所有实数”的处理不同。"
  },
  "QB-TMUA-TMUA-LOGICPROOF-8EE6A5BA53BB": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-8EE6A5BA53BB",
    "reason": "比较平方与立方不等式的条件方向"
  },
  "TMUA_2022_P2_Q06": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q06",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 6,
    "reason": "检验逆向时允许列表中出现相同的整数。"
  },
  "TMUA_2023_P2_Q05": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q05",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 5,
    "reason": "每一步都保留完整解集，才能同时得到两向结论。"
  },
  "QB-TMUA-TMUA-LOGICPROOF-D5B6B9A47A74": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-D5B6B9A47A74",
    "reason": "映射中每个元素有几个原像"
  },
  "TMUA_2022_P2_Q10": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q10",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 10,
    "reason": "区分任意配对、随输入选择和固定一个数。"
  },
  "TMUA_2022_P2_Q13": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q13",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 13,
    "reason": "把存在性问题化成系数能否为零。"
  },
  "QB-TMUA-LOGICPROOF-2805D9F3C760": {
    "kind": "bank",
    "questionCode": "QB-TMUA-LOGICPROOF-2805D9F3C760",
    "reason": "否定带有两个量词的不等式"
  },
  "TMUA-2018-P2-Q012": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q012",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 12,
    "reason": "保持变量顺序和正整数范围，依次否定量词与内部判断。"
  },
  "TMUA_2023_P2_Q11": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q11",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 11,
    "reason": "辨认等价改写与逆命题。"
  }
};
export const tmuaLogicSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "231001": {
    "title": "用逆否命题判断整除性",
    "selection": tmuaLogicSources["QB-TMUA-TMUA-LOGICPROOF-1D9113E68538"]!
  },
  "231002": {
    "title": "比较平方与立方不等式的条件方向",
    "selection": tmuaLogicSources["QB-TMUA-TMUA-LOGICPROOF-8EE6A5BA53BB"]!
  },
  "231003": {
    "title": "映射中每个元素有几个原像",
    "selection": tmuaLogicSources["QB-TMUA-TMUA-LOGICPROOF-D5B6B9A47A74"]!
  },
  "231004": {
    "title": "否定带有两个量词的不等式",
    "selection": tmuaLogicSources["QB-TMUA-LOGICPROOF-2805D9F3C760"]!
  }
};
