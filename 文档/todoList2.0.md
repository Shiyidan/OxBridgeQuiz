# API 项目待优化清单（todoList 2.0）

> 以当前总览的 28 个独立编号为准。已完成 23 项，因结构变更关闭 3 项，部分完成 1 项，待处理 1 项。

---

## 总览清单

P0 安全漏洞

- [x] P0-1 诊断测试答案密钥暴露给客户端
- [x] P0-2 诊断提交接口信任客户端提供的答案
- [ ] P0-3 /papers/:id/pdf 存在开放重定向漏洞
- [x] P0-4 正式试卷详情按角色隔离答案和解析 **【已完成】**

P1 业务逻辑 Bug

- [x] P1-1 诊断完整报告中 isCorrect 被硬编码为 true
- [x] P1-4 答题结果中未匹配题目显示为空白题卡 **【结构变更 · 原问题已消失】**
- [x] P1-5 “重新测试”曾绕过诊断额度
- [x] P1-6 诊断真题错题本未直达逐题解析

P2 代码重复 & 规范不一致

- [x] P2-1 诊断 session 链接逻辑在 register 和 login 中重复
- [x] P2-2 大纲后代编码收集逻辑重复
- [x] P2-3 requireAdmin 中间件响应格式不统一
- [x] P2-4 多处 JSON.parse(paper.questions) 未做异常防护 **【结构变更 · 原问题已消失】**

P3 性能 & 可扩展性

- [x] P3-2 错题本接口无分页
- [x] P3-3 用户管理列表无分页
- [x] P3-5 routes 文件拆分：papers.ts（404 行 10 接口）和 exam.ts（399 行）太胖，按子模块拆分

P4 架构性债务

- [x] P4-1 Paper.questions 作为 JSON blob 存储
- [x] P4-2 AnswerRecord.questionId 格式不统一 **【结构变更 · 原问题已消失】**
- [x] P4-3 JWT 登出是空操作
- [x] P4-4 无全局错误处理中间件
- [x] P4-5 JWT 密钥有硬编码回退值
- [ ] P4-6 PracticeView 同时承载诊断测试与题库练习，页面职责过重 **【部分完成】**
- [x] P4-7 清理历史 ParseTask 数据模型与数据库表 **【已完成 · 本地已迁移】**

P5 代码整洁

- [x] P5-1 数据库迁移与 Schema 不一致 — 补齐 SyllabusNode 迁移
- [x] P5-2 项目架构.md 数据模型过时 — 更新为 8 表完整定义
- [x] P5-3 scoreAnswers() 函数未被使用
- [x] P5-4 config.ts 中 __dirname 计算后未使用
- [x] P5-5 index.ts 中 import 语句放在文件末尾
- [x] P5-6 真题导入仅保留标准 JSON

---

## P0 — 安全漏洞（需立即修复）

### P0-1 诊断测试答案密钥暴露给客户端

- **位置**：[`api/src/routes/diagnostic.ts`](api/src/routes/diagnostic.ts) `/questions` 接口
- **问题**：获取题目的同时把正确答案 `answerKey` 返回给了客户端，用户在浏览器控制台可直接看到答案
- **方案**：答案密钥仅在服务端 session 中维护，提交时由服务端自行比对，不随题目数据下发
- **处理结果**：2026-07-12 已停止挂载并删除无前端引用的旧 `/api/diagnostic` 随机诊断路由，新诊断测试统一走 `ExamRecord + AnswerRecord` 服务端判分链路

### P0-2 诊断提交接口信任客户端提供的答案

- **位置**：[`api/src/routes/diagnostic.ts`](api/src/routes/diagnostic.ts) `/submit` 接口
- **问题**：提交时要求客户端回传 `questionAnswers`（即上一接口暴露的答案），服务端用客户端提供的数据判定对错。用户可篡改获得满分
- **方案**：服务端自行维护题号→答案映射，不依赖客户端传回的 `questionAnswers`
- **处理结果**：2026-07-12 已随旧 `/api/diagnostic` 路由下线；当前交卷接口只接收 `questionId + selectedAnswer`，正确答案从 `Question` 表读取

### P0-3 /papers/:id/pdf 存在开放重定向漏洞

- **待处理**　接口已移至 [papers-crud.ts](../api/src/routes/papers-crud.ts)，仍按 `startsWith("http")` 判断并重定向。路由拆分未消除原问题。

