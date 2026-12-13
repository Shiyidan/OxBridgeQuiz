// 题库开始练习回归：用真实 Vue 响应式验证会员刷新不会丢失选择，账号和范围切换仍取消旧请求。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { parse, compileScript } from '@vue/compiler-sfc'
import * as vue from 'vue'
import ts from 'typescript'

const source = readFileSync(
  new URL('../src/views/questionBank/QuestionBankView.vue', import.meta.url),
  'utf8',
)
const { descriptor } = parse(source)
const compiled = ts.transpileModule(
  compileScript(descriptor, { id: 'practice-intent-test' }).content,
  {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  },
).outputText

// 网络边界在内存中控制，页面本身的监听、确认和续接处理使用生产代码。
async function setup() {
  const scope = vue.effectScope()
  const auth = vue.reactive({ isLoggedIn: true, activeExamType: 'ESAT', user: { id: 'student-1' } })
  const learning = {
    isActive: vue.ref(true),
    loading: vue.ref(false),
    ready: vue.ref(true),
    selectedCode: vue.ref('110204'),
    selectedNode: vue.ref({ label: '方程与联立方程' }),
    title: vue.ref('方程与联立方程'),
    titleEn: vue.ref('Equations'),
    breadcrumbs: vue.ref([]),
    selectKnowledge() {},
  }
  const workspace = vue.reactive({ syllabusError: false })
  const requests = []
  const navigations = []
  const disposeCallbacks = []
  const exports = {}
  vm.runInNewContext(compiled, {
    exports,
    window: { matchMedia: () => ({ matches: false }), screen: { width: 1440 } },
    require(name) {
      if (name === 'vue')
        return {
          ...vue,
          onMounted() {},
          onBeforeUnmount(callback) {
            disposeCallbacks.push(callback)
          },
        }
      if (name === 'vue-router')
        return {
          useRoute: () => vue.reactive({ query: {} }),
          useRouter: () => ({ push: (target) => navigations.push(target) }),
        }
      if (name === 'element-plus') return { ElMessage: { info() {} } }
      if (name.endsWith('.vue')) return {}
      if (name === '@/stores/auth') return { useAuthStore: () => auth }
      if (name === '@/stores/learningWorkspace')
        return { useLearningWorkspaceStore: () => workspace }
      if (name === '@/composables/useLearningScope') return { useLearningScope: () => learning }
      if (name === '@/composables/useMobileViewport')
        return { useMobileViewport: () => vue.ref(false) }
      if (name === '@/locales') return { t: (key) => key }
      if (name === '@/api/questionBank')
        return {
          getQuestionSummaryData: async () => ({
            difficultyCount: { easy: 8, medium: 8, hard: 8 },
          }),
        }
      if (name === '@/api/exam') return { getActiveQuestionBankPractice: async () => null }
      if (name === '@/api/member')
        return {
          checkMemberAccess: (params) =>
            new Promise((resolve, reject) => requests.push({ params, resolve, reject })),
        }
      if (name === '@/utils/authRedirect') return {}
      throw new Error(`Unexpected import: ${name}`)
    },
  })
  const page = scope.run(() => exports.default.setup({}, { expose() {} }))
  await page.loadQuestionSummary()
  await page.loadActivePractice()
  await vue.nextTick()
  return {
    page,
    auth,
    learning,
    requests,
    navigations,
    dispose() {
      disposeCallbacks.forEach((callback) => callback())
      scope.stop()
    },
  }
}

// 同账号的资料对象会被会员 API 替换，但这不代表练习来源发生变化。
for (const allowed of [true, false]) {
  const state = await setup()
  try {
    const { page, auth, requests, navigations } = state
    page.handleStartPractice(page.difficulties.value[1])
    assert.equal(page.selectionDialogVisible.value, true)
    const pending = page.pendingDirectPractice.value
    auth.user = { id: 'student-1' }
    assert.equal(page.selectionDialogVisible.value, true, '同账号刷新不能关闭练习确认弹窗')
    assert.equal(page.pendingDirectPractice.value, pending)
    const checking = page.handleConfirmSelectedPractice()
    auth.user = { id: 'student-1' }
    requests[0].resolve({ allowed })
    await checking
    if (!allowed) {
      assert.equal(page.upgradeDialogVisible.value, true)
      auth.user = { id: 'student-1' }
      assert.equal(page.upgradeDialogVisible.value, true, '日卡查询刷新账号后必须保留权益弹窗')
      assert.equal(page.pendingDirectPractice.value, pending)
      const resumed = page.handleDailyCardActivated()
      requests[1].resolve({ allowed: true })
      await resumed
    }
    assert.equal(navigations.length, 1)
    assert.equal(navigations[0].path, '/practice')
    assert.equal(navigations[0].query.code, '110204')
    assert.equal(navigations[0].query.difficulty, 'medium')
    assert.equal(navigations[0].query.examType, 'ESAT')
  } finally {
    state.dispose()
  }
}

// 真实切换账号、考试、知识点或离开页面后，旧权益响应不得发起跳转。
for (const changed of ['account', 'exam', 'code', 'inactive', 'unmount']) {
  const state = await setup()
  try {
    const { page, auth, learning, requests, navigations } = state
    page.handleStartPractice(page.difficulties.value[1])
    const checking = page.handleConfirmSelectedPractice()
    if (changed === 'account') auth.user = { id: 'student-2' }
    if (changed === 'exam') auth.activeExamType = 'TMUA'
    if (changed === 'code') learning.selectedCode.value = '110205'
    if (changed === 'inactive') learning.isActive.value = false
    if (changed === 'unmount') state.dispose()
    requests[0].resolve({ allowed: true })
    await checking
    assert.equal(navigations.length, 0, `${changed} 后不能续接旧练习`)
    assert.equal(page.upgradeDialogVisible.value, false)
  } finally {
    state.dispose()
  }
}

console.log('PASS: 同账号刷新、权益检查、日卡续接和原难度保留；账号/考试/考点/页面切换阻止过期跳转')
