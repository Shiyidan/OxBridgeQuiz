# AGENTS.md

====本文件用于指导 Codex 在此仓库中进行代码相关工作。

## 临时文件规则

- 项目根目录及 `.tmp/`、`.codex-tmp/`、`.claude/`、`.private/` 均不得用作一次性分析、脚本、截图和中间结果的留存目录。Git 忽略规则仅用于防止误提交。优先在内存中检查，复用项目工具已有的日志和缓存机制。
- 清理本地目录时，先核实文件用途、运行中的进程和目录联接。仅移除不再使用的联接本身，禁止递归清理联接目标。不得删除正在使用的浏览器配置、服务日志、技能和工具配置、`.mysql/` 数据、有效备份及部署记录。
- 不保存临时文件。检索资料、解析结果、调试输出、检查截图和一次性验证脚本应在内存、标准输入或工具输出中处理，不另存到项目目录、`.tmp` 或系统临时目录。
- 不保留仅用于本次问题修复、临时测试、调试验证、批量替换、历史数据回填或一次性迁移的脚本文件。通过内存或标准输入执行，不为这些操作新增常驻 npm 命令或操作文档。
- 任务结束前检查并清理本次产生的一次性脚本、对应的 npm 命令和失效文档说明。保留当前构建和部署依赖的脚本及 Prisma 迁移历史文件。
- 功能开发默认不新增或保留独立测试脚本和对应的 npm 命令。仅保留需要持续验证的核心回归测试，重点覆盖登录鉴权与权限隔离、支付及权益、作答防泄题与判分、答卷恢复和历史数据保护。优先复用现有核心测试，避免为单个页面、内容批次、历史修复或一次性验收单独建脚本。清理过时或重复的测试时，同步移除相关命令和失效文档说明。
- 只写入本次任务需要交付的正式代码、正式资源和需求文档；不另存临时下载、日志、备份副本或核查报告。工具必需的运行缓存和项目正常构建产物沿用现有机制，不额外复制留档。
- 如本次任务误生成临时文件，结束前仅清理可确认由本次任务创建的临时文件。不得删除或覆盖正式代码、需求文档、用户已有文件或其他任务的文件。
- 本规则同样适用于所有子 agent。只有用户明确要求保留某项临时产物时，才按其指定范围和位置保存。

## 改动范围与实现原则

- 只修改本次需求和已确认问题所必需的内容，不扩展到无关业务，不顺带重构，也不提前建设未来可能需要的能力。
- 以现有代码、真实数据、实际调用链和测试为依据。不要为了理论上可能、但当前系统没有证据表明会发生的情况增加额外逻辑或分支。
- 除非现有代码或测试明确要求，不添加 fallback、额外的 `try/catch`、`try/except` 或兼容层；不为假设性的 edge case 增加分支。
- 一次性的数据修正使用项目已有的数据访问方式完成，不为单次操作新增长期保留的业务方法、维护模式或通用接口，除非用户明确要求。
- 简化实现时保留当前业务实际依赖的校验和错误处理，不以减少代码为由删除必要行为。
- 除非用户明确要求，不新增审阅记录、检查记录、核查报告等文档。必要说明可以直接更新现有文档结构中的相关内容。

## 项目概述

这是一个面向 G5 入学考试的在线测验与学习 Web 应用。当前产品重点包括：

- 试卷与题库管理
- 结构化题目存储与渲染
- 在线练习、考试作答、错题复习与诊断报告
- 教学大纲管理以及题目与教学大纲的映射
- 会员、权益与后台管理操作

真题仅支持标准 JSON 导入。

## 技术栈与目录结构

- 后端：Express + TypeScript + Prisma + MySQL
- 前端：Vue 3 Composition API + TypeScript + Pinia + Element Plus + KaTeX + SCSS
- 构建工具：Vite
- 前后端通信：Axios，通过统一 API 层调用

```text
api/
├─ prisma/
│  ├─ schema.prisma       # 数据模型
│  └─ migrations/         # Prisma 迁移
├─ scripts/               # 本地开发、数据迁移和维护脚本
└─ src/
   ├─ constants/          # 业务常量与枚举
   ├─ middleware/         # Express 中间件
   ├─ routes/             # HTTP 接口与参数边界
   ├─ services/           # 业务服务与 Prisma Client
   └─ utils/              # JSON、题目同步等通用逻辑

quiz-web/src/
├─ api/                   # 前端 API 类型与请求函数
├─ components/            # 项目级公共组件
├─ views/                 # 业务页面
├─ stores/                # Pinia 状态管理
├─ router/                # 路由配置
├─ utils/                 # 请求、格式化等工具
└─ types/                 # 公共 TypeScript 类型

文档/
├─ 1-开发规范.md           # 编码、数据库、API 和组件规范
├─ 3.1 技术实现方案详解.md # 题目渲染等技术实现
├─ 3.2 数据库构建.md       # 数据模型与迁移记录
└─ 3.4 真题JSON导入技术方案.md # 真题 JSON 导入与校验
```

