// 营收回归：在内存数据上执行真实查询逻辑，覆盖新年卡、历史套餐、退款、封禁及刷新分页。
import assert from 'node:assert/strict'
import { ANNUAL_PLAN } from '../src/constants/annualMembership.js'
import {
  PAYMENT_ORDER_STATUS,
  PAYMENT_PRICE_TYPE,
} from '../src/constants/domain.js'
import {
  calculateNetRevenueCents,
  costExcludingReimbursedWhere,
  getRevenuePayments,
  realPaymentOrderWhere,
  revenueDetailOrderWhere,
  yuanAmountToCents,
} from '../src/services/revenuePayments.js'
import { prisma } from '../src/services/prisma.js'

// 历史月卡、季卡与三种年卡共享统计入口，赠送类型继续排除。
async function main(): Promise<void> {
  assert.deepEqual(realPaymentOrderWhere(), {
    priceType: {
      in: [PAYMENT_PRICE_TYPE.MONTHLY, PAYMENT_PRICE_TYPE.QUARTERLY, ...Object.values(ANNUAL_PLAN)],
    },
    status: {
      in: [
        PAYMENT_ORDER_STATUS.PAID,
        PAYMENT_ORDER_STATUS.REFUNDING,
        PAYMENT_ORDER_STATUS.REFUNDED,
      ],
    },
    amountCents: { gt: 0 },
  })
  assert.deepEqual(revenueDetailOrderWhere(), {
    priceType: {
      in: [PAYMENT_PRICE_TYPE.MONTHLY, PAYMENT_PRICE_TYPE.QUARTERLY, ...Object.values(ANNUAL_PLAN)],
    },
    status: {
      in: [PAYMENT_ORDER_STATUS.PAID, PAYMENT_ORDER_STATUS.REFUNDING],
    },
    amountCents: { gt: 0 },
  })
  assert.deepEqual(costExcludingReimbursedWhere(), {
    reimbursementStatus: { not: 'reimbursed' },
  })
  assert.equal(calculateNetRevenueCents(55_400, 19_800), 35_600)
  assert.equal(calculateNetRevenueCents(19_800, 35_600), 0)
  assert.equal(yuanAmountToCents(123.45), 12_345)

  const before = await getRevenuePayments({ page: 1, pageSize: 2 })
  assert.equal(before.overview.netRevenueCents, 55_400)
  assert.equal(before.overview.paidUserCount, 1)

  // 同一用户复购学习年卡仅增加订单和收入，新增用户购买年卡才增加人数。
  orders.push(
    order('practice', ANNUAL_PLAN.PRACTICE, 39_800, 'practice-user'),
    order('learning', ANNUAL_PLAN.LEARNING, 19_800, 'existing-user'),
    order('bundle', ANNUAL_PLAN.BUNDLE, 52_000, 'bundle-user'),
  )
  const refreshed = await getRevenuePayments({ page: 1, pageSize: 2 })
  assert.equal(refreshed.overview.netRevenueCents, 167_000)
  assert.equal(refreshed.overview.paidOrderCount, 5)
  assert.equal(refreshed.overview.paidUserCount, 3)
  assert.equal(refreshed.overview.annualPracticeOrderCount, 1)
  assert.equal(refreshed.overview.annualLearningOrderCount, 1)
  assert.equal(refreshed.overview.annualBundleOrderCount, 1)
  assert.equal(refreshed.overview.monthlyOrderCount, 1)
  assert.equal(refreshed.overview.quarterlyOrderCount, 1)
  assert.equal(refreshed.overview.totalCostCents, before.overview.totalCostCents)
  assert.equal(refreshed.overview.costExcludingReimbursedCents, before.overview.costExcludingReimbursedCents)
  assert.equal(refreshed.pagination.total, 5)
  assert.deepEqual(refreshed.list.map(item => item.id), ['bundle', 'learning'])
  assert.equal(refreshed.list[0]!.plan, ANNUAL_PLAN.BUNDLE)
  assert.equal('providerPayload' in refreshed.list[0]!, false)
  const secondPage = await getRevenuePayments({ page: 2, pageSize: 2 })
  assert.deepEqual(secondPage.overview, refreshed.overview)
  assert.deepEqual(secondPage.list.map(item => item.id), ['practice', 'quarterly'])

  // 未支付、内部权益、零元年卡及封禁账号不应混入真实营收。
  for (const status of [PAYMENT_ORDER_STATUS.PENDING, PAYMENT_ORDER_STATUS.FAILED, PAYMENT_ORDER_STATUS.CLOSED]) {
    orders.push({ ...order(status, ANNUAL_PLAN.BUNDLE, 52_000, status), status })
  }
  for (const priceType of [PAYMENT_PRICE_TYPE.ADMIN_GIFT, PAYMENT_PRICE_TYPE.INVITATION_REWARD]) {
    orders.push(order(priceType, priceType, 0, priceType), order(priceType + '-invalid', priceType, 1, priceType))
  }
  orders.push(order('zero', ANNUAL_PLAN.BUNDLE, 0, 'zero'))
  const banned = order('banned', ANNUAL_PLAN.BUNDLE, 52_000, 'banned')
  banned.user.accountStatus = 'banned'
  orders.push(banned)
  assert.deepEqual((await getRevenuePayments({ page: 1, pageSize: 2 })).overview, refreshed.overview)

  orders.push(
    { ...order('refunded', ANNUAL_PLAN.PRACTICE, 39_800, 'refunded'), status: PAYMENT_ORDER_STATUS.REFUNDED, refundedAmountCents: 39_800 },
    { ...order('refunding', ANNUAL_PLAN.BUNDLE, 52_000, 'refunding'), status: PAYMENT_ORDER_STATUS.REFUNDING, refundedAmountCents: 20_000 },
  )
  const refunds = await getRevenuePayments({ page: 1, pageSize: 10 })
  assert.equal(refunds.overview.grossRevenueCents, 258_800)
  assert.equal(refunds.overview.refundedAmountCents, 59_800)
  assert.equal(refunds.overview.netRevenueCents, 199_000)
  assert.equal(refunds.overview.paidOrderCount, 6)
  assert.equal(refunds.overview.paidUserCount, 4)
  assert.equal(refunds.overview.annualPracticeOrderCount, 1)
  assert.equal(refunds.overview.annualBundleOrderCount, 2)
  assert.equal(refunds.list.some(item => item.id === 'refunded'), false)
  assert.equal(refunds.list[0]!.id, 'refunding')
  console.log('Revenue payment statistics tests passed')
}

