// 核验 TMUA 图谱与课程、考试范围、教学关系及总览导航的一致性。
import assert from "node:assert/strict";
import { findKnowledgeLesson } from "../../quiz-web/src/content/knowledge/index.js";
import { getSubjectKnowledgeGraph } from "../../quiz-web/src/content/knowledgeGraph/registry.js";
import { layoutKnowledgeGraph } from "../../quiz-web/src/content/knowledgeGraph/layout.js";
import {
  getKnowledgeGraphNeighbours,
  getKnowledgeGraphView,
} from "../../quiz-web/src/content/knowledgeGraph/navigation.js";
import {
  tmuaCompactCore,
  tmuaSubjects,
} from "../../quiz-web/src/content/knowledgeGraph/tmua.js";
import { resolveLearningWorkspaceTask } from "../../quiz-web/src/utils/learningWorkspaceRoute.js";

const { graph, overview } = getSubjectKnowledgeGraph("TMUA", "200000")!;
const codes = new Set(graph.nodes.map((node) => node.code));
assert.equal(codes.size, 126);
assert.equal(graph.nodes.length, codes.size);
assert.equal(graph.chapters.length, 18);
// 总览与 ESAT 共用自动布局，后续层新增的节点不能挤动先前已显示的知识点。
const layoutNodes = graph.nodes.map(({ code }) => ({
  id: code,
  labelWidth: 156,
  labelHeight: 40,
  detailLevel: overview.nodeDetailLevel(code),
}));
const layoutEdges = graph.relations.map(({ source, target }) => ({
  source,
  target,
  detailLevel: overview.edgeDetailLevel(source, target),
}));
const coreLayout = layoutKnowledgeGraph(
  layoutNodes.filter((node) => node.detailLevel === 0),
  layoutEdges.filter((edge) => edge.detailLevel === 0),
  1000,
  600,
);
const allLayout = layoutKnowledgeGraph(layoutNodes, layoutEdges, 1000, 600);
assert.equal(coreLayout.length, 16);
assert.equal(allLayout.length, codes.size);
assert.equal(layoutEdges.filter((edge) => edge.detailLevel === 0).length, 25);
assert.deepEqual(
  allLayout.filter(({ id }) => overview.nodeDetailLevel(id) === 0),
  coreLayout,
);
assert.equal(getSubjectKnowledgeGraph("ESAT", graph.subjectCode), undefined);
assert.equal(getSubjectKnowledgeGraph("TMUA", "110000"), undefined);
assert.equal(resolveLearningWorkspaceTask("TMUA", {}), "practice");
assert.equal(
  resolveLearningWorkspaceTask("TMUA", { mode: "overview" }),
  "overview",
);
assert.equal(
  resolveLearningWorkspaceTask("TMUA", { mode: "learning", code: "231002" }),
  "learning",
);

for (const chapter of graph.chapters) {
  const lesson = findKnowledgeLesson("TMUA", chapter.code);
  assert.ok(lesson, chapter.code);
  const topics = graph.nodes.filter(
    (node) => node.chapterCode === chapter.code,
  );
  assert.deepEqual(
    new Set(topics.map((node) => node.code)),
    new Set(lesson.sections.map((section) => section.code)),
    chapter.code,
  );
  for (const topic of topics) {
    assert.ok(topic.title && topic.titleEn);
    assert.equal(
      findKnowledgeLesson("TMUA", topic.code)?.code,
      chapter.code,
      topic.code,
    );
  }
}

const pairs = new Set<string>();
const prerequisites = new Map<string, string[]>();
for (const relation of graph.relations) {
  const { source, target, type, explanation } = relation;
  const pair = [source, target].sort().join("-");
  assert.ok(codes.has(source) && codes.has(target) && source !== target, pair);
  assert.ok(!pairs.has(pair) && explanation.trim(), pair);
  pairs.add(pair);
  if (type === "prerequisite") {
    prerequisites.set(target, [...(prerequisites.get(target) || []), source]);
  }
}
const checked = new Set<string>();
// 应用与对照允许往返查看，只有先修路径必须无环。
function checkPrerequisites(code: string, ancestors = new Set<string>()) {
  if (checked.has(code)) return;
  assert.ok(!ancestors.has(code), code);
  ancestors.add(code);
  for (const required of prerequisites.get(code) || [])
    checkPrerequisites(required, ancestors);
  ancestors.delete(code);
  checked.add(code);
}
for (const code of codes) {
  checkPrerequisites(code);
  const neighbours = getKnowledgeGraphNeighbours(graph, code);
  assert.ok(neighbours.length, code);
  const local = getKnowledgeGraphView(graph, { selectedCode: code });
  assert.deepEqual(
    new Set(local.nodes.map((node) => node.code)),
    new Set([code, ...neighbours.map((item) => item.node.code)]),
  );
}

for (const code of ["200000", ...tmuaSubjects.map((item) => item.code)]) {
  const definition = getSubjectKnowledgeGraph("TMUA", code)!;
  const { nodes, relations } = definition.graph;
  const levels = definition.overview;
  const core = nodes.filter((node) => levels.nodeDetailLevel(node.code) === 0);
  const compact = tmuaCompactCore[code]!;
  assert.equal(new Set(compact).size, 8);
  for (const id of compact) {
    assert.ok(core.some((node) => node.code === id), id);
  }
  if (code === "200000") {
    const links = layoutEdges.filter(
      ({ source, target, detailLevel }) =>
        detailLevel === 0 && compact.includes(source) && compact.includes(target),
    );
    assert.equal(links.length, 11);
    // 手机总览给两列双语标签留出宽度，验证所有核心点在首屏内且标签互不覆盖。
    const narrow = layoutKnowledgeGraph(
      compact.map((id) => ({ id, labelWidth: 160, labelHeight: 58 })),
      links,
      364,
      490,
      2,
    );
    for (const [index, point] of narrow.entries()) {
      assert.ok(point.x >= 80 && point.x <= 284 && point.y >= 0 && point.y + 70 <= 490);
      for (const other of narrow.slice(index + 1)) {
        assert.ok(
          Math.abs(other.x - point.x) >= 160 || Math.abs(other.y - point.y) >= 70,
          `${point.id} / ${other.id}`,
        );
      }
    }
  } else {
    const expected = new Set(
      graph.nodes
        .filter((node) => node.code.startsWith(code.slice(0, 2)))
        .map((node) => node.code),
    );
    assert.deepEqual(new Set(nodes.map((node) => node.code)), expected);
    assert.deepEqual(
      relations,
      graph.relations.filter(
        (edge) => expected.has(edge.source) && expected.has(edge.target),
      ),
    );
  }
  const reached = new Set([core[0]!.code]);
  for (const current of reached) {
    for (const edge of relations) {
      if (levels.edgeDetailLevel(edge.source, edge.target) !== 0) continue;
      if (edge.source === current) reached.add(edge.target);
      if (edge.target === current) reached.add(edge.source);
    }
  }
  assert.deepEqual(reached, new Set(core.map((node) => node.code)), code);
}
for (const pair of [
  "214016-221003",
  "217007-222004",
  "221005-231004",
  "221005-233001",
  "214008-231002",
]) {
  assert.ok(pairs.has(pair), pair);
}
const example = getKnowledgeGraphNeighbours(graph, "226003").find(
  (item) => item.node.code === "231002",
);
assert.equal(example?.direction, "outgoing");
assert.match(example.relation.explanation, /x³/);
assert.ok(overview.nodeDetailLevel("226003") === 0);
console.log("TMUA graph OK", codes.size, "topics,", pairs.size, "links");
