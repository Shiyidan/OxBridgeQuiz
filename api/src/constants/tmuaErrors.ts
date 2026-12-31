// TMUA 逻辑与证明 证明错误识别例题与独立自测题源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaErrorsSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-STARLIGHT-R4-DIRECT-024": {
    "kind": "bank",
    "questionCode": "TMUA-STARLIGHT-R4-DIRECT-024",
    "reason": "除以正弦值时，哪一行漏了解？"
  },
  "TMUA-2020-P2-Q003": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q003",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 3,
    "reason": "逐行辨认第一个失效的等号。"
  },
  "TMUA_2023_P2_Q04": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q04",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 4,
    "reason": "考查分类是否完备，以及分类之后的推断。"
  },
  "QB-TMUA-LOGICPROOF-4C81D2D6C6BC": {
    "kind": "bank",
    "questionCode": "QB-TMUA-LOGICPROOF-4C81D2D6C6BC",
    "reason": "哪些代数推断始终成立？"
  },
  "TMUA-2018-P2-Q013": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q013",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 13,
    "reason": "分清平方下界与原数下界。"
  },
  "TMUA-2018-P2-Q009": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q009",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 9,
    "reason": "比较平方和除法各自的影响。"
  }
};
export const tmuaErrorsSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "233001": {
    "title": "除以正弦值时，哪一行漏了解？",
    "selection": tmuaErrorsSources["TMUA-STARLIGHT-R4-DIRECT-024"]!
  },
  "233002": {
    "title": "哪些代数推断始终成立？",
    "selection": tmuaErrorsSources["QB-TMUA-LOGICPROOF-4C81D2D6C6BC"]!
  }
};
