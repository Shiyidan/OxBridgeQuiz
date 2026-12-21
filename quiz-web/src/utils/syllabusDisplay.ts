// 学习平台和错题本共用的考纲节点、历史双语标签显示规则。
import { i18n, t } from '@/locales'
import type { SyllabusNode } from '@/api/questionBank'

// 导航使用考纲提供的对应语言名称，节点编码始终不变。
export function syllabusTitle(node?: SyllabusNode): string {
  if (!node) return ''
  return i18n.global.locale.value === 'en' ? node.en_label : node.cn_label
}

// 列表接口返回合并的双语名称，英文界面只去掉末尾中文译名，保留英文括注。
export function syllabusDisplayLabel(label: string): string {
  if (i18n.global.locale.value !== 'en') return label
  return t(label.replace(/\s*[（(][^()（）]*\p{Script=Han}[^()（）]*[)）]\s*$/u, ''))
}