- **位置**　`GET /api/papers/:id/pdf`
- **问题**：直接 `res.redirect(paper.pdfUrl)` 跳转到外部 URL，攻击者可通过修改 `pdfUrl` 实施钓鱼攻击
- **方案**：校验 `pdfUrl` 是否为可信域名白名单，或改为服务端代理下载而非 302 重定向

### P0-4 正式试卷详情按角色隔离答案和解析

- **已完成**　[试卷详情](../api/src/routes/papers-crud.ts) 对学生使用 `attemptQuestionSelect` 排除解析，再通过 `formatQuestionForAttempt` 输出作答字段。分段卷返回空题目列表，完整题目仅供管理员预览。

---

## P1 — 业务逻辑 Bug（重要）

### P1-1 诊断完整报告中 isCorrect 被硬编码为 true

- **位置**：[`api/src/services/diagnostic.ts`](api/src/services/diagnostic.ts) `buildFullReportFromSession()` 函数
- **问题**：每道题的 `isCorrect` 始终为 `true`，注释说"从 answers JSON 中取"但代码从未读取，导致报告永远显示全对
- **方案**：从 `session.answers` 解析每道题的实际批改结果，正确设置 `isCorrect`
- **处理结果**：2026-07-12 已删除旧 `DiagnosticSession` 报告生成服务；历史会话仅保留作额度与统计兼容，不再生成新报告

### P1-4 答题结果中未匹配题目显示为空白题卡

- **结构变更 · 原问题已消失**　[答题记录](../api/prisma/schema.prisma) 通过必填外键关联题目，限制删除被引用的题目。[结果接口](../api/src/routes/exam-results.ts) 按答题记录中的题目 ID 查询，不再构造空标题、空选项的题目。
- **边界**　若出现异常缺失，当前分支仍会跳过该记录。原方案的告警和前端缺失提示未实现。

### P1-5 “重新测试”曾绕过诊断额度

- **位置**：[`quiz-web/src/views/assessment/AssessmentHomeView.vue`](quiz-web/src/views/assessment/AssessmentHomeView.vue) `handleRetestPaper()`、[`api/src/routes/exam-session.ts`](api/src/routes/exam-session.ts) `/start` 与 `/:id/submit`
- **原问题**：正式重新测试曾允许客户端信息影响额度校验，存在普通用户重复创建和提交诊断测试的风险。
- **处理结果**：2026-07-21 已统一为正式重测流程。前端复用正常开始请求；后端在开始前校验权益，并在交卷事务内复核权益，同一用户同一考试类型的进行中诊断由 `activeDiagnosticKey` 唯一约束。当前运行代码不存在任何客户端重测豁免参数。

### P1-6 诊断真题错题本未直达逐题解析

- **位置**：[`quiz-web/src/views/mistakeNotebook/MistakeNotebookView.vue`](quiz-web/src/views/mistakeNotebook/MistakeNotebookView.vue) `analysisLink()`、[`quiz-web/src/views/assessment/ExamResultDetail.vue`](quiz-web/src/views/assessment/ExamResultDetail.vue) 诊断报告分流逻辑
- **问题**：错题本“查看解析”统一跳转 `/exam-result/:id?questionId=xxx`。若记录来自诊断真题，该路由会优先分流到 ESAT/TMUA 诊断报告，`questionId` 无法进入逐题解析页面并定位对应题目
- **方案**：错题本根据 `paperType` 区分来源；诊断真题改跳转 `/exam-result/:id/questions?questionId=xxx`（`exam-question-review`），普通题库练习保持原结果页路径。复用现有 `ExamQuestionAnalysis` 的 `initialQuestionId` 定位能力，不新增题目解析组件
- **处理结果**：2026-07-28 已统一使用专用逐题解析路由，并为错题本入口启用单题模式；解析页将题目业务来源与页面来路分开处理，返回时恢复错题本原筛选条件和页码。

---

## P2 — 代码重复 & 规范不一致（应尽快改善）

### P2-1 诊断 session 链接逻辑在 register 和 login 中重复

- **位置**：[`api/src/routes/auth.ts`](api/src/routes/auth.ts) register 和 login 路由
- **问题**：一样的 ~15 行代码写了两遍，且每次都执行动态 `import('../services/diagnostic.js')`
- **方案**：抽取为 `linkOrphanDiagnosticSession(userId)` 公共函数