详细模块关系与业务架构参见 `文档/项目架构.md`。

## 命令

```bash
# 后端（api/）
cd api
npm run dev          # 在 :3001 启动开发服务器（tsx watch）
npm run build        # TypeScript 编译
.\node_modules\.bin\prisma.cmd migrate dev --name <desc> --schema prisma/schema.prisma
.\node_modules\.bin\prisma.cmd migrate status --schema prisma/schema.prisma
.\node_modules\.bin\prisma.cmd studio --schema prisma/schema.prisma

# 前端（quiz-web/）
cd quiz-web
npm run dev          # 在 :5173 启动 Vite 开发服务器
npm run build        # 类型检查 + 生产构建
npm run type-check   # 仅运行 vue-tsc 类型检查
npm run lint         # ESLint + Oxlint
npm run format       # Prettier
```

在 Windows 上，如果 PowerShell 阻止运行 `npm.ps1` 或 `npx.ps1`，请使用 `npm.cmd` 或 `npx.cmd`。

### Windows 开发注意事项

请遵循以下规则，避免反复遇到 Windows、Prisma 与工具链问题：

- 优先在 `api/` 中使用项目本地的 Prisma 命令：`.\node_modules\.bin\prisma.cmd ...`。这样可以避免 `npx` 尝试访问 npm registry 或写入用户级缓存目录。
- 如果 `prisma generate` 在重命名 `query_engine-windows.dll.node` 时因 `EPERM` 失败，说明正在运行的 Node/API 进程占用了 Prisma 引擎 DLL。请先停止后端进程，再重新运行 `.\node_modules\.bin\prisma.cmd generate --schema prisma/schema.prisma`。
- 不要让客户端持续处于 `PRISMA_GENERATE_NO_ENGINE=1` 模式。该模式只能作为临时诊断手段；完成工作前必须按正常方式重新生成。
- 如果环境不支持交互操作，导致 `prisma migrate dev` 拒绝运行，请使用非交互式 Prisma 迁移流程：通过 `prisma migrate diff` 创建迁移 SQL，将其放入 `api/prisma/migrations/<timestamp_name>/migration.sql`，然后使用 `prisma migrate deploy` 应用迁移。
- MySQL 迁移 SQL 文件必须使用不带 BOM 的 UTF-8 编码。`migration.sql` 开头的 BOM 可能导致 MySQL 在影子数据库中于 `-- CreateTable` 附近报语法错误。
- 遇到 MySQL 影子数据库错误时，本地开发环境可能需要向本地开发用户授予创建/删除影子数据库的权限。该要求仅适用于本地 MySQL；生产环境 RDS 应使用最小权限的部署凭据。
- 通过工具调用启动的长时间运行开发服务器可能会因命令超时而被终止。优先从普通用户终端启动：`api/scripts/start-mysql-local.cmd`、`api/scripts/start-api-dev.cmd`，以及 `cd quiz-web && npm.cmd run dev`。
- 通过端口和健康检查验证服务：`netstat -ano | findstr ":3001 :5173 :3307"` 和 `Invoke-WebRequest -UseBasicParsing http://localhost:3001/api/health`。
- 在 PowerShell 单行命令中，将 Prisma 的 `$disconnect()` 转义为 ``prisma.`$disconnect()``，或将脚本放入文件中。否则 `$disconnect` 会被当作 PowerShell 变量处理。

## 架构

### 题目渲染链路

修改题目展示前，应先查阅 `文档/3.1 技术实现方案详解.md` 中的题目渲染说明，不要在页面中重复实现 LaTeX、图片或题干渲染逻辑。

### API 响应格式

所有后端接口必须返回：

```ts
{
  success: boolean
  code: number | string
  errMsg: string
  data: T
}
```

成功时使用 `code: 0`，通用失败使用 `code: 1`，业务错误使用可读的字符串错误码，例如 `AUTH_WRONG`。前端 `request.ts` 会解包 `data`；服务端确认登录会话失效时，前端清除认证状态并返回首页。

### 前端 API 层

所有后端调用必须通过 `quiz-web/src/api/` 下的模块函数发起。不要在 Vue 页面或任意 `.ts` 文件中直接调用 `request.get/post`。

API 模块应先定义类型，再定义 API 函数。使用 `src/utils/request.ts` 中的 `callApi<T>(config)`，并始终指定：

- `method`
- `url`
- 需要时指定 `params` 或 `body`

`callApi<T>()` 始终返回统一响应包中已解包的 `data`。业务页面不得访问 Axios 的完整响应或 `error.response`；页面需要保留错误信息或按错误码分支时，使用 `request.ts` 提供的公共错误辅助函数。

### 分页

分页列表统一使用 `quiz-web/src/components/AppPagination.vue`，页面不得直接使用 `el-pagination` 或重复实现分页控件。分页参数、响应结构以及搜索与筛选状态规则遵循 `文档/1-开发规范.md`。

### 前端组件复用

前端优先复用 `quiz-web/src/components/` 中已有的项目组件，其次使用 Element Plus。两者不能满足需求时，优先封装可复用的项目组件；原生 HTML/CSS 实现仅用于简单语义结构或必要的定制场景。具体规则遵循 `文档/1-开发规范.md`。

## 数据模型

当前 Prisma 模型包括：

```text
Paper
Question
User
AuthSession
EmailVerificationChallenge
DiagnosticSession
ExamRecord
AnswerRecord
DiagnosticReportTask
DiagnosticReport
SyllabusNode
Syllabus
RevenueCost
MembershipPlan
UserMembership
EntitlementConfig
```

参见 `api/prisma/schema.prisma` 和 `文档/3.2 数据库构建.md`。以 Prisma schema 为当前模型的最终依据。

## 数据库规则

- `Question` 是业务查询、考试、报告和错题本唯一的官方题目数据源。
- 诊断试卷与独立试题库共用 `Question` 结构：`content` 保存 `blocks/options/images`，`solution` 保存 `answer` 与学习解析，`meta` 仅保存来源及扩展。检索、关联和管理标量列保留；统一文档由 `formatQuestionDocument` 聚合为 `id/code/content/solution/meta`，`title` 和分类进入文档 `content`，题号/模块/管理信息进入文档 `meta`。不得恢复 `attemptPayload`、旧 `Question.options/answer/syllabusPoints` 列或在 `meta` 重复保存正文解析；作答接口必须经 `formatQuestionForAttempt` 的嵌套白名单过滤且不得查询 `solution`。
- `Paper.questions` 仅用于旧版兼容和数据回填输入。新业务不得从中读取题目，也不得向其中保存或更新题目内容；兼容和回填流程可以清空该字段。
- 创建或更新题目的 JSON 导入流程和题目编辑流程必须通过 `syncPaperQuestions` 写入。
- 所有数据库访问必须通过 `api/src/services/prisma.ts` 中的 Prisma Client 完成；不要使用原始 SQL。
- 用户明确授权的一次性数据维护可直接通过上述 Prisma Client 执行，不必为此扩展 `syncPaperQuestions`；JSON 导入和题目编辑流程仍遵循统一写入入口。
- 排序查询结果时优先使用数据库的 `orderBy`；前端排序仅作为兜底方案。
- Prisma `Json`/`Json?` 字段必须写入对应的结构化 JSON 值，不要预先 `JSON.stringify`。仅在读取旧数据时使用 `api/src/utils/jsonField.ts` 兼容字符串 JSON。输入校验、异常处理、历史复制和验收规则统一遵循 `文档/1-开发规范.md` 第 2.2.1 至 2.2.4 节。
- 需要关联数据时优先使用 Prisma 的 `include` 或 `select`，避免 N+1 查询。
- 角色、状态、套餐和考试类型应复用 `api/src/constants/` 中的集中定义，不要新增散落的硬编码字符串。
- 不要在一个字段中混合多种语义：`role` 仅表示身份；会员与权益以 `UserMembership` 和权益 API 为唯一依据。

### Schema 变更

部署含 `20261014010000_unify_question_meta` 的后端版本前，必须暂停题目写入，保留仍包含旧列的 Prisma Client，先执行 `npm run migrate:question-meta -- --dry-run --environment=<目标环境>`，再执行 `--apply --confirm=MERGE_QUESTION_META --environment=<目标环境>`。脚本必须完成全量备份、零冲突审计及合并验证后，才可执行删列迁移和 `prisma generate`。不得先运行会覆盖旧 Client 的 `npm ci` / `prisma generate` 后跳过回填；新空数据库不需要数据回填。完整步骤见 `文档/3.技术文档/3.12 统一题目数据结构.md`。

部署 `content/solution/meta` 版本必须再分两阶段：先在独立维护目录准备仅截至 `20261014020000_add_question_content_solution` 的原样迁移副本，通过 Prisma 加列并用 `api/prisma/question-content-stage.prisma` 生成同时含新旧列的 Client；执行 `npm run migrate:question-content -- --dry-run --environment=<目标环境>` 和 `--apply --confirm=SPLIT_QUESTION_CONTENT --environment=<目标环境>`，完成全量备份、零冲突审计和逐题无损验证后，才能对完整迁移目录执行 `20261014030000_finalize_question_content_solution` 及最终 `prisma generate`。不得在回填前对完整目录直接 `migrate deploy`，不得修改或删除仓库原有迁移文件来跳过阶段。暂停应用直至最终 Client、构建及历史记录校验成功；新空库可直接执行完整迁移。

每次修改 Prisma schema 时：

1. 更新 `api/prisma/schema.prisma`。
2. 按“Windows 开发注意事项”中的交互式或非交互式流程生成并应用迁移；不要使用 `prisma db push`。
3. 运行 `.\node_modules\.bin\prisma.cmd migrate status --schema prisma/schema.prisma`。
4. 同步更新 `文档/3.2 数据库构建.md` 中的模型和字段。
5. 如果必须迁移历史数据，请先编写并验证迁移/回填脚本，再删除旧字段。

除非通过 Prisma 迁移命令生成，或正在执行经过明确审核的迁移历史修复，否则不要手动创建或删除 `api/prisma/migrations/` 下的文件。误用 `db push` 时，按照 `文档/1-开发规范.md` 修复迁移历史。

## 注释与文件头规则

- 路由注释放在路由定义上方，不要放在行尾。
- 路由注释仅使用简短的页面标签；不要使用装饰性分隔线，也不要写冗长的功能描述。
- 路由层级通过嵌套的 `children` 表达，不通过注释前缀表达。
- 文件中自行定义的具名 `function`、函数表达式、业务事件处理函数和 Vue `computed` 应在定义上方添加一行注释，说明业务职责、数据来源、派生规则或上下文原因。
- 页面初始化、业务来源切换、数据持久化和关键流程导航等调用，应在方法定义或关键调用上方说明其承接的业务流程。
- 注释应解释业务意图或“为什么”，不要复述函数名及代码表面行为；简单内联回调、框架钩子参数和语义完全清晰的通用工具函数可以不写注释。
- 不要留下无明确结束条件的 `TODO` 注释。如确有需要，请注明日期或清晰的触发条件。
- Vue 组件和工具文件应以一行文件头开头，说明其用途及使用位置。
- 详细适用范围和示例遵循 `文档/1-开发规范.md`。

## 部署

生产部署使用 `quiztestdemo-deploy` skill。正常生产部署使用 Prisma 迁移，不使用 `db push`，并且必须保留：

- `/opt/quiz/api/.env`
- RDS MySQL 中的生产数据库数据；新的生产部署不得依赖 `/opt/quiz/data/prod.db`

保留服务器 `.env` 不代表忽略配置演进。每次部署后端前必须先备份现有 `.env`，根据 `api/.env.example` 合并新增配置，并在目标服务器的仓库目录执行：

```bash
cd /opt/quiz/repo/api
API_ENV_FILE=/opt/quiz/api/.env npm run validate:runtime
```

该命令必须成功验证目标运行环境、数据库连接和 SMTP 登录后，才能执行 PM2 重载。测试和线上环境必须显式提供 `API_RUNTIME_ENV`、`JWT_SECRET`、`EMAIL_CODE_SECRET`、`VISITOR_IP_HASH_SECRET`、`SMTP_USER`、`SMTP_PASS` 和 `MAIL_FROM`；不得依赖本地默认值。部署完成后还需验证 `/api/health` 和至少一条依赖数据库的只读接口。

严格临时练习快照版本上线前，必须在目标数据库执行 `npm run cleanup:legacy-temporary-practice -- --dry-run`。如果发现旧格式记录，先完成生产数据库备份并向用户报告答卷数、影响用户数和考试类型分布；只有在用户明确批准删除后，才能执行带固定确认短语的 `--apply` 命令。该操作会删除旧临时练习答卷并同步重算相关错题汇总，不得在部署过程中静默执行或跳过审计。

部署报告仅生成到被 Git 忽略的本地目录中。邮件发送账号、收件人和 SMTP 配置必须来自 `.env.deploy.local`，不得写入仓库；仅在用户明确要求发送时使用。
