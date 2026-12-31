// TMUA 指数与对数学习页的精选真题与独立自测。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaLogarithmsSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2019-P1-Q013": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P1-Q013",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 13,
    "reason": "把正弦的范围传递给换元后的变量。"
  },
  "TMUA_2021_P2_Q14": {
    "kind": "annual",
    "questionCode": "TMUA_2021_P2_Q14",
    "year": 2021,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 14,
    "reason": "消去对数项，再验证必要条件是否充分。"
  },
  "QB-TMUA-TMUA-MATHS2-F4375693BFC7": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-F4375693BFC7",
    "reason": "用指数的正值范围检验解数推理。"
  },
  "TMUA-2019-P2-Q015": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P2-Q015",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 15,
    "reason": "观察前两式中 a 与 c 的指数同时翻倍。"
  },
  "TMUA_2022_P2_Q15": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P2_Q15",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 15,
    "reason": "观察底数、真数依次为 x、y、z、x。"
  },
  "TMUA-STARLIGHT-R4-DIRECT-008": {
    "kind": "bank",
    "questionCode": "TMUA-STARLIGHT-R4-DIRECT-008",
    "reason": "换底后用互为倒数的对数化简乘积。"
  },
  "TMUA_2023_P1_Q07": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P1_Q07",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 7,
    "reason": "把比例转成关于同一个指数项的二次方程。"
  },
  "TMUA_2023_P2_Q06": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q06",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 6,
    "reason": "分清等价变形、一一对应换元和平方增根。"
  },
  "TMUA-DIRECT-R12-P2-Q007": {
    "kind": "bank",
    "questionCode": "TMUA-DIRECT-R12-P2-Q007",
    "reason": "对两种指数项换元，利用平方差解联立方程。"
  }
};
export const tmuaLogarithmsSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "225001": {
    "title": "指数值域与二次方程的根",
    "selection": tmuaLogarithmsSources["QB-TMUA-TMUA-MATHS2-F4375693BFC7"]!
  },
  "225002": {
    "title": "换底与指数乘积",
    "selection": tmuaLogarithmsSources["TMUA-STARLIGHT-R4-DIRECT-008"]!
  },
  "225003": {
    "title": "指数联立与平方差",
    "selection": tmuaLogarithmsSources["TMUA-DIRECT-R12-P2-Q007"]!
  }
};