### P2-2 大纲后代编码收集逻辑重复

- **位置**：[`api/src/routes/papers.ts`](api/src/routes/papers.ts) `/question-bank/summary` 和 `/question-bank`
- **问题**：递归子节点收集代码出现了两次
- **方案**：抽取为 `collectDescendantCodes(nodeMap, parentCode)` 工具函数
- **处理结果**：2026-07-16 已确认两个题库接口统一调用 `collectDescendantCodes()`，原有重复实现已消除

### P2-3 requireAdmin 中间件响应格式不统一

- **位置**：[`api/src/middleware/admin.ts`](api/src/middleware/admin.ts)
- **问题**：返回 `{ code: 'FORBIDDEN', message: '无权限' }` 而不是用 `fail()` 函数，破坏了全局 `{ success, code, errMsg, data }` 响应契约
- **方案**：改为 `res.status(403).json(fail('无权限'))`

### P2-4 多处 JSON.parse(paper.questions) 未做异常防护

- **结构变更 · 原问题已消失**　作答和结果查询统一读取 `Question` 表，不再从 `Paper.questions` 解析整卷。旧字段仅供历史兼容。

---

## P3 — 性能 & 可扩展性（逐步优化）

### P3-2 错题本接口无分页

- **位置**：[`api/src/routes/exam.ts`](api/src/routes/exam.ts) `/error-book` 接口
- **问题**：返回用户全部错题，无分页参数，用户错题积累多了之后响应会很大
- **方案**：加入 `page` / `limit` 分页参数
- **处理结果**：2026-07-16 已确认接口支持 `page` / `pageSize`、返回统一分页元数据，错题本页面已接入 `AppPagination`

### P3-3 用户管理列表无分页

- **位置**：[`api/src/routes/admin.ts`](api/src/routes/admin.ts) `/users` 接口
- **问题**：返回全部用户列表，用户量增长后同样面临性能问题
- **方案**：加入 `page` / `limit` 分页参数
- **处理结果**：2026-07-16 已确认接口通过 Prisma `skip` / `take` 执行数据库分页并返回统一分页元数据，用户管理页面已接入分页组件

### P3-5 routes 文件拆分

- **位置**：[`api/src/routes/papers.ts`](api/src/routes/papers.ts)（404 行 10 接口）+ [`api/src/routes/exam.ts`](api/src/routes/exam.ts)（399 行）
- **问题**：papers.ts 混杂了试卷 CRUD、试题库、考纲、导入，exam.ts 混杂了交卷、结果、错题本、练习记录。单文件过长，职责不清
- **方案**：按子模块拆分——`papers.ts`（CRUD）、`papers-import.ts`（导入）、`syllabus.ts`（考纲）、`questionBank.ts`（试题库查询）、`exam.ts`（交卷+结果）、`errorBook.ts`（错题本+练习记录）。等业务稳定后执行
- **处理结果**：2026-07-16 已将 `papers.ts` 和 `exam.ts` 改为稳定的路由聚合入口；业务分别拆至 `papers-crud.ts`、`papers-import.ts`、`syllabus.ts`、`questionBank.ts`、`exam-session.ts`、`exam-results.ts`、`errorBook.ts`，公共逻辑收敛至 `papers-shared.ts` 与 `exam-shared.ts`。拆分前后 27 条路由完全一致，后端编译、前端类型检查及本地代表接口回归通过

---

## P4 — 架构性债务（长期规划）

### P4-1 Paper.questions 作为 JSON blob 存储

- **已完成**　[题目模型](../api/prisma/schema.prisma) 以 `Question` 为数据源，正文、解析及扩展信息分别存入 `content`、`solution` 和 `meta`。

### P4-2 AnswerRecord.questionId 格式不统一

- **结构变更 · 原问题已消失**　答题记录使用 `Question.id` 外键，[结果查询](../api/src/routes/exam-results.ts) 直接按该 ID 关联题目。

### P4-3 JWT 登出是空操作

