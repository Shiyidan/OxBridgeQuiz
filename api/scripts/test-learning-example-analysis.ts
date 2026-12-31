// 验证原解析白名单与讲义例题一致，防止自测专用题提前暴露答案。
import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { learningExampleAnalysisSources } from '../src/constants/learningExampleAnalysisSources.js'
import { learningPatternExamples } from '../src/constants/learningPatternExamples.js'
import { selfCheckOriginalReplacements } from '../src/constants/selfCheckOriginalReplacements.js'
import { tmuaLearningSelfChecks, tmuaLearningSources } from '../src/constants/tmuaLearning.js'

const directory = resolve('../quiz-web/src/content/knowledge')
const found = new Map<string, Set<string>>()
for (const filename of await readdir(directory)) {
  if (!filename.endsWith('.ts') || filename === 'index.ts' || filename === 'types.ts') continue
  const module = await import(pathToFileURL(resolve(directory, filename)).href)
  for (const value of Object.values(module)) {
    if (!value || typeof value !== 'object' || !('sections' in value) || !Array.isArray(value.sections)) continue
    for (const section of value.sections) {
      for (const example of section.examFocus?.examples || []) {
        if (!example.source) {
          assert.ok(example.answer?.trim() && example.steps?.length, `${section.code} 内置例题缺少答案或推理步骤`)
          continue
        }
        assert.ok(example.source.questionCode, `${section.code} 例题缺少来源编号`)
        const subject = example.source.subject || 'biology'
        if (!found.has(subject)) found.set(subject, new Set())
        found.get(subject)!.add(example.source.questionCode)
      }
    }
  }
}
assert.deepEqual([...found.keys()].sort(), Object.keys(learningExampleAnalysisSources).sort())
for (const [subject, codes] of found) {
  assert.deepEqual([...codes].sort(), [...learningExampleAnalysisSources[subject]!].sort(), subject)
}
// TMUA 的题源表同时包含例题和自测，两个解析入口都不能开放自测专用题。
for (const code of learningExampleAnalysisSources.tmua!) {
  assert.ok(Object.hasOwn(tmuaLearningSources, code), `TMUA 例题未注册：${code}`)
}
for (const [section, { selection }] of Object.entries(tmuaLearningSelfChecks)) {
  const code = Object.hasOwn(selfCheckOriginalReplacements, section)
    ? selfCheckOriginalReplacements[section]
    : selection?.questionCode
  if (!code) continue
  assert.ok(!learningExampleAnalysisSources.tmua!.has(code), `${section} 自测题出现在精选例题中`)
  assert.ok(!Object.hasOwn(learningPatternExamples, code), `${section} 自测题出现在考法例题中`)
}
console.log('各学科例题解析清单、内置例题步骤与 TMUA 自测题隔离检查通过')
