// TMUA 逻辑与证明 数学证明例题与独立自测题源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaProofSources: Record<string, MathematicsLearningSelection> = {
  "QB-TMUA-TMUA-LOGICPROOF-630C6EF0D197": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-630C6EF0D197",
    "reason": "有理数与无理数运算的反证"
  },
  "TMUA-2019-P2-Q011": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P2-Q011",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 11,
    "reason": "对每条必然断言分别寻找反例。"
  },
  "TMUA-2020-P2-Q004": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q004",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 4,
    "reason": "反例要排除所有允许的加数。"
  },
  "QB-TMUA-TMUA-LOGICPROOF-BE1905D30BCA": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-BE1905D30BCA",
    "reason": "排除零乘积分支"
  },
  "TMUA-2019-P2-Q008": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P2-Q008",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 8,
    "reason": "把每一步使用的符号条件单独写明。"
  },
  "TMUA_2022_P2_Q12": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q12",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 12,
    "reason": "逐层比较指数、函数值和面积。"
  },
  "QB-TMUA-TMUA-LOGICPROOF-BE957D4CF4B6": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-BE957D4CF4B6",
    "reason": "两条数列规则何时首次分开"
  },
  "TMUA_2022_P2_Q03": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q03",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 3,
    "reason": "逐项分清前提失败和结论失败。"
  },
  "TMUA-2019-P2-Q004": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P2-Q004",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 4,
    "reason": "题设还限制了十进制表示中零的个数。"
  },
  "QB-TMUA-LOGICPROOF-F0078AD640CE": {
    "kind": "bank",
    "questionCode": "QB-TMUA-LOGICPROOF-F0078AD640CE",
    "reason": "补全全等三角形证明的两步"
  },
  "TMUA_2022_P2_Q17": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q17",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 17,
    "reason": "沿题设到结论追踪每步真正证明的命题。"
  },
  "QB-TMUA-TMUA-LOGICPROOF-9C48E0AAF0DE": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-LOGICPROOF-9C48E0AAF0DE",
    "reason": "平方差的奇偶与余数限制"
  },
  "TMUA_2022_P2_Q08": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q08",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 8,
    "reason": "检查配对之外的两个特殊元素。"
  },
  "TMUA-2020-P2-Q019": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q019",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 19,
    "reason": "把真假陈述翻成不相邻和覆盖两个要求。"
  }
};
export const tmuaProofSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "232001": {
    "title": "有理数与无理数运算的反证",
    "selection": tmuaProofSources["QB-TMUA-TMUA-LOGICPROOF-630C6EF0D197"]!
  },
  "232002": {
    "title": "排除零乘积分支",
    "selection": tmuaProofSources["QB-TMUA-TMUA-LOGICPROOF-BE1905D30BCA"]!
  },
  "232003": {
    "title": "两条数列规则何时首次分开",
    "selection": tmuaProofSources["QB-TMUA-TMUA-LOGICPROOF-BE957D4CF4B6"]!
  },
  "232004": {
    "title": "补全全等三角形证明的两步",
    "selection": tmuaProofSources["QB-TMUA-LOGICPROOF-F0078AD640CE"]!
  },
  "232005": {
    "title": "平方差的奇偶与余数限制",
    "selection": tmuaProofSources["QB-TMUA-TMUA-LOGICPROOF-9C48E0AAF0DE"]!
  }
};
