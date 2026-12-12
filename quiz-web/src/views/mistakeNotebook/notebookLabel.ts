// 错题本和收藏列表共用的科目、知识点名称显示规则。
import { i18n, t } from '@/locales'

// 列表接口返回合并的双语名称，英文界面只去掉末尾中文译名，保留英文括注。
export function notebookLabel(label: string): string {
  if (i18n.global.locale.value !== 'en') return label
  return t(label.replace(/\s*[（(][^()（）]*\p{Script=Han}[^()（）]*[)）]\s*$/u, ''))
}