let sequence = 0
// 每笔样本具备真实明细所需字段，避免将格式化与分页绕过测试。
function order(id: string, plan: string, amountCents: number, userId: string) {
  const createdAt = new Date(Date.UTC(2026, 0, 1, 0, 0, sequence++))
  return {
    id, userId, plan, priceType: plan, amountCents, refundedAmountCents: 0,
    status: String(PAYMENT_ORDER_STATUS.PAID), examTypes: ['ESAT'], providerPayload: { private: true },
    createdAt, updatedAt: createdAt, paidAt: createdAt, expiresAt: createdAt, closedAt: null,
    user: { id: userId, username: userId, email: userId + '@example.test', accountStatus: 'active', memberships: [{ id: 'membership' }] },
  }
}
const orders = [
  order('monthly', PAYMENT_PRICE_TYPE.MONTHLY, 19_800, 'existing-user'),
  order('quarterly', PAYMENT_PRICE_TYPE.QUARTERLY, 35_600, 'existing-user'),
]

// 只替换数据库执行边界；全部查询必须由服务提供，未预期的数据库操作立即失败。
prisma.$use(async (params) => {
  const args = params.args
  if (params.model === 'RevenueCost' && params.action === 'aggregate') {
    return { _sum: { amount: args.where ? 30 : 100 }, _count: { _all: 2 } }
  }
  assert.equal(params.model, 'PaymentOrder')
  const where = args.where
  const matches = orders.filter(item =>
    where.priceType.in.includes(item.priceType) &&
    where.status.in.includes(item.status) &&
    item.amountCents > where.amountCents.gt &&
    item.user.accountStatus !== where.user.is.accountStatus.not,
  )
  if (params.action === 'count') return matches.length
  if (params.action === 'aggregate') return {
    _sum: {
      amountCents: matches.reduce((sum, item) => sum + item.amountCents, 0),
      refundedAmountCents: matches.reduce((sum, item) => sum + item.refundedAmountCents, 0),
    },
  }
  if (params.action === 'groupBy') return [...new Set(matches.map(item => item.plan))]
    .map(plan => ({ plan, _count: { _all: matches.filter(item => item.plan === plan).length } }))
  assert.equal(params.action, 'findMany')
  if (args.distinct) return [...new Set(matches.map(item => item.userId))].map(userId => ({ userId }))
  assert.deepEqual(args.orderBy, [{ paidAt: 'desc' }, { createdAt: 'desc' }])
  return matches.sort((left, right) => right.paidAt.getTime() - left.paidAt.getTime())
    .slice(args.skip, args.skip + args.take)
})

try { await main() } finally { await prisma.$disconnect() }
