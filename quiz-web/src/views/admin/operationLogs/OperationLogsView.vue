<!-- 操作日志页面：按角色和业务维度检索操作记录，支持地址栏恢复筛选。 -->
<template>
  <div class="operation-logs-page">
    <div class="page-heading">
      <div>
        <h2 class="page-title">操作日志</h2>
        <p class="page-desc">查询管理员与用户的关键业务操作及字段变更记录，已剔除当前被封禁用户的操作。</p>
      </div>
    </div>

    <section class="filter-card">
      <div class="role-filter" aria-label="操作角色筛选">
        <button
          v-for="option in roleOptions"
          :key="option.value"
          type="button"
          :class="[
            'role-filter__item',
            { 'role-filter__item--active': draftFilters.role === option.value },
          ]"
          @click="changeRole(option.value)"
        >
          {{ option.label }}
        </button>
        <el-select
          v-model="draftFilters.action"
          class="action-filter"
          clearable
          filterable
          aria-label="操作行为"
          placeholder="全部行为"
          @change="applyFilters"
        >
          <el-option
            v-for="(label, action) in OPERATION_AUDIT_ACTION_LABELS"
            :key="action"
            :label="label"
            :value="action"
          />
        </el-select>
      </div>

      <div v-if="draftFilters.action" class="precision-filter">
        <span>当前行为</span>
        <strong>{{ operationActionLabel(draftFilters.action) }}</strong>
        <code>{{ draftFilters.action }}</code>
        <button type="button" aria-label="清除行为筛选" @click="clearActionFilter">×</button>
      </div>

      <div class="filter-row">
        <el-input
          v-model="draftFilters.keyword"
          class="filter-keyword"
          clearable
          placeholder="精确搜索操作人、邮箱、对象 ID 或 Request ID"
          @keyup.enter="applyFilters"
        />
        <el-select v-model="draftFilters.module" clearable placeholder="全部模块">
          <el-option
            v-for="option in moduleOptions"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
        <el-select v-model="draftFilters.result" clearable placeholder="全部结果">
          <el-option label="成功" value="success" />
          <el-option label="业务拦截" value="blocked" />
          <el-option label="失败" value="failure" />
        </el-select>
        <el-date-picker
          v-model="draftFilters.timeRange"
          class="filter-date"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          :default-time="defaultTimes"
        />
        <div class="filter-actions">
          <el-button type="primary" @click="applyFilters">查询</el-button>
          <el-button @click="resetFilters">重置</el-button>
        </div>
      </div>
    </section>

    <AdminDataTable
      v-model:page="pagination.page"
      v-model:page-size="pagination.pageSize"
      :data="logs"
      :loading="loading"
      :total="pagination.total"
      table-layout="auto"
      empty-text="暂无操作记录"
      show-pagination
      @page-change="handlePageChange"
      @page-size-change="handlePageSizeChange"
    >
      <el-table-column label="发生时间" width="200">
        <template #default="{ row }">
          <span class="occurred-at-cell">{{ formatDateTime(row.occurredAt) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作人" min-width="150">
        <template #default="{ row }">
          <div class="actor-cell">
            <el-button
              v-if="row.actorUserId"
              class="actor-name-link"
              link
              type="primary"
              @click.stop="openUserDetail(row.actorUserId)"
            >
              {{ row.actorNameSnapshot }}
            </el-button>
            <strong v-else>{{ row.actorNameSnapshot }}</strong>
            <span>{{ row.actorEmailSnapshot }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="角色" min-width="120">
        <template #default="{ row }">
          <el-tag
            :type="row.actorRoleSnapshot === 'admin' ? 'danger' : 'info'"
            effect="light"
            round
            size="small"
          >
            {{ roleLabel(row.actorRoleSnapshot) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="权益身份" min-width="140">
        <template #default="{ row }">
          <el-tag
            :type="entitlementIdentityTagType(row.actorAccountType)"
            effect="light"
            round
            size="small"
          >
            {{ entitlementIdentityLabel(row.actorAccountType) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="模块" min-width="200">
        <template #default="{ row }">{{ moduleLabel(row.module) }}</template>
      </el-table-column>
      <el-table-column
        label="操作"
        min-width="300"
        class-name="operation-content-column"
      >
        <template #default="{ row }">
          <div class="operation-cell">
            <strong>{{ operationDisplayLabel(row) }}</strong>
            <span v-if="row.resourceDisplayEmail">{{ row.resourceDisplayEmail }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="结果" min-width="104">
        <template #default="{ row }">
          <span class="state-tag-cell">
            <el-tag
              class="operation-state-tag"
              :type="operationResultTagType(row.result)"
              effect="light"
            >
              {{ operationResultLabel(row.result) }}
            </el-tag>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="详情" width="86">
        <template #default="{ row }">
          <el-button link type="primary" @click="openDetail(row.id)">查看</el-button>
        </template>
      </el-table-column>
    </AdminDataTable>

    <el-drawer v-model="detailVisible" title="操作详情" size="640px" destroy-on-close>
      <div v-loading="detailLoading" class="detail-content">
        <template v-if="selectedLog">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="发生时间" :span="2">
              {{ formatDateTime(selectedLog.occurredAt) }}
            </el-descriptions-item>
            <el-descriptions-item label="Request ID" :span="2">
              <div class="request-id-row">
                <code>{{ selectedLog.requestId || '历史日志暂无 Request ID' }}</code>
                <el-button
                  v-if="selectedLog.requestId"
                  link
                  type="primary"
                  @click="copyRequestId(selectedLog.requestId)"
                >
                  复制
                </el-button>
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="操作人">
              <el-button
                v-if="selectedLog.actorUserId"
                link
                type="primary"
                @click="openUserDetail(selectedLog.actorUserId)"
              >
                {{ selectedLog.actorNameSnapshot }}
              </el-button>
              <span v-else>{{ selectedLog.actorNameSnapshot }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="角色">{{
              roleLabel(selectedLog.actorRoleSnapshot)
            }}</el-descriptions-item>
            <el-descriptions-item label="权益身份">{{
              entitlementIdentityLabel(selectedLog.actorAccountType)
            }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{
              selectedLog.actorEmailSnapshot
            }}</el-descriptions-item>
            <el-descriptions-item label="模块">{{
              moduleLabel(selectedLog.module)
            }}</el-descriptions-item>
            <el-descriptions-item label="结果">
              {{ operationResultLabel(selectedLog.result) }}
            </el-descriptions-item>
            <el-descriptions-item label="操作内容" :span="2">{{
              selectedLog.summary
            }}</el-descriptions-item>
            <el-descriptions-item label="操作编码" :span="2">{{
              selectedLog.action
            }}</el-descriptions-item>
            <el-descriptions-item label="操作对象" :span="2">{{
              resourceLabel(selectedLog)
            }}</el-descriptions-item>
            <el-descriptions-item label="请求"
              >{{ selectedLog.method }} {{ selectedLog.statusCode }}</el-descriptions-item
            >
            <el-descriptions-item label="来源 IP">{{
              selectedLog.ipAddress || '-'
            }}</el-descriptions-item>
            <el-descriptions-item label="接口路径" :span="2">{{
              selectedLog.path
            }}</el-descriptions-item>
            <el-descriptions-item v-if="selectedLog.errorCode" label="错误码" :span="2">
              {{ selectedLog.errorCode }}
            </el-descriptions-item>
            <el-descriptions-item label="设备信息" :span="2">
              {{ selectedLog.userAgent || '-' }}
            </el-descriptions-item>
          </el-descriptions>

          <section class="changes-section">
            <div class="section-heading">
              <h3>字段变更</h3>
              <span>{{ changeEntries.length ? `${changeEntries.length} 项` : '无字段变更' }}</span>
            </div>
            <div v-if="changeEntries.length" class="changes-list">
              <article v-for="entry in changeEntries" :key="entry.field" class="change-item">
                <div class="change-item__field">{{ fieldLabel(entry.field) }}</div>
                <div class="change-values">
                  <div>
                    <span>修改前</span>
                    <pre>{{ formatChangeValue(entry.change.before) }}</pre>
                  </div>
                  <div class="change-arrow" aria-hidden="true">→</div>
                  <div>
                    <span>修改后</span>
                    <pre>{{ formatChangeValue(entry.change.after) }}</pre>
                  </div>
                </div>
              </article>
            </div>
            <el-empty v-else description="本次操作没有字段前后值" :image-size="72" />
          </section>
        </template>
      </div>
    </el-drawer>
    <UserDetailDrawer v-model="userDetailVisible" :user-id="selectedUserId" />
  </div>
</template>

<script setup lang="ts">
// 操作日志页面：供管理员按角色和业务维度检索审计记录，并查看白名单字段变更。
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import AdminDataTable from '@/components/admin/AdminDataTable.vue'
import UserDetailDrawer from '@/views/admin/userManagement/UserDetailDrawer.vue'
import {
  getOperationLogDetail,
  getOperationLogs,
  type OperationLogChange,
  type OperationLogDetail,
  type OperationLogItem,
} from '@/api/admin'
import {
  OPERATION_AUDIT_ACTION_LABELS,
  OPERATION_AUDIT_MODULE_OPTIONS,
  operationActionLabel,
  operationModuleLabel,
} from '@/constants/operationAudit'

interface AuditFilters {
  role: string
  module: string
  result: string
  action: string
  keyword: string
  timeRange: [Date, Date] | null
}

const roleOptions = [
  { label: '全部', value: 'all' },
  { label: '管理员操作', value: 'admin' },
  { label: '用户操作', value: 'student' },
]

const moduleOptions = OPERATION_AUDIT_MODULE_OPTIONS

const fieldLabels: Record<string, string> = {
  completed: '点亮状态',
  completedCodes: '已点亮知识点',
  accountStatus: '账号状态',
  banReason: '封禁原因',
  reason: '操作原因',
  username: '用户名',
  email: '邮箱',
  passwordChanged: '密码',
  examPreferences: '备考偏好',
  role: '用户角色',
  memberships: '会员权益',
  pendingDailyCardsAdded: '新增待启用日卡数量',
  giftCardRewardIds: '生成卡券编号',
  refundOrderNo: '退款单号',
  invitationRewards: '邀请周卡奖励',
  rewardMemberships: '周卡会员权益',
  rewardOrders: '零元权益订单',
  practiceOriginalPriceCents: '做题年卡原价（分）',
  practicePriceCents: '做题年卡实付价（分）',
  learningOriginalPriceCents: '学习平台年卡原价（分）',
  learningPriceCents: '学习平台年卡实付价（分）',
  bundlePriceCents: '组合年卡实付价（分）',
  monthlyPriceCents: '月卡价格（分）',
  quarterlyOriginalPriceCents: '季卡原价（分）',
  quarterlyPriceCents: '季卡折扣价（分）',
  status: '状态',
  costCategory: '成本分类',
  rechargeItem: '成本项',
  amount: '金额',
  operator: '操作人',
  occurredAt: '业务日期',
  reimbursementStatus: '报销状态',
  remark: '备注',
  title: '试卷名称',
  code: '试卷编码',
  examType: '考试类型',
  year: '年份',
  duration: '考试时长',
  totalQuestions: '题目数量',
  paperType: '试卷类型',
  isActive: '启用状态',
  record: '被删除记录',
}

const resourceTypeLabels: Record<string, string> = {
  User: '用户',
  AuthSession: '登录设备',
  ExamRecord: '答题记录',
  Question: '题目',
  Paper: '试卷',
  MockPaperSet: '模考试卷',
  StudyResource: '学习资料',
  Syllabus: '考纲',
  SyllabusNode: '学习章节 / 知识点',
  PaymentConfig: '支付配置',
  PaymentOrder: '支付订单',
  PaymentRefund: '退款记录',
  PaymentReconciliationRun: '对账批次',
  PaymentReconciliationItem: '对账异常',
  RevenueCost: '成本记录',
}

const defaultTimes: [Date, Date] = [new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]

const route = useRoute()
const router = useRouter()
const logs = ref<OperationLogItem[]>([])
const loading = ref(false)
let latestListRequestId = 0
const detailVisible = ref(false)
const detailLoading = ref(false)
const selectedLog = ref<OperationLogDetail | null>(null)
const userDetailVisible = ref(false)
const selectedUserId = ref<string | null>(null)
const pagination = reactive({ page: 1, pageSize: 20, total: 0 })
const draftFilters = reactive<AuditFilters>({
  role: 'all',
  module: '',
  result: '',
  action: '',
  keyword: '',
  timeRange: null,
})
const appliedFilters = reactive<AuditFilters>({
  role: 'all',
  module: '',
  result: '',
  action: '',
  keyword: '',
  timeRange: null,
})

// 详情仅在打开抽屉后读取 changes，列表请求不暴露字段前后值。
const changeEntries = computed(() =>
  Object.entries(selectedLog.value?.changes || {}).map(([field, change]) => ({
    field,
    change: change as OperationLogChange,
  })),
)

const moduleLabel = operationModuleLabel

// 角色只反映账号的后台身份，不混入会员权益状态。
function roleLabel(role: string): string {
  return role === 'admin' ? '管理员' : '普通用户'
}

// 已过期仅用于历史到期会员，从未开通的账号仍显示免费。
function entitlementIdentityLabel(type: OperationLogItem['actorAccountType']): string {
  if (type === 'admin') return '管理员'
  if (type === 'member') return '会员'
  if (type === 'expired') return '已过期'
  return '免费'
}

// 生效会员用绿色强调，免费、已过期及管理员身份使用灰色。
function entitlementIdentityTagType(
  type: OperationLogItem['actorAccountType'],
): 'success' | 'info' {
  if (type === 'member') return 'success'
  return 'info'
}

// 数据库时间由浏览器统一转换为当前管理端时区。
function formatDateTime(value: string): string {
  return new Date(value).toLocaleString('zh-CN', { hour12: false })
}

// 审计结果区分预期业务保护与真实失败，避免后台把正常拦截误报为故障。
function operationResultLabel(result: OperationLogItem['result']): string {
  if (result === 'success') return '成功'
  if (result === 'blocked') return '业务拦截'
  return '失败'
}

// 业务拦截使用警告色，和成功、失败保持稳定的视觉区分。
function operationResultTagType(result: OperationLogItem['result']): 'success' | 'warning' | 'danger' {
  if (result === 'success') return 'success'
  if (result === 'blocked') return 'warning'
  return 'danger'
}

// 资源类型统一转换为后台可读的中文业务名称，未知扩展类型保留原始值。
function resourceTypeLabel(resourceType?: string | null): string {
  if (!resourceType) return '业务对象'
  return resourceTypeLabels[resourceType] || resourceType
}

// 资源类型和完整标识用于详情与悬停定位，列表主内容不再直接突出 UUID。
function resourceLabel(log: Pick<OperationLogItem, 'resourceType' | 'resourceId'>): string {
  if (!log.resourceType && !log.resourceId) return '-'
  return [resourceTypeLabel(log.resourceType), log.resourceId].filter(Boolean).join(' · ')
}

// 列表第一行优先展示数据库解析出的用户名、试卷名或订单号。
function resourcePrimaryLabel(
  log: Pick<OperationLogItem, 'resourceType' | 'resourceId' | 'resourceDisplayName'>,
): string {
  if (!log.resourceType && !log.resourceId) return '-'
  return log.resourceDisplayName || resourceTypeLabel(log.resourceType)
}

// 诊断报告只保留考试名称和年份，避免试卷模块名称与“诊断报告”重复堆叠。
function diagnosticReportSubject(displayName: string): string {
  const examYear = displayName.match(/\b(ESAT|TMUA)\s*(20\d{2})\b/i)
  const examType = examYear?.[1]
  const year = examYear?.[2]
  if (examType && year) return `${examType.toUpperCase()} ${year}`
  return displayName.split(/\s+[—–]\s+|\s+·\s+/)[0]?.trim() || displayName
}

// 列表将动作与可读对象合成一句话；摘要已包含对象名称时不再重复追加。
function operationDisplayLabel(
  log: Pick<
    OperationLogItem,
    'action' | 'summary' | 'resourceType' | 'resourceId' | 'resourceDisplayName'
  >,
): string {
  const displayName = resourcePrimaryLabel(log)
  // 新日志已保存考试和原卷年份，优先保留快照摘要，避免迁移后的试卷名覆盖它。
  // 模考摘要已按答卷来源带上完整卷或单项编号，不再追加运行试卷标题。
  if (log.action === 'mock_report.view' || log.action === 'mock_wrong_questions.view') return log.summary
  if ((log.action === 'diagnostic_report.view' || log.action === 'diagnostic_wrong_questions.view')
    && /^查看 (ESAT|TMUA) \d{4} (诊断报告|错题记录)$/.test(log.summary)) return log.summary
  if (displayName === '-' || displayName === resourceTypeLabel(log.resourceType)) return log.summary
  if (log.summary.includes(displayName)) return log.summary
  if (log.action === 'diagnostic_report.view') {
    return `查看 ${diagnosticReportSubject(displayName)} 诊断报告`
  }
  if (log.action === 'diagnostic_wrong_questions.view') {
    return `查看 ${diagnosticReportSubject(displayName)} 错题记录`
  }
  if (log.resourceType === 'User') return `${displayName} ${log.summary}`
  return `${log.summary} ${displayName}`
}

// 字段名优先使用产品标签，未知扩展字段保留原始编码。
function fieldLabel(field: string): string {
  return fieldLabels[field] || field
}

// 复杂变更值使用格式化 JSON，布尔和空值转换为可理解的审计语义。
function formatChangeValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '空'
  if (typeof value === 'boolean') return value ? '是' : '否'
  if (typeof value === 'object') return JSON.stringify(value, null, 2)
  return String(value)
}

// Request ID 可直接粘贴到 PM2 日志查询命令中定位同一次请求。
async function copyRequestId(requestId: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(requestId)
    ElMessage.success('Request ID 已复制')
  } catch {
    ElMessage.error('复制失败，请手动选择 Request ID')
  }
}

// 已应用筛选与草稿筛选隔离，分页时不会带入尚未查询的输入。
function copyFilters(target: AuditFilters, source: AuditFilters): void {
  target.role = source.role
  target.module = source.module
  target.result = source.result
  target.action = source.action
  target.keyword = source.keyword.trim()
  target.timeRange =
    Array.isArray(source.timeRange) && source.timeRange.length === 2
      ? [new Date(source.timeRange[0]), new Date(source.timeRange[1])]
      : null
}

// 已提交条件同步到地址栏，使下钻链接、清除和刷新后的页面状态保持一致。
function syncFilterQuery(filters: AuditFilters): void {
  const query: Record<string, string> = {}
  if (filters.role !== 'all') query.role = filters.role
  if (filters.module) query.module = filters.module
  if (filters.result) query.result = filters.result
  if (filters.action) query.action = filters.action
  if (filters.keyword) query.keyword = filters.keyword
  if (Array.isArray(filters.timeRange) && filters.timeRange.length === 2) {
    query.startAt = filters.timeRange[0].toISOString()
    query.endAt = filters.timeRange[1].toISOString()
  }
  void router.replace({ name: 'admin-operation-logs', query })
}

// 列表始终使用已提交筛选条件，保持搜索和分页状态一致。
async function loadLogs(): Promise<void> {
  const requestId = ++latestListRequestId
  loading.value = true
  try {
    const timeRange = appliedFilters.timeRange
    const hasTimeRange = Array.isArray(timeRange) && timeRange.length === 2
    const data = await getOperationLogs({
      page: pagination.page,
      pageSize: pagination.pageSize,
      role: appliedFilters.role === 'all' ? undefined : appliedFilters.role,
      module: appliedFilters.module || undefined,
      result: appliedFilters.result || undefined,
      action: appliedFilters.action || undefined,
      keyword: appliedFilters.keyword || undefined,
      startAt: hasTimeRange ? timeRange[0].toISOString() : undefined,
      endAt: hasTimeRange ? timeRange[1].toISOString() : undefined,
    })
    if (requestId !== latestListRequestId) return
    logs.value = data.list || []
    pagination.page = data.pagination.page
    pagination.pageSize = data.pagination.pageSize
    pagination.total = data.pagination.total
  } catch {
    if (requestId !== latestListRequestId) return
    logs.value = []
    pagination.total = 0
  } finally {
    if (requestId === latestListRequestId) loading.value = false
  }
}

// 角色标签属于主筛选入口，切换后立即提交并回到第一页。
async function changeRole(role: string): Promise<void> {
  draftFilters.role = role
  copyFilters(appliedFilters, draftFilters)
  syncFilterQuery(appliedFilters)
  pagination.page = 1
  await loadLogs()
}

// 查询时提交当前草稿条件，并从第一页读取结果。
function applyFilters(): void {
  copyFilters(appliedFilters, draftFilters)
  syncFilterQuery(appliedFilters)
  pagination.page = 1
  void loadLogs()
}

// 重置保留当前每页数量，其余筛选恢复默认值。
function resetFilters(): void {
  draftFilters.role = 'all'
  draftFilters.module = ''
  draftFilters.result = ''
  draftFilters.action = ''
  draftFilters.keyword = ''
  draftFilters.timeRange = null
  applyFilters()
}

// 下钻行为以可见标签呈现，清除后保留其余时间、角色和模块条件。
function clearActionFilter(): void {
  draftFilters.action = ''
  applyFilters()
}

// 路由查询只接受页面可识别的筛选值，非法值回退为默认条件。
function initializeFiltersFromRoute(): void {
  const role = typeof route.query.role === 'string' ? route.query.role : ''
  const module = typeof route.query.module === 'string' ? route.query.module : ''
  const result = typeof route.query.result === 'string' ? route.query.result : ''
  const keyword =
    typeof route.query.keyword === 'string' ? route.query.keyword.trim().slice(0, 100) : ''
  const action =
    typeof route.query.action === 'string' ? route.query.action.trim().slice(0, 128) : ''
  const startAt = typeof route.query.startAt === 'string' ? new Date(route.query.startAt) : null
  const endAt = typeof route.query.endAt === 'string' ? new Date(route.query.endAt) : null

  draftFilters.role = ['all', 'admin', 'student'].includes(role) ? role : 'all'
  draftFilters.module = moduleOptions.some((option) => option.value === module) ? module : ''
  draftFilters.result = ['success', 'blocked', 'failure'].includes(result) ? result : ''
  draftFilters.action = action
  draftFilters.keyword = keyword
  draftFilters.timeRange =
    startAt &&
    endAt &&
    !Number.isNaN(startAt.getTime()) &&
    !Number.isNaN(endAt.getTime()) &&
    startAt <= endAt
      ? [startAt, endAt]
      : null
  copyFilters(appliedFilters, draftFilters)
}

// 页码变化继续复用已应用筛选条件。
function handlePageChange(page: number): void {
  pagination.page = page
  void loadLogs()
}

// 每页数量变化后回到第一页，防止落入超出总页数的页码。
function handlePageSizeChange(pageSize: number): void {
  pagination.pageSize = pageSize
  pagination.page = 1
  void loadLogs()
}

// 按日志关联账号打开同一用户详情抽屉，避免用历史用户名误查已改名或重名账号。
function openUserDetail(userId: string): void {
  selectedUserId.value = userId
  userDetailVisible.value = true
}

// 详情按需读取敏感变更值，抽屉先展示加载状态避免残留上一条记录。
async function openDetail(id: string): Promise<void> {
  detailVisible.value = true
  detailLoading.value = true
  selectedLog.value = null
  try {
    selectedLog.value = await getOperationLogDetail(id)
  } catch {
    detailVisible.value = false
  } finally {
    detailLoading.value = false
  }
}

// 首次进入先承接行为分析下钻条件；普通入口仍读取全部最近操作。
onMounted(() => {
  initializeFiltersFromRoute()
  void loadLogs()
})
</script>

<style scoped lang="scss">
.operation-logs-page {
  --operation-log-table-height: calc(100vh - var(--nav-height) - 280px);

  display: flex;
  min-height: 100%;
  flex-direction: column;
  gap: 18px;
  padding: 30px 32px;
  background: #f8fafc;
}

.page-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.page-title {
  margin: 0;
  color: #0f172a;
  font-size: 1.5rem;
  font-weight: 800;
}

.page-desc {
  margin: 7px 0 0;
  color: #94a3b8;
  font-size: 0.86rem;
}

.filter-card {
  padding: 18px 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
}

.role-filter {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f1f5f9;
}

.role-filter .action-filter {
  width: 200px;
  margin-left: auto;
}

.role-filter__item {
  padding: 8px 15px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #64748b;
  font: inherit;
  font-size: 0.86rem;
  cursor: pointer;
}

.role-filter__item--active {
  background: #eef2ff;
  color: #4f46e5;
  font-weight: 650;
}

.precision-filter {
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  gap: 8px;
  margin: -2px 0 14px;
  padding: 7px 9px 7px 11px;
  border: 1px solid #c7d2fe;
  border-radius: 8px;
  background: #f5f7ff;
  color: #64748b;
  font-size: 0.76rem;
}

.precision-filter strong {
  color: #4338ca;
}

.precision-filter code {
  overflow: hidden;
  color: #818cf8;
  font-size: 0.72rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.precision-filter button {
  display: grid;
  flex: 0 0 22px;
  width: 22px;
  height: 22px;
  padding: 0;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: #e0e7ff;
  color: #4f46e5;
  font: inherit;
  cursor: pointer;
}

.filter-row {
  display: grid;
  grid-template-columns: 270px 126px 108px minmax(320px, 1fr) max-content;
  column-gap: 16px;
  row-gap: 12px;
  align-items: center;
}

.filter-row > * {
  min-width: 0;
}

.filter-date {
  width: 100% !important;
  min-width: 0;
}

.filter-actions {
  display: flex;
  min-width: max-content;
  gap: 8px;
}

.operation-logs-page :deep(.admin-data-table__table .el-table__cell) {
  padding: 10px 14px;
}

// 仅操作内容允许折行，其余列按单行内容分配宽度，空间不足时由表格横向滚动。
.operation-logs-page :deep(.admin-data-table__table .cell) {
  white-space: nowrap;
}

.operation-logs-page :deep(.admin-data-table__table td.operation-content-column .cell) {
  white-space: normal;
}

.occurred-at-cell {
  white-space: nowrap;
}

.state-tag-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0;
  line-height: 0;
}

.state-tag-cell :deep(.operation-state-tag::after) {
  display: none !important;
  content: none !important;
}

.actor-cell {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.actor-cell strong {
  overflow: hidden;
  color: #334155;
  font-size: 0.86rem;
  text-overflow: ellipsis;
}

.actor-name-link {
  align-self: center;
  max-width: 100%;
  font-size: 0.86rem;
  font-weight: 600;

  :deep(span) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.actor-cell > span {
  width: max-content;
  color: #94a3b8;
  font-size: 0.76rem;
  white-space: nowrap;
}

.operation-cell {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 3px;
}

.operation-cell strong {
  white-space: normal;
  overflow-wrap: anywhere;
  color: #334155;
  font-size: 0.84rem;
}

.operation-cell span {
  color: #94a3b8;
  font-size: 0.76rem;
  white-space: normal;
  overflow-wrap: anywhere;
}

.detail-content {
  min-height: 240px;
}

.request-id-row {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;

  code {
    overflow-wrap: anywhere;
    color: #334155;
  }
}

.changes-section {
  margin-top: 26px;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-heading h3 {
  margin: 0;
  color: #1e293b;
  font-size: 1rem;
}

.section-heading span {
  color: #94a3b8;
  font-size: 0.78rem;
}

.changes-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.change-item {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  background: #fbfdff;
}

.change-item__field {
  margin-bottom: 10px;
  color: #334155;
  font-size: 0.85rem;
  font-weight: 700;
}

.change-values {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
  gap: 8px;
  align-items: stretch;
}

.change-values > div:not(.change-arrow) {
  min-width: 0;
}

.change-values span {
  display: block;
  margin-bottom: 5px;
  color: #94a3b8;
  font-size: 0.72rem;
}

.change-values pre {
  min-height: 42px;
  max-height: 220px;
  margin: 0;
  padding: 10px;
  overflow: auto;
  border-radius: 6px;
  background: #f1f5f9;
  color: #334155;
  font:
    12px/1.5 Consolas,
    Monaco,
    monospace;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.change-arrow {
  display: grid;
  place-items: center;
  padding-top: 22px;
  color: #818cf8;
  font-weight: 800;
}

@media (max-width: 1500px) {
  .filter-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .filter-keyword,
  .filter-date {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .operation-logs-page {
    padding: 22px 18px;
  }

  .filter-row {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .role-filter {
    overflow-x: auto;
  }

  .role-filter .action-filter {
    width: 100%;
  }

  .role-filter__item {
    flex-shrink: 0;
  }

  .change-values {
    grid-template-columns: 1fr;
  }

  .change-arrow {
    padding: 0;
    transform: rotate(90deg);
  }
}
</style>
