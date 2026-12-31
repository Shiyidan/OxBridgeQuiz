// 学习平台任务分流：公共外壳与缓存页面共同解释旧版 mode、code 和 difficulty 链接。
import type { LocationQuery } from 'vue-router'
import type { ActiveExamType } from '@/stores/auth'

export type LearningWorkspaceTask = 'overview' | 'learning' | 'practice'

// 两种考试均可打开学习链接，TMUA 的默认入口仍为题库练习。
export function resolveLearningWorkspaceTask(
  examType: ActiveExamType,
  query: LocationQuery,
): LearningWorkspaceTask {
  if (query.mode === 'overview') return 'overview'
  if (query.mode === 'learning') return 'learning'
  if (examType === 'TMUA') return 'practice'
  if (!query.mode && !query.code && !query.difficulty) return 'overview'
  if (query.mode === 'practice' || query.difficulty) return 'practice'
  return 'learning'
}