- **位置**：[`api/src/routes/auth.ts`](api/src/routes/auth.ts) `/logout` 接口
- **问题**：什么都不做直接返回成功。JWT 无状态无法撤销，但如果需要实现强制登出（如修改密码后踢出其他设备），目前做不到
- **方案**：若需要做强制登出，引入 Redis 维护 Token 黑名单（TTL 与 JWT 过期时间一致）
- **处理结果**：2026-07-17 已确认认证链路采用短期 Access Token + 服务端 `AuthSession` + 可轮换 Refresh Token；当前设备登出会撤销对应会话并清除 Refresh Cookie，认证中间件每次请求均校验会话未撤销，原 Access Token 随即失效；同时支持全部设备登出以及修改、重置密码后撤销全部会话

### P4-4 无全局错误处理中间件

- **位置**：[`api/src/index.ts`](api/src/index.ts)
- **问题**：路由中未捕获的异常会直接导致 Express 返回 HTML 错误页面，破坏 JSON 响应契约
- **方案**：添加 `app.use((err, req, res, next) => res.status(500).json(fail(err.message)))`
- **处理结果**：2026-07-17 已新增异步 Router 工厂、JSON 404 和全局错误处理中间件；全部业务 Router 会将同步异常与 rejected Promise 转入错误链，损坏 JSON、请求体或文件过大、Zod 校验、Prisma 常见错误及未知异常均按统一 API envelope 返回，未知异常不再向客户端暴露堆栈和内部路径

### P4-5 JWT 密钥有硬编码回退值

- **位置**：[`api/src/config.ts`](api/src/config.ts)
- **问题**：`process.env.JWT_SECRET \|\| 'dev-secret-change-in-production'`，如果部署时忘记设环境变量会使用弱密钥
- **方案**：启动时检查 `JWT_SECRET` 环境变量是否存在，不存在则打印错误并 `process.exit(1)`

### P4-6 PracticeView 同时承载诊断测试与题库练习，页面职责过重

- **部分完成**　分段卷已由 [DiagnosticExamView](../quiz-web/src/views/assessment/DiagnosticExamView.vue) 承接，[PracticeView](../quiz-web/src/views/questionBank/PracticeView.vue) 仍处理连续计时卷、试题库和练习本。
- **剩余工作**　分离连续计时卷的加载、倒计时、恢复和交卷后分析流程。

### P4-7 清理历史 ParseTask 数据模型与数据库表

- **已完成**　已移除正式和分阶段模型、试卷关联、JSON 审计及数据清理脚本中的旧任务引用。本地开发库迁移前记录为 0，已应用[删表迁移](../api/prisma/migrations/20261231163000_drop_parse_task/migration.sql)。
- **部署范围**　测试和生产库尚未执行。部署前分别核对旧数据和留存要求，生产先备份，部署后核验迁移并记录结果。

---

## P5 — 代码整洁（低优先级）

### P5-1 数据库迁移与 Schema 不一致

- **位置**：[`api/prisma/migrations/`](api/prisma/migrations/)
- **问题**：SyllabusNode 表存在但无对应 migration 文件
- **方案**：2026-06-20 已补齐 `20260620000000_add_syllabus_node` 迁移，标记为已应用

### P5-2 项目架构.md 数据模型过时

- **位置**：[`项目架构.md`](项目架构.md) 2.3 节
- **问题**：只记录了 6 张表，缺少 AnswerRecord / SyllabusNode / RevenueCost，部分字段枚举值不准
- **方案**：2026-06-20 已更新为 8 表完整定义

### P5-3 scoreAnswers() 函数未被使用

- **位置**：[`api/src/services/diagnostic.ts`](api/src/services/diagnostic.ts)
- **方案**：删除或在实际调用处使用
- **处理结果**：2026-07-12 已随无引用的旧诊断报告服务一并删除

### P5-4 config.ts 中 __dirname 计算后未使用

- **位置**：[`api/src/config.ts`](api/src/config.ts)
- **方案**：删除无用代码
- **处理结果**：2026-07-12 已删除未使用的 `fileURLToPath` 和 `__dirname`

### P5-5 index.ts 中 import 语句放在文件末尾

- **位置**：[`api/src/index.ts`](api/src/index.ts) `import { success } from './utils/response.js'` 放在第 36 行
- **方案**：移动到文件顶部与其他 import 一起
- **处理结果**：2026-07-12 已将 `success` 导入移动到顶部导入区

### P5-6 真题导入仅保留标准 JSON

- **处理结果**：2026-09-13 已将真题导入统一为标准 JSON 文件，相关前后端入口与依赖已经收敛。旧解析任务表清理见 P4-7。

---
