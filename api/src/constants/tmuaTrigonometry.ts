// TMUA 三角学习页的精选真题与独立自测。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaTrigonometrySources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2018-P2-Q014": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q014",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 14,
    "reason": "数射线上到定点距离为 p 的可行顶点。"
  },
  "TMUA-2017-P1-Q020": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P1-Q020",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 20,
    "reason": "从三角形存在条件得到参数的另一侧界限。"
  },
  "QB-TMUA-TMUA-MATHS2-EDE79BA58A82": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-EDE79BA58A82",
    "reason": "用钝角条件选取可行的第三边。"
  },
  "TMUA-2020-P2-Q009": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q009",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 9,
    "reason": "把计算器的输入单位与函数定义中的数值区分开。"
  },
  "QB-TMUA-MATHEMATICS2-8DE175BEDE68": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-8DE175BEDE68",
    "reason": "从扇形周长反求弧度数。"
  },
  "TMUA-2020-P2-Q002": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q002",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 2,
    "reason": "用题设给出的半周缩小象限范围。"
  },
  "TMUA_2023_P1_Q08": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P1_Q08",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 8,
    "reason": "用同一条高，把面积比化成底边比。"
  },
  "TMUA-REMAINING-R4-DIRECT-003": {
    "kind": "bank",
    "questionCode": "TMUA-REMAINING-R4-DIRECT-003",
    "reason": "先定象限，再处理半周变号。"
  },
  "TMUA-2018-P1-Q018": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q018",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 18,
    "reason": "把对称条件写成相位方程，允许负整数。"
  },
  "TMUA-2019-P1-Q019": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P1-Q019",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 19,
    "reason": "用半周变号让每四项抵消。"
  },
  "QB-TMUA-TMUA-MATHS2-D54AB19A1A63": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-D54AB19A1A63",
    "reason": "用交点检查相切处的计数。"
  },
  "TMUA-2018-P1-Q020": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q020",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 20,
    "reason": "用互余角将每一对的和化为 1。"
  },
  "TMUA_2021_P1_Q06": {
    "kind": "annual",
    "questionCode": "TMUA_2021_P1_Q06",
    "year": 2021,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 6,
    "reason": "先证明约去的因子始终非零。"
  },
  "QB-TMUA-MATHEMATICS2-4FA3089EEAC1": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-4FA3089EEAC1",
    "reason": "保留分母限制，使用平方和。"
  },
  "TMUA_2022_P1_Q01": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q01",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 1,
    "reason": "先筛选平方值，再返回闭区间。"
  },
  "TMUA_2023_P2_Q12": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q12",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 12,
    "reason": "保留公共因子，检查新分支是否增加不同解。"
  },
  "TMUA-REMAINING-R4-DIRECT-010": {
    "kind": "bank",
    "questionCode": "TMUA-REMAINING-R4-DIRECT-010",
    "reason": "换元后筛选范围内的根。"
  }
};
export const tmuaTrigonometrySelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "224001": {
    "title": "钝角与第三边",
    "selection": tmuaTrigonometrySources["QB-TMUA-TMUA-MATHS2-EDE79BA58A82"]!
  },
  "224002": {
    "title": "扇形的圆心角",
    "selection": tmuaTrigonometrySources["QB-TMUA-MATHEMATICS2-8DE175BEDE68"]!
  },
  "224003": {
    "title": "第四象限与平移角",
    "selection": tmuaTrigonometrySources["TMUA-REMAINING-R4-DIRECT-003"]!
  },
  "224004": {
    "title": "两条曲线的公共点",
    "selection": tmuaTrigonometrySources["QB-TMUA-TMUA-MATHS2-D54AB19A1A63"]!
  },
  "224005": {
    "title": "平方和与约分",
    "selection": tmuaTrigonometrySources["QB-TMUA-MATHEMATICS2-4FA3089EEAC1"]!
  },
  "224006": {
    "title": "绝对值方程的解数",
    "selection": tmuaTrigonometrySources["TMUA-REMAINING-R4-DIRECT-010"]!
  }
};
