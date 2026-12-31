// TMUA 学习回归，核验章节导航、公式与题源。
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { findKnowledgeLesson } from "../../quiz-web/src/content/knowledge/index.js";
import { tmuaIndicesSources } from "../src/constants/tmuaIndices.js";
import { tmuaSurdsSources } from "../src/constants/tmuaSurds.js";
import { tmuaQuadraticSources } from "../src/constants/tmuaQuadratic.js";
import { tmuaSimultaneousSources } from "../src/constants/tmuaSimultaneous.js";
import {
  tmuaInequalitiesSources,
  tmuaInequalitiesSelfChecks,
} from "../src/constants/tmuaInequalities.js";
import {
  tmuaPolynomialsSources,
  tmuaPolynomialsSelfChecks,
} from "../src/constants/tmuaPolynomials.js";
import {
  tmuaFunctionsSources,
  tmuaFunctionsSelfChecks,
} from "../src/constants/tmuaFunctions.js";
import {
  tmuaSequencesSources,
  tmuaSequencesSelfChecks,
} from "../src/constants/tmuaSequences.js";
import {
  tmuaCoordinatesSources,
  tmuaCoordinatesSelfChecks,
} from "../src/constants/tmuaCoordinates.js";
import {
  tmuaTrigonometrySources,
  tmuaTrigonometrySelfChecks,
} from "../src/constants/tmuaTrigonometry.js";
import {
  tmuaLogarithmsSources,
  tmuaLogarithmsSelfChecks,
} from "../src/constants/tmuaLogarithms.js";
import {
  tmuaDifferentiationSources,
  tmuaDifferentiationSelfChecks,
} from "../src/constants/tmuaDifferentiation.js";
import {
  tmuaIntegrationSources,
  tmuaIntegrationSelfChecks,
} from "../src/constants/tmuaIntegration.js";
import { tmuaGraphsSources, tmuaGraphsSelfChecks } from "../src/constants/tmuaGraphs.js";
import { tmuaUnitsSources, tmuaUnitsSelfChecks } from "../src/constants/tmuaUnits.js";
import { tmuaLearningSources, tmuaLearningSelfChecks } from "../src/constants/tmuaLearning.js";
import type { MathematicsLearningSelection } from "../src/constants/mathematicsLearningTypes.js";

