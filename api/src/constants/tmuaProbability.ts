// TMUA 数学1 概率例题与独立自测题源。
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
export const tmuaProbabilitySources: Record<string, MathematicsLearningSelection> = {
  "QB-TMUA-MATHEMATICS1-D0D157141A5F": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-D0D157141A5F",
    "reason": "由相对频率估计后续出现次数"
  },
  "QB-TMUA-MATHEMATICS1-4D055084BFFD": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-4D055084BFFD",
    "reason": "区分逐个构造与统一保证。"
  },
  "QB-TMUA-MATHEMATICS1-4F1C471BD47C": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-4F1C471BD47C",
    "reason": "两次转盘较大得分的期望"
  },
  "QB-TMUA-MATHEMATICS1-F56F1F56532D": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-F56F1F56532D",
    "reason": "用对称取值检验必要性。"
  },
  "QB-TMUA-MATHEMATICS1-712C468A6F77": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-712C468A6F77",
    "reason": "由并集上限判断必然成立的结论"
  },
  "QB-TMUA-MATHEMATICS1-D6C4E3135032": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-D6C4E3135032",
    "reason": "分别构造两事件分离与包含的情形。"
  },
  "QB-TMUA-MATHEMATICS1-BF80E59D7341": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-BF80E59D7341",
    "reason": "恰好发生一个事件的概率"
  },
  "QB-TMUA-MATHEMATICS1-097FA60D6B76": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-097FA60D6B76",
    "reason": "把目标并集改写成剩余一类的补集。"
  },
  "QB-TMUA-MATHEMATICS1-4D2789F41C84": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-4D2789F41C84",
    "reason": "无序选择与子集数量"
  },
  "QB-TMUA-MATHEMATICS1-43A15FFCF5DD": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-43A15FFCF5DD",
    "reason": "先选数字集合，再考虑位置。"
  },
  "QB-TMUA-MATHEMATICS1-1211B0C167E5": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-1211B0C167E5",
    "reason": "用有序对统计偶数和"
  },
  "TMUA_2022_P1_Q19": {
    "kind": "annual",
    "questionCode": "TMUA_2022_P1_Q19",
    "year": 2022,
    "exam": "TMUA",
    "paper": "paper1",
    "questionNumber": 19,
    "reason": "把圆的相交条件转成圆心所在区域。"
  },
  "QB-TMUA-MATHEMATICS1-5A92696DC981": {
    "kind": "bank",
    "questionCode": "QB-TMUA-MATHEMATICS1-5A92696DC981",
    "reason": "检验等可能条件的逆命题。"
  },
  "QB-TMUA-TMUA-MATHS1-729E5B9913EA": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS1-729E5B9913EA",
    "reason": "限定乘积后的数对计数"
  },
  "TMUA-2019-P2-Q012": {
    "kind": "annual",
    "questionCode": "TMUA-2019-P2-Q012",
    "year": 2019,
    "exam": "TMUA",
    "paper": "paper2",
    "questionNumber": 12,
    "reason": "用事件包含关系判断概率次序。"
  },
  "QB-TMUA-TMUA-MATHS1-F8EBC4E5DD9E": {
    "kind": "bank",
    "questionCode": "QB-TMUA-TMUA-MATHS1-F8EBC4E5DD9E",
    "reason": "先求已知事件的总概率。"
  }
};
export const tmuaProbabilitySelfChecks: Record<string,{title:string;selection:MathematicsLearningSelection}> = {
  "217001": {
    "title": "由相对频率估计后续出现次数",
    "selection": tmuaProbabilitySources["QB-TMUA-MATHEMATICS1-D0D157141A5F"]!
  },
  "217002": {
    "title": "两次转盘较大得分的期望",
    "selection": tmuaProbabilitySources["QB-TMUA-MATHEMATICS1-4F1C471BD47C"]!
  },
  "217003": {
    "title": "由并集上限判断必然成立的结论",
    "selection": tmuaProbabilitySources["QB-TMUA-MATHEMATICS1-712C468A6F77"]!
  },
  "217004": {
    "title": "恰好发生一个事件的概率",
    "selection": tmuaProbabilitySources["QB-TMUA-MATHEMATICS1-BF80E59D7341"]!
  },
  "217005": {
    "title": "无序选择与子集数量",
    "selection": tmuaProbabilitySources["QB-TMUA-MATHEMATICS1-4D2789F41C84"]!
  },
  "217006": {
    "title": "用有序对统计偶数和",
    "selection": tmuaProbabilitySources["QB-TMUA-MATHEMATICS1-1211B0C167E5"]!
  },
  "217007": {
    "title": "限定乘积后的数对计数",
    "selection": tmuaProbabilitySources["QB-TMUA-TMUA-MATHS1-729E5B9913EA"]!
  }
};
