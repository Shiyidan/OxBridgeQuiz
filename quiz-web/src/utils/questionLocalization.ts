// 题卡与做题记录共用语言投影，题目身份、所选答案和评分信息始终沿用同一份数据。
import type { QuestionLanguage, RenderableQuestion } from '@/types'

// 双语题按所选语种投影，现有单语题沿用原内容。
export function localizeQuestion<T extends RenderableQuestion>(question: T, language: QuestionLanguage): T {
  const content = question.localizations?.[language]
  return content ? { ...question, ...content } : question
}