const katex = createRequire(
  new URL("../../quiz-web/package.json", import.meta.url),
)("katex") as {
  renderToString: (
    formula: string,
    options: { throwOnError: boolean; strict: string },
  ) => string;
};
// 检查所有文本中的数学公式，防止表达式在学生页面裸露或报错。
function checkFormulas(value: unknown, path: string): void {
  if (typeof value === "string") {
    assert(!/[\u0000-\u0008\u000b-\u001f\t]/.test(value), path);
    for (const match of value.matchAll(
      /\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
    )) {
      const formula = match[1] ?? match[2] ?? match[3] ?? match[4]!;
      assert.doesNotThrow(
        () =>
          katex.renderToString(formula, {
            throwOnError: true,
            strict: "error",
          }),
        `${path}: ${formula}`,
      );
    }
  } else if (Array.isArray(value))
    value.forEach((item, index) => checkFormulas(item, `${path}[${index}]`));
  else if (value && typeof value === "object")
    Object.entries(value).forEach(([key, item]) =>
      checkFormulas(item, `${path}.${key}`),
    );
}
const order = [
  "221001",
  "221002",
  "221003",
  "221004",
  "221005",
  "221006",
  "221007",
];
const chapter = findKnowledgeLesson("TMUA", "221000");
assert(chapter && !chapter.partial);
assert.deepEqual(
  chapter.sections.map((section) => section.code),
  order,
);
for (const code of order) {
  const lesson = findKnowledgeLesson("TMUA", code);
  assert(lesson && !lesson.partial);
  assert.deepEqual(
    lesson.sections.map((section) => section.code),
    order,
  );
  assert.equal(findKnowledgeLesson("ESAT", code), null);
}
assert.equal(
  findKnowledgeLesson("TMUA", "229000"),
  null,
  "未完成章节不能冒充已上线",
);
const sequences = findKnowledgeLesson("TMUA", "222000");
assert(sequences && !sequences.partial);
assert.deepEqual(sequences.sections.map((section) => section.title), [
  "数列与递推", "等差级数", "等比级数", "二项式展开",
]);
const sequenceQuestions = new Set<string>();
for (const [index, section] of sequences.sections.entries()) {
  const code = "22200" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), sequences);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  sequenceQuestions.add(tmuaSequencesSelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    sequenceQuestions.add(example.source!.questionCode);
}
assert.equal(sequenceQuestions.size, 12);
const coordinates = findKnowledgeLesson("TMUA", "223000");
assert(coordinates && !coordinates.partial);
assert.deepEqual(coordinates.sections.map((section) => section.title), [
  "直线", "圆的坐标几何", "圆性质",
]);
const coordinateQuestions = new Set<string>();
for (const [index, section] of coordinates.sections.entries()) {
  const code = "22300" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), coordinates);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  coordinateQuestions.add(tmuaCoordinatesSelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    coordinateQuestions.add(example.source!.questionCode);
}
assert.equal(coordinateQuestions.size, 9);
const trig = findKnowledgeLesson("TMUA", "224000");
assert(trig && !trig.partial);
assert.deepEqual(trig.sections.map((section) => section.title), [
  "正弦/余弦定理与三角形面积", "弧度制", "三角函数精确值",
  "三角图像、对称与周期", "三角恒等式", "三角方程",
]);
const trigQuestions = new Set<string>();
for (const [index, section] of trig.sections.entries()) {
  const code = "22400" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), trig);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  trigQuestions.add(tmuaTrigonometrySelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    trigQuestions.add(example.source!.questionCode);
}
assert.equal(trigQuestions.size, 17);
const logs = findKnowledgeLesson("TMUA", "225000");
assert(logs && !logs.partial);
assert.deepEqual(logs.sections.map((section) => section.title), [
  "指数函数与图像", "对数律", "指数方程",
]);
const logQuestions = new Set<string>();
for (const [index, section] of logs.sections.entries()) {
  const code = "22500" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), logs);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  logQuestions.add(tmuaLogarithmsSelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    logQuestions.add(example.source!.questionCode);
}
assert.equal(logQuestions.size, 9);
const differentiation = findKnowledgeLesson("TMUA", "226000");
assert(differentiation && !differentiation.partial);
assert.deepEqual(differentiation.sections.map((section) => section.title), [
  "导数作为斜率/变化率", "幂函数求导", "导数应用",
]);
const differentiationQuestions = new Set<string>();
for (const [index, section] of differentiation.sections.entries()) {
  const code = "22600" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), differentiation);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  differentiationQuestions.add(tmuaDifferentiationSelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    differentiationQuestions.add(example.source!.questionCode);
}
assert.equal(differentiationQuestions.size, 9);
const integration = findKnowledgeLesson("TMUA", "227000");
assert(integration && !integration.partial);
assert.deepEqual(integration.sections.map((section) => section.title), [
  "定积分与面积", "幂函数积分", "微积分基本定理", "合并积分", "梯形法则", "微分方程",
]);
const integrationQuestions = new Set<string>();
for (const [index, section] of integration.sections.entries()) {
  const code = "22700" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), integration);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  integrationQuestions.add(tmuaIntegrationSelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    integrationQuestions.add(example.source!.questionCode);
}
assert.equal(integrationQuestions.size, 17);
const graphs = findKnowledgeLesson("TMUA", "228000");
assert(graphs && !graphs.partial);
assert.deepEqual(graphs.sections.map((section) => section.title), [
  "常见函数图像", "图像变换与复合函数", "一次函数参数影响", "二次函数参数影响", "用导数判断图像形状", "坐标轴交点与多项式根", "图像交点与联立方程",
]);
const graphsQuestions = new Set<string>();
for (const [index, section] of graphs.sections.entries()) {
  const code = "22800" + (index + 1);
  assert.equal(section.code, code);
  assert.equal(findKnowledgeLesson("TMUA", code), graphs);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  graphsQuestions.add(tmuaGraphsSelfChecks[code]!.selection.questionCode);
  for (const example of section.examFocus!.examples)
    graphsQuestions.add(example.source!.questionCode);
}
assert.equal(graphsQuestions.size, 19);
// 单位章节混合使用年度卷与题库例题，分别核验来源及自测独立性。
const units = findKnowledgeLesson("TMUA", "211000");
assert(units && !units.partial);
assert.deepEqual(units.sections.map((section) => section.title), [
  "标准单位与复合单位", "单位换算",
]);
const unitQuestions = new Set<string>();
for (const code of ["211001", "211002"] as const) {
  assert.equal(findKnowledgeLesson("TMUA", code), units);
  assert.equal(findKnowledgeLesson("ESAT", code), null);
  const section = units.sections.find((item) => item.code === code)!;
  assert.equal(section.visual, "tmua-units");
  assert(section.conceptFlow?.steps.length);
  const self = tmuaUnitsSelfChecks[code].selection;
  assert.equal(self.kind, "bank");
  unitQuestions.add(self.questionCode);
  for (const example of section.examFocus!.examples) {
    assert.equal(example.source?.subject, "tmua");
    const { questionCode, kind } = example.source!;
    assert.equal(tmuaUnitsSources[questionCode]?.kind, kind);
    assert(example.steps.length && example.answer && example.takeaway);
    unitQuestions.add(questionCode);
  }
  checkFormulas(section, code);
}
assert.equal(unitQuestions.size, 5);
// 数学1允许专项例题；有来源的题必须在实际服务注册，并与所有自测分开。
const reasoningChapters = [
  ["212", "number", 14],
  ["213", "ratio", 11],
  ["214", "basic-algebra", 19],
  ["215", "geometry", 19],
  ["216", "statistics", 4],
  ["217", "probability", 7],
  ["231", "logic", 4],
  ["232", "proof", 5],
  ["233", "errors", 2],
] as const;
const examplesUsed = new Set<string>();
const selfChecksUsed = new Set<string>();
for (const [prefix, visual, size] of reasoningChapters) {
  const chapter = findKnowledgeLesson("TMUA", prefix + "000");
  assert(chapter && !chapter.partial, prefix);
  assert.equal(chapter.sections.length, size);
  for (const [index, section] of chapter.sections.entries()) {
    const code = prefix + String(index + 1).padStart(3, "0");
    assert.equal(section.code, code);
    assert.equal(findKnowledgeLesson("TMUA", code), chapter);
    assert.equal(findKnowledgeLesson("ESAT", code), null);
    assert.equal(section.visual, "tmua-" + visual);
    assert(section.conceptFlow?.steps.length && section.pitfalls?.length, code);
    assert(section.examFocus?.examples.length, code);
    if (prefix.startsWith("23")) {
      assert.equal(section.examFocus.examples.length, code === "232004" ? 1 : 2);
      assert(section.conceptFlow.steps.some(step => step.visual), code);
      for (const item of section.examFocus.examples) {
        assert.equal(item.source?.kind, "annual", code);
        assert.equal(tmuaLearningSources[item.source!.questionCode]?.paper, "paper2", code);
      }
    }
    const self = tmuaLearningSelfChecks[code]?.selection;
    assert(self?.kind === "bank", code);
    assert(!selfChecksUsed.has(self.questionCode), code);
    selfChecksUsed.add(self.questionCode);
    for (const example of section.examFocus.examples) {
      assert(example.steps.length && example.answer && example.takeaway, code);
      if (!example.source) {
        assert(example.question.trim(), code);
        continue;
      }
      const { questionCode, subject, kind } = example.source;
      assert.equal(subject, "tmua");
      assert.equal(tmuaLearningSources[questionCode]?.kind, kind, code);
      examplesUsed.add(questionCode);
    }
    checkFormulas(section, code);
  }
}
for (const key of selfChecksUsed) {
  assert(!examplesUsed.has(key) && !unitQuestions.has(key), key);
}
const cases = [
  ...graphs.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-graphs",
    sources: tmuaGraphsSources,
    self: tmuaGraphsSelfChecks,
    evidenceCount: [5, 8, 1, 2, 3, 1, 5][index],
  })),
  ...integration.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-integration",
    sources: tmuaIntegrationSources,
    self: tmuaIntegrationSelfChecks,
    evidenceCount: [13, 9, 1, 11, 6, 2][index],
  })),
  ...differentiation.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-differentiation",
    sources: tmuaDifferentiationSources,
    self: tmuaDifferentiationSelfChecks,
    evidenceCount: [2, 5, 15][index],
  })),
  ...logs.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-logarithms",
    sources: tmuaLogarithmsSources,
    self: tmuaLogarithmsSelfChecks,
    evidenceCount: [7, 13, 6][index],
  })),
  ...trig.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-trigonometry",
    sources: tmuaTrigonometrySources,
    self: tmuaTrigonometrySelfChecks,
    evidenceCount: [6, 1, 2, 17, 5, 12][index],
  })),
  ...coordinates.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-coordinates",
    sources: tmuaCoordinatesSources,
    self: tmuaCoordinatesSelfChecks,
    evidenceCount: [9, 12, 4][index],
  })),
  ...sequences.sections.map((section, index) => ({
    code: section.code,
    visual: "tmua-sequences",
    sources: tmuaSequencesSources,
    self: tmuaSequencesSelfChecks,
    evidenceCount: [7, 10, 9, 9][index],
  })),
  {
    code: "221005",
    visual: "tmua-inequalities",
    sources: tmuaInequalitiesSources,
    self: tmuaInequalitiesSelfChecks,
    evidenceCount: 27,
  },
  {
    code: "221006",
    visual: "tmua-polynomials",
    sources: tmuaPolynomialsSources,
    self: tmuaPolynomialsSelfChecks,
    evidenceCount: 37,
  },
  {
    code: "221007",
    visual: "tmua-functions",
    sources: tmuaFunctionsSources,
    self: tmuaFunctionsSelfChecks,
    evidenceCount: 45,
  },
];
for (const item of cases) {
  const section = findKnowledgeLesson("TMUA", item.code)!.sections.find(
    (entry) => entry.code === item.code,
  )!;
  assert.equal(section.visual, item.visual);
  assert(section.conceptFlow && section.conceptFlow.steps.length >= 3);
  assert(section.examFocus?.pastPaperPatterns?.length);
  assert.equal(
    new Set(
      section.examFocus.pastPaperPatterns.flatMap(
        (pattern) => pattern.sourceCodes ?? [],
      ),
    ).size,
    item.evidenceCount,
  );
  assert(
    section.examFocus.pastPaperPatterns.every(
      (pattern) => pattern.sourceCodes?.length,
    ),
  );
  // 仅有一道直接关联年度题的考点只展示该题。
  assert.equal(section.examFocus.examples.length, item.evidenceCount === 1 ? 1 : 2);
  const self = item.self[item.code]?.selection;
  assert(self?.kind === "bank", "自测来自独立题库");
  for (const example of section.examFocus.examples) {
    assert(
      example.source?.kind === "annual" && example.source.subject === "tmua",
    );
    assert(item.sources[example.source.questionCode]);
    assert.notEqual(example.source.questionCode, self.questionCode);
    assert.equal(example.question, "");
    assert(example.steps.length && example.answer && example.takeaway);
  }
  checkFormulas(section, item.code);
}
// 同一题跨节引用时题源必须保持同一考试、年份和卷别。
const merged = new Map<string, MathematicsLearningSelection>();
for (const sources of [
  tmuaIndicesSources,
  tmuaSurdsSources,
  tmuaQuadraticSources,
  tmuaSimultaneousSources,
  tmuaInequalitiesSources,
  tmuaPolynomialsSources,
  tmuaFunctionsSources,
  tmuaSequencesSources,
  tmuaCoordinatesSources,
  tmuaTrigonometrySources,
  tmuaLogarithmsSources,
  tmuaDifferentiationSources,
  tmuaIntegrationSources,
  tmuaGraphsSources,
  tmuaUnitsSources,
]) {
  for (const [code, selection] of Object.entries(sources)) {
    const old = merged.get(code);
    if (old)
      assert.deepEqual(
        [selection.kind, selection.year, selection.paper],
        [old.kind, old.year, old.paper],
        code,
      );
    merged.set(code, selection);
  }
}
console.log("TMUA 数学1、数学2与逻辑与证明的整章入口、公式、题源与考试隔离检查通过");
