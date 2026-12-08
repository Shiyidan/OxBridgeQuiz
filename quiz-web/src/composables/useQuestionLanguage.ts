// 做题和错题查看共用语言状态：默认英文，导航栏统一切换，题卡可单独覆盖当前题目。
import { computed, ref, watch } from 'vue'
import { useSiteLocale } from '@/locales'
import type { QuestionLanguage } from '@/types'

// 不读取历史界面偏好作为题目初始语言；用户切换导航栏后统一更新，再允许单题覆盖。
export function useQuestionLanguage(questionId: () => string | undefined, contextId: () => string | undefined) {
  const { isEnglish } = useSiteLocale()
  const defaultLanguage = ref<QuestionLanguage>('en')
  const languages = ref<Record<string, QuestionLanguage>>({})
  watch(isEnglish, value => {
    defaultLanguage.value = value ? 'en' : 'cn'
    languages.value = {}
  })
  watch(contextId, () => {
    defaultLanguage.value = 'en'
    languages.value = {}
  })

  // 单题选择优先于当前页面的统一语言，返回本页已切换的题目时沿用该题选择。
  const questionLanguage = computed<QuestionLanguage>({
    get: () => languages.value[questionId() ?? ''] ?? defaultLanguage.value,
    set: language => {
      const id = questionId()
      if (id) languages.value = { ...languages.value, [id]: language }
    },
  })
  return questionLanguage
}
