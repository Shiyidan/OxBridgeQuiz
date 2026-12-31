// TMUA 函数图像学习页的精选真题与独立自测。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaGraphsSources: Record<string, MathematicsLearningSelection> = {
  "TMUA-2020-P2-Q005": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P2-Q005",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 5,
    "reason": "用取值范围和单调性锁定图形。"
  },
  "TMUA_2021_P2_Q16": {
    "kind": "annual",
    "questionCode": "TMUA_2021_P2_Q16",
    "year": 2021,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 16,
    "reason": "用极值给出上限，再构造每种可能。"
  },
  "TMUA-REMAINING-R4-DIRECT-025": {
    "kind": "bank",
    "questionCode": "TMUA-REMAINING-R4-DIRECT-025",
    "reason": "检验对分式的水平渐近线的判断。"
  },
  "TMUA-2017-P1-Q018": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P1-Q018",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 18,
    "reason": "区分横向倍率与输入系数。"
  },
  "TMUA-2020-P1-Q010": {
    "kind": "annual",
    "questionCode": "TMUA-2020-P1-Q010",
    "year": 2020,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 10,
    "reason": "跟踪整个括号，避免只改二次项。"
  },
  "TMUA-STARLIGHT-R4-DIRECT-017": {
    "kind": "bank",
    "questionCode": "TMUA-STARLIGHT-R4-DIRECT-017",
    "reason": "检验对根式图像的变换顺序的判断。"
  },
  "TMUA_2023_P2_Q14": {
    "kind": "annual",
    "questionCode": "TMUA_2023_P2_Q14",
    "year": 2023,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 14,
    "reason": "用三个斜率的乘积一次覆盖所有配对。"
  },
  "QB-TMUA-MATHEMATICS2-04A5FE846A01": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-04A5FE846A01",
    "reason": "检验对截距的正负的判断。"
  },
  "TMUA-2017-P2-Q014": {
    "kind": "annual",
    "questionCode": "TMUA-2017-P2-Q014",
    "year": 2017,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 14,
    "reason": "用原图判断参数符号，避免错误比较平方。"
  },
  "TMUA_2022_P1_Q12": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q12",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 12,
    "reason": "依次求单条曲线和整族曲线的最小值。"
  },
  "QB-TMUA-MATHEMATICS2-8F1E3FD2CA0A": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-8F1E3FD2CA0A",
    "reason": "检验对配方后的常数项的判断。"
  },
  "TMUA-2018-P1-Q013": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q013",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 13,
    "reason": "读出穿轴方向。"
  },
  "TMUA-2018-P2-Q015": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P2-Q015",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 15,
    "reason": "用反例排除不一定成立的命题。"
  },
  "TMUA-REMAINING-R4-DIRECT-013": {
    "kind": "bank",
    "questionCode": "TMUA-REMAINING-R4-DIRECT-013",
    "reason": "检验对三次曲线的根数的判断。"
  },
  "TMUA-2018-P1-Q009": {
    "kind": "annual",
    "questionCode": "TMUA-2018-P1-Q009",
    "year": 2018,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 9,
    "reason": "把不同实根的要求落实为严格不等式。"
  },
  "QB-TMUA-MATHEMATICS2-A325B4A9BCC1": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS2-A325B4A9BCC1",
    "reason": "检验对正半轴交点之和的判断。"
  },
  "TMUA_2021_P1_Q08": {
    "kind": "annual",
    "questionCode": "TMUA_2021_P1_Q08",
    "year": 2021,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 8,
    "reason": "把两个唯一交点分别转成判别式条件。"
  },
  "TMUA_2022_P1_Q20": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q20",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 20,
    "reason": "同时处理退化情形和公共根。"
  },
  "QB-TMUA-TMUA-MATHS2-A3E1AB86BEA8": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS2-A3E1AB86BEA8",
    "reason": "检验对三次曲线与直线的交点的判断。"
  }
};
export const tmuaGraphsSelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "228001": {
    "title": "分式的水平渐近线",
    "selection": tmuaGraphsSources["TMUA-REMAINING-R4-DIRECT-025"]!
  },
  "228002": {
    "title": "根式图像的变换顺序",
    "selection": tmuaGraphsSources["TMUA-STARLIGHT-R4-DIRECT-017"]!
  },
  "228003": {
    "title": "截距的正负",
    "selection": tmuaGraphsSources["QB-TMUA-MATHEMATICS2-04A5FE846A01"]!
  },
  "228004": {
    "title": "配方后的常数项",
    "selection": tmuaGraphsSources["QB-TMUA-MATHEMATICS2-8F1E3FD2CA0A"]!
  },
  "228005": {
    "title": "三次曲线的根数",
    "selection": tmuaGraphsSources["TMUA-REMAINING-R4-DIRECT-013"]!
  },
  "228006": {
    "title": "正半轴交点之和",
    "selection": tmuaGraphsSources["QB-TMUA-MATHEMATICS2-A325B4A9BCC1"]!
  },
  "228007": {
    "title": "三次曲线与直线的交点",
    "selection": tmuaGraphsSources["QB-TMUA-TMUA-MATHS2-A3E1AB86BEA8"]!
  }
};
