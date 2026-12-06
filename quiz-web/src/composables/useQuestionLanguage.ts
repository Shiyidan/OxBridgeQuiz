// 做题和错题查看共用的单题语言状态，进入页面默认英文，手动切换仅在当前页面生效。
import { computed, ref, watch } from 'vue'
import type { QuestionLanguage } from '@/types'

// 按当前题目隔离手动选择，答卷变化时恢复英文，避免界面偏好或旧会话自动切成中文。
export function useQuestionLanguage(questionId: () => string | undefined, contextId: () => string | undefined) {
  const languages = ref<Record<string, QuestionLanguage>>({})
  watch(contextId, () => { languages.value = {} })

  // 未主动切换的题目始终显示英文，返回本页已切换的题目时沿用当前选择。
  const questionLanguage = computed<QuestionLanguage>({
    get: () => languages.value[questionId() ?? ''] ?? 'en',
    set: language => {
      const id = questionId()
      if (id) languages.value = { ...languages.value, [id]: language }
    },
  })
  return questionLanguage
}
