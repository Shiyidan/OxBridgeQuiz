<!-- 模考中心首页：提供公开模考目录、会员锁定、个人记录、成绩概览与官方考期倒计时。 -->
<template>
  <div class="mock-exam-page">
    <NavBar />

    <main class="mock-exam-shell">
      <img :src="mockBackgroundUrl" class="mock-exam-background" alt="" aria-hidden="true" />
      <header class="mock-hero">
        <div class="mock-hero__copy">
          <div class="mock-hero__title">
            <h1>{{ t('模考中心') }}</h1>
            <GuestExamSwitcher />
          </div>
          <p>{{ t('按正式考试结构完成整卷训练，熟悉节奏，追踪每一次进步。') }}</p>
        </div>
        <div class="mock-hero__structure" :aria-label="t('当前考试结构')">
          <span>{{ t(activeExamType) }}</span>
          <strong>{{ t(examStructure.title) }}</strong>
          <small>{{ t(examStructure.description) }}</small>
        </div>
      </header>

      <div class="mock-layout">
        <section class="mock-content" :aria-label="t('模考中心内容')">
          <div class="mock-tabs" role="tablist" :aria-label="t('模考中心页面')">
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'catalog'"
              :class="{ 'is-active': activeTab === 'catalog' }"
              @click="selectTab('catalog')"
            >
              {{ t('模拟套卷') }}
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'modules'"
              :class="{ 'is-active': activeTab === 'modules' }"
              @click="selectTab('modules')"
            >
              {{ t('单项模考') }}
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'records'"
              :class="{ 'is-active': activeTab === 'records' }"
              @click="selectTab('records')"
            >
              {{ t('我的模考记录') }}
            </button>
          </div>

          <template v-if="activeTab === 'catalog'">
            <div class="catalog-toolbar">
              <form class="catalog-search" role="search" @submit.prevent="applySearch">
                <el-icon aria-hidden="true"><Search /></el-icon>
                <input
                  v-model="keywordDraft"
                  type="search"
                  maxlength="80"
                  :placeholder="t('搜索试卷名称或编号')"
                  :aria-label="t('搜索模拟试卷')"
                />
                <button type="submit">{{ t('搜索') }}</button>
              </form>
              <div v-if="auth.isLoggedIn" class="catalog-filters" :aria-label="t('试卷状态筛选')">
                <button
                  v-for="option in catalogStatusOptions"
                  :key="option.value"
                  type="button"
                  :class="{ 'is-active': catalogStatus === option.value }"
                  @click="selectCatalogStatus(option.value)"
                >
                  {{ t(option.label) }}
                </button>
              </div>
            </div>

            <div v-if="catalogLoading" class="state-panel" aria-live="polite">
              <span class="state-panel__spinner" aria-hidden="true"></span>
              <strong>{{ t('正在加载 {p0} 模拟试卷', { p0: t(activeExamType) }) }}</strong>
              <p>{{ t('正在同步已发布试卷与当前权限。') }}</p>
            </div>

            <div v-else-if="catalogError" class="state-panel state-panel--error">
              <el-icon aria-hidden="true"><Warning /></el-icon>
              <strong>{{ t('模考目录暂时无法加载') }}</strong>
              <p>{{ translateInterfaceError(catalogError) }}</p>
              <div class="state-panel__actions">
                <AppButton
                  type="secondary"
                  size="small"
                  :icon="RefreshRight"
                  @click="loadCatalog"
                  >{{ t('重新加载') }}</AppButton
                >
              </div>
            </div>

            <div v-else-if="!papers.length" class="state-panel">
              <el-empty :description="t('暂无可用模拟卷')" :image-size="72" />
              <p v-if="keyword || catalogStatus !== 'all'">
                {{ t('当前条件下没有试卷，可以清除筛选后重试。') }}
              </p>
              <p v-else>
                {{ t('后台发布 {p0} 模考卷后会显示在这里。', { p0: t(activeExamType) }) }}
              </p>
              <div class="state-panel__actions" v-if="keyword || catalogStatus !== 'all'">
                <AppButton type="secondary" size="small" @click="clearCatalogFilters">{{
                  t('清除筛选')
                }}</AppButton>
              </div>
            </div>

            <div v-else class="paper-list">
              <article
                v-for="paper in papers"
                :id="`mock-paper-${paper.id}`"
                :key="paper.id"
                class="paper-card"
                tabindex="-1"
                :class="{
                  'paper-card--located': locatedPaperId === paper.id,
                  'paper-card--locked': isPaperLocked(paper),
                  'paper-card--offline': paper.publicationStatus !== 'published',
                }"
              >
                <div class="paper-card__accent" aria-hidden="true"></div>
                <div class="paper-card__main">
                  <div class="paper-card__heading">
                    <div>
                      <div class="paper-card__badges">
                        <span>{{ t(formatMockPaperSequenceNo(paper.sequenceNo)) }}</span>
                        <span
                          :class="
                            paper.accessTier === PAPER_ACCESS_TIER.FREE
                              ? 'paper-badge--free'
                              : 'paper-badge--member'
                          "
                        >
                          <el-icon v-if="paper.accessTier !== PAPER_ACCESS_TIER.FREE">
                            <Lock />
                          </el-icon>
                          {{
                            t(paper.accessTier === PAPER_ACCESS_TIER.FREE ? '免费卷' : '会员专享')
                          }}
                        </span>
                        <span v-if="paper.publicationStatus !== 'published'">{{
                          t('已下线')
                        }}</span>
                      </div>
                      <h2>{{ t(paper.title) }}</h2>
                    </div>
                    <div v-if="isPaperLocked(paper)" class="paper-card__lock-copy">
                      <el-icon aria-hidden="true"><Lock /></el-icon>
                      <span>
                        {{
                          t(
                            hasPendingDailyCard
                              ? `可使用免费日卡，或开通 ${paper.examType} 会员解锁`
                              : `开通 ${paper.examType} 会员后解锁新模考`,
                          )
                        }}
                      </span>
                    </div>
                  </div>

                  <div class="paper-card__facts">
                    <span>
                      <el-icon aria-hidden="true"><Document /></el-icon
                      >{{ t('{p0} 题', { p0: t(paper.totalQuestions) }) }}</span
                    >
                    <span>
                      <el-icon aria-hidden="true"><Clock /></el-icon>
                      {{ t(formatDuration(paper.durationSeconds)) }}
                    </span>
                    <span>
                      <el-icon aria-hidden="true"><Collection /></el-icon>
                      {{ t(formatModuleNames(paper)) }}
                    </span>
                  </div>

                  <div v-if="auth.isLoggedIn" class="paper-card__progress">
                    <span v-if="paper.completedCount > 0" class="progress-completed">{{
                      t('已完成 {p0} 次', { p0: paper.completedCount })
                    }}</span>
                    <AppButton
                      v-if="paper.inProgressCount > 0"
                      type="link"
                      size="mini"
                      class="progress-pending"
                      :aria-label="t('查看{p0}的未完成记录', { p0: t(paper.title) })"
                      @click="openPendingRecords(paper, 'full')"
                      >{{ t('未完成 {p0} 场', { p0: paper.inProgressCount }) }}</AppButton
                    >
                    <span v-if="paper.bestScore !== null" class="progress-score"
                      >{{ t('最佳') }}<strong>{{ t(formatScore(paper.bestScore)) }}</strong>
                    </span>
                    <span v-if="paper.inProgressCount === 0 && paper.completedCount === 0">{{
                      t('尚未开始')
                    }}</span>
                  </div>
                  <div v-else class="paper-card__progress paper-card__progress--guest">
                    {{ t('登录后可保存进度、成绩和诊断报告') }}
                  </div>
                </div>

                <div class="paper-card__actions">
                  <AppButton
                    size="medium"
                    :loading="startingTargetId === paper.id"
                    :icon="Lock"
                    v-if="isPaperLocked(paper) && hasPendingDailyCard"
                    :disabled="paper.publicationStatus !== 'published'"
                    @click="handleDailyCardForPaper(paper)"
                    >{{ t('使用免费日卡') }}</AppButton
                  >
                  <AppButton
                    size="medium"
                    :type="isPaperLocked(paper) && hasPendingDailyCard ? 'secondary' : 'primary'"
                    :icon="isPaperLocked(paper) ? Lock : ArrowRight"
                    :icon-position="isPaperLocked(paper) ? 'left' : 'right'"
                    :loading="startingTargetId === paper.id"
                    :disabled="paper.publicationStatus !== 'published'"
                    @click="handlePaperPrimaryAction(paper)"
                  >
                    {{ t(paperPrimaryAction(paper)) }}
                  </AppButton>
                  <AppButton
                    size="medium"
                    v-if="paper.completedCount > 0 && paper.latestCompletedExamRecordId"
                    type="secondary"
                    @click="openPaperReport(paper)"
                    >{{ t('查看报告') }}</AppButton
                  >
                </div>
              </article>
            </div>

            <AppPagination
              v-if="catalogPagination.total > 0"
              v-model:page="catalogPage"
              v-model:page-size="catalogPageSize"
              :total="catalogPagination.total"
              :page-sizes="[5, 10, 20]"
              @page-change="loadCatalog"
              @page-size-change="handleCatalogPageSizeChange"
            />
          </template>

          <template v-else-if="activeTab === 'modules'">
            <div class="catalog-toolbar catalog-toolbar--modules">
              <form class="catalog-search" role="search" @submit.prevent="applyModuleSearch">
                <el-icon aria-hidden="true"><Search /></el-icon>
                <input
                  v-model="moduleKeywordDraft"
                  type="search"
                  maxlength="80"
                  :placeholder="t('搜索单项名称或所属套卷')"
                  :aria-label="t('搜索单项模考')"
                />
                <button type="submit">{{ t('搜索') }}</button>
              </form>
              <div class="module-toolbar-filters">
                <el-select
                  v-model="moduleCode"
                  class="module-filter-select"
                  :placeholder="t('全部 Module')"
                  :aria-label="t('Module 或 Paper 筛选')"
                  @change="handleModuleCodeChange"
                >
                  <el-option
                    v-for="option in moduleCodeOptions"
                    :key="option.value"
                    :label="t(option.label)"
                    :value="option.value"
                  />
                </el-select>
                <div v-if="auth.isLoggedIn" class="catalog-filters" :aria-label="t('单项状态筛选')">
                  <button
                    v-for="option in catalogStatusOptions"
                    :key="option.value"
                    type="button"
                    :class="{ 'is-active': moduleStatus === option.value }"
                    @click="selectModuleStatus(option.value)"
                  >
                    {{ t(option.label) }}
                  </button>
                </div>
              </div>
            </div>

            <div v-if="modulesLoading" class="state-panel" aria-live="polite">
              <span class="state-panel__spinner" aria-hidden="true"></span>
              <strong>{{ t('正在加载 {p0} 单项模考', { p0: t(activeExamType) }) }}</strong>
              <p>{{ t('正在同步可独立考试的 Module/Paper。') }}</p>
            </div>

            <div v-else-if="modulesError" class="state-panel state-panel--error">
              <el-icon aria-hidden="true"><Warning /></el-icon>
              <strong>{{ t('单项模考暂时无法加载') }}</strong>
              <p>{{ translateInterfaceError(modulesError) }}</p>
              <div class="state-panel__actions">
                <AppButton
                  type="secondary"
                  size="small"
                  :icon="RefreshRight"
                  @click="loadModules"
                  >{{ t('重新加载') }}</AppButton
                >
              </div>
            </div>

            <div v-else-if="!modules.length" class="state-panel">
              <el-icon aria-hidden="true"><Document /></el-icon>
              <strong>{{ t('暂无可用单项模考') }}</strong>
              <p v-if="moduleKeyword || moduleCode || moduleStatus !== 'all'">
                {{ t('当前条件下没有单项，可以清除筛选后重试。') }}
              </p>
              <p v-else>{{ t('后台发布可用 Module/Paper 后会显示在这里。') }}</p>
              <div
                class="state-panel__actions"
                v-if="moduleKeyword || moduleCode || moduleStatus !== 'all'"
              >
                <AppButton type="secondary" size="small" @click="clearModuleFilters">{{
                  t('清除筛选')
                }}</AppButton>
              </div>
            </div>

            <div v-else class="paper-list">
              <article
                v-for="module in modules"
                :key="module.id"
                class="paper-card paper-card--module"
                :class="{
                  'paper-card--locked': isModuleLocked(module),
                  'paper-card--offline': module.publicationStatus !== 'published',
                }"
              >
                <div class="paper-card__accent" aria-hidden="true"></div>
                <div class="paper-card__main">
                  <div class="paper-card__heading">
                    <div>
                      <div class="paper-card__badges">
                        <span>{{ t(formatMockPaperSequenceNo(module.sequenceNo)) }}</span>
                        <span
                          :class="
                            module.accessTier === PAPER_ACCESS_TIER.FREE
                              ? 'paper-badge--free'
                              : 'paper-badge--member'
                          "
                        >
                          <el-icon v-if="module.accessTier !== PAPER_ACCESS_TIER.FREE">
                            <Lock />
                          </el-icon>
                          {{
                            t(module.accessTier === PAPER_ACCESS_TIER.FREE ? '免费' : '会员专享')
                          }}
                        </span>
                        <span class="paper-badge--module">{{ t(module.label) }}</span>
                      </div>
                      <h2>{{ t(module.title) }}</h2>
                    </div>
                    <div v-if="isModuleLocked(module)" class="paper-card__lock-copy">
                      <el-icon aria-hidden="true"><Lock /></el-icon>
                      <span>{{
                        t('开通 {p0} 会员后解锁单项模考', { p0: t(module.examType) })
                      }}</span>
                    </div>
                  </div>

                  <div class="paper-card__facts">
                    <span>
                      <el-icon aria-hidden="true"><Document /></el-icon
                      >{{ t('{p0} 题', { p0: t(module.totalQuestions) }) }}</span
                    >
                    <span>
                      <el-icon aria-hidden="true"><Clock /></el-icon>
                      {{ t(formatDuration(module.durationSeconds)) }}
                    </span>
                    <span>
                      <el-icon aria-hidden="true"><Collection /></el-icon>
                      {{ t(module.label) }}
                    </span>
                    <span v-if="module.fullExamReady" class="paper-card__suite-link"
                      >{{ t('已组成')
                      }}<AppButton
                        type="link"
                        size="mini"
                        :aria-label="t('查看所属套卷：{p0}', { p0: t(module.sourcePaperTitle) })"
                        @click="openSourcePaper(module)"
                      >
                        {{ t(module.sourcePaperTitle) }} ·
                        {{ t(formatMockPaperSequenceNo(module.sourcePaperSequenceNo)) }}
                      </AppButton>
                    </span>
                    <span v-else>{{ t('目前无所属模拟套卷') }}</span>
                  </div>

                  <div v-if="auth.isLoggedIn" class="paper-card__progress">
                    <span v-if="module.completedCount > 0" class="progress-completed">{{
                      t('单项已完成 {p0} 次', { p0: module.completedCount })
                    }}</span>
                    <AppButton
                      v-if="module.inProgressCount > 0"
                      type="link"
                      size="mini"
                      class="progress-pending"
                      :aria-label="t('查看{p0}的未完成记录', { p0: t(module.title) })"
                      @click="openPendingRecords(module, 'single')"
                      >{{ t('未完成 {p0} 场', { p0: module.inProgressCount }) }}</AppButton
                    >
                    <span v-if="module.bestScore !== null" class="progress-score"
                      >{{ t('最佳') }}<strong>{{ t(formatScore(module.bestScore)) }}</strong>
                    </span>
                    <span v-if="module.practicedInFull" class="practice-mark">{{
                      t('已在模拟套卷练习')
                    }}</span>
                    <span
                      v-if="
                        module.inProgressCount === 0 &&
                        module.completedCount === 0 &&
                        !module.practicedInFull
                      "
                      >{{ t('尚未练习') }}</span
                    >
                  </div>
                  <div v-else class="paper-card__progress paper-card__progress--guest">
                    {{ t('登录后可保存单项进度和成绩') }}
                  </div>
                </div>

                <div class="paper-card__actions">
                  <AppButton
                    size="medium"
                    :loading="startingTargetId === module.id"
                    :icon="Lock"
                    v-if="isModuleLocked(module) && hasPendingDailyCard"
                    @click="handleDailyCardForModule(module)"
                    >{{ t('使用免费日卡') }}</AppButton
                  >
                  <AppButton
                    size="medium"
                    :type="isModuleLocked(module) && hasPendingDailyCard ? 'secondary' : 'primary'"
                    :icon="isModuleLocked(module) ? Lock : ArrowRight"
                    :icon-position="isModuleLocked(module) ? 'left' : 'right'"
                    :loading="startingTargetId === module.id"
                    @click="handleModulePrimaryAction(module)"
                  >
                    {{ t(modulePrimaryAction(module)) }}
                  </AppButton>
                </div>
              </article>
            </div>

            <AppPagination
              v-if="modulePagination.total > 0"
              v-model:page="modulePage"
              v-model:page-size="modulePageSize"
              :total="modulePagination.total"
              :page-sizes="[5, 10, 20]"
              @page-change="loadModules"
              @page-size-change="handleModulePageSizeChange"
            />
          </template>

          <template v-else>
            <div v-if="!auth.isLoggedIn" class="login-gate">
              <span class="login-gate__icon" aria-hidden="true"
                ><el-icon><UserFilled /></el-icon
              ></span>
              <h2>{{ t('登录后查看模考记录') }}</h2>
              <p>{{ t('未完成进度、历次成绩、报告和错题都保存在你的账号中。') }}</p>
              <div class="state-panel__actions">
                <AppButton @click="requireLogin">{{ t('立即登录') }}</AppButton>
              </div>
            </div>

            <template v-else>
              <div class="record-toolbar">
                <div>
                  <strong>{{ t('我的 {p0} 模考', { p0: t(activeExamType) }) }}</strong>
                  <span>{{ t('每场答卷独立保存，未完成数量不受限制。') }}</span>
                </div>
                <div class="record-filter-groups">
                  <div class="record-mode-switch" :aria-label="t('模考类型')">
                    <button
                      v-for="option in recordModeOptions"
                      :key="option.value"
                      type="button"
                      :class="{ 'is-active': recordMode === option.value }"
                      @click="selectRecordMode(option.value)"
                    >
                      {{ t(option.label) }}
                    </button>
                  </div>
                  <div class="record-status-switch" :aria-label="t('记录状态')">
                    <button
                      type="button"
                      :class="{ 'is-active': recordStatus === 'in_progress' }"
                      @click="selectRecordStatus('in_progress')"
                    >
                      {{ t('进行中') }}
                    </button>
                    <button
                      type="button"
                      :class="{ 'is-active': recordStatus === 'completed' }"
                      @click="selectRecordStatus('completed')"
                    >
                      {{ t('已完成') }}
                    </button>
                  </div>
                </div>
              </div>

              <div v-if="recordsLoading" class="state-panel">
                <span class="state-panel__spinner" aria-hidden="true"></span>
                <strong>{{ t('正在加载模考记录') }}</strong>
              </div>
              <div v-else-if="recordsError" class="state-panel state-panel--error">
                <el-icon aria-hidden="true"><Warning /></el-icon>
                <strong>{{ t('模考记录暂时无法加载') }}</strong>
                <p>{{ translateInterfaceError(recordsError) }}</p>
                <div class="state-panel__actions">
                  <AppButton type="secondary" size="small" @click="loadRecords">{{
                    t('重新加载')
                  }}</AppButton>
                </div>
              </div>
              <div v-else-if="!records.length" class="state-panel">
                <el-empty :description="t('当前无模考记录')" :image-size="72" />
              </div>
              <div v-else class="record-list">
                <article
                  v-for="record in records"
                  :id="`mock-record-${record.examRecordId}`"
                  :key="record.examRecordId"
                  class="record-card"
                  :class="{ 'record-card--located': locatedRecordId === record.examRecordId }"
                  tabindex="-1"
                >
                  <div class="record-card__top">
                    <div>
                      <div class="record-card__meta">
                        <span>{{ t(formatMockPaperSequenceNo(record.sequenceNo)) }}</span>
                        <b v-if="record.mode === 'single'" data-mode="single">{{ t('单项模考') }}</b>
                      </div>
                      <div class="record-card__title-line">
                        <h2>{{ t(record.paperTitle) }}</h2>
                        <b v-if="record.mode === 'full'">{{ t('模拟套卷') }}</b>
                        <small v-if="record.mode === 'single'"
                          >{{ t('所属套卷：{p0}', { p0: t(record.sourcePaperTitle) }) }}
                        </small>
                      </div>
                    </div>
                    <em :data-status="record.status">
                      {{ t(record.status === 'in_progress' ? '进行中' : '已完成') }}
                    </em>
                  </div>
                  <div class="record-card__details">
                    <div class="record-card__summary">
                      <dl
                        :class="{
                          'record-card__stats--completed': record.status === 'completed',
                        }"
                      >
                        <div>
                          <dt>{{ t('开始时间') }}</dt>
                          <dd>{{ t(formatDateTime(record.startedAt)) }}</dd>
                        </div>
                        <div v-if="record.status === 'in_progress'">
                          <dt>{{ t('当前进度') }}</dt>
                          <dd>
                            {{
                              t('{p0} · {p1}/{p2} 题', {
                                p0: t(record.currentModuleLabel || '等待开始'),
                                p1: t(record.answeredCount),
                                p2: t(record.totalQuestions),
                              })
                            }}
                          </dd>
                        </div>
                        <template v-else>
                          <div>
                            <dt>{{ t('交卷时间') }}</dt>
                            <dd>{{ t(formatDateTime(record.submittedAt)) }}</dd>
                          </div>
                          <div>
                            <dt>{{ t('有效用时') }}</dt>
                            <dd>{{ t(formatDuration(record.durationSeconds)) }}</dd>
                          </div>
                          <div>
                            <dt>{{ t('正确率') }}</dt>
                            <dd>{{ t(formatAccuracy(record.accuracy)) }}</dd>
                          </div>
                          <div>
                            <dt>{{ t('答题结果') }}</dt>
                            <dd>
                              {{
                                t('{p0}/{p1} 题', {
                                  p0: t(record.correctCount),
                                  p1: t(record.totalQuestions),
                                })
                              }}
                            </dd>
                          </div>
                          <div
                            v-for="module in record.moduleScores"
                            :key="module.code"
                            class="record-card__module-stat"
                          >
                            <dt>{{ t(module.label) }}</dt>
                            <dd>
                              <strong>{{
                                t('{p0} 分', { p0: t(formatScore(module.score)) })
                              }}</strong>
                              <small>{{
                                t('{p0}/{p1} 题', {
                                  p0: t(module.correctCount),
                                  p1: t(module.totalQuestions),
                                })
                              }}</small>
                            </dd>
                          </div>
                        </template>
                        <div
                          v-if="
                            record.status === 'in_progress' ||
                            (record.mode === 'full' && activeExamType === 'TMUA') ||
                            !record.moduleScores.length
                          "
                        >
                          <dt>
                            {{ t(record.status === 'in_progress' ? '剩余时间' : '本次成绩') }}
                          </dt>
                          <dd>
                            {{
                              t(
                                record.status === 'in_progress'
                                  ? formatRemainingTime(record.remainingSeconds)
                                  : formatRecordScore(record),
                              )
                            }}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <div
                      class="record-card__actions"
                      :class="{
                        'record-card__actions--in-progress': record.status === 'in_progress',
                      }"
                    >
                      <AppButton
                        type="text"
                        class="record-card__abandon"
                        size="medium"
                        v-if="record.status === 'in_progress'"
                        @click="requestAbandon(record)"
                        >{{ t('放弃本次') }}</AppButton
                      >
                      <AppButton
                        type="secondary"
                        size="medium"
                        v-if="record.status !== 'in_progress'"
                        :disabled="record.wrongCount === 0 || wrongReviewChecking"
                        @click="openWrongReview(record)"
                      >
                        {{
                          t(
                            record.wrongCount === 0
                              ? '本场无错题'
                              : `错题回顾（${record.wrongCount}）`,
                          )
                        }}
                      </AppButton>
                      <AppButton
                        size="medium"
                        :icon="ArrowRight"
                        icon-position="right"
                        v-if="record.status === 'in_progress' || record.mode === 'full'"
                        :loading="retryingReportId === record.examRecordId"
                        @click="
                          record.status === 'in_progress'
                            ? continueRecord(record)
                            : openRecordReport(record)
                        "
                      >
                        {{
                          t(
                            record.status === 'in_progress'
                              ? '继续考试'
                              : reportActionLabel(record),
                          )
                        }}
                      </AppButton>
                    </div>
                  </div>
                </article>
              </div>

              <AppPagination
                v-if="recordPagination.total > 0"
                v-model:page="recordPage"
                v-model:page-size="recordPageSize"
                :total="recordPagination.total"
                :page-sizes="[5, 10, 20]"
                @page-change="loadRecords"
                @page-size-change="handleRecordPageSizeChange"
              />
            </template>
          </template>
        </section>

        <aside class="mock-sidebar" :aria-label="t('模考概览')">
          <section v-if="activeTab === 'modules'" class="overview-card module-guide-card">
            <div class="sidebar-card__heading">
              <span>{{ t('单项模考') }}</span>
              <small :data-exam-type="activeExamType">{{ t(activeExamType) }}</small>
            </div>
            <strong>{{ t('专注完成一个 Module/Paper') }}</strong>
            <p>{{ t('采用正式题量和正式时长，交卷后生成独立成绩与答题记录。') }}</p>
            <ul>
              <li>{{ t('与模拟套卷共用同一份题目。') }}</li>
              <li>{{ t('做过的内容会提示“已练习过”。') }}</li>
              <li>{{ t('单项成绩不计入整卷趋势。') }}</li>
            </ul>
          </section>

          <section v-else class="overview-card">
            <div class="sidebar-card__heading">
              <span>{{ t('冲刺概览') }}</span>
              <small :data-exam-type="activeExamType">{{ t(activeExamType) }}</small>
            </div>
            <div v-if="!auth.isLoggedIn" class="overview-login">
              <p>{{ t('登录后查看完成次数、最佳成绩和近五次趋势。') }}</p>
              <div class="state-panel__actions">
                <AppButton @click="requireLogin">{{ t('登录查看') }}</AppButton>
              </div>
            </div>
            <template v-else>
              <div class="overview-metrics">
                <div>
                  <span>{{ t('已完成') }}</span>
                  <strong>{{ t(overview?.completedCount ?? '--') }}</strong>
                  <small>{{ t('次模考') }}</small>
                </div>
                <div>
                  <span>{{ t(activeExamType === 'ESAT' ? '最佳单科' : '最佳成绩') }}</span>
                  <strong>{{ t(formatScore(overview?.bestScore)) }}</strong>
                  <small v-if="activeExamType === 'ESAT' && overview?.bestScoreModuleLabel">
                    {{ t(overview.bestScoreModuleLabel) }}
                    <template
                      v-if="overview.targetScore !== null && overview.targetScore !== undefined"
                      >{{ t('· 目标 {p0}', { p0: t(formatScore(overview.targetScore)) }) }}
                    </template>
                  </small>
                  <small
                    v-else-if="
                      overview?.targetScore !== null && overview?.targetScore !== undefined
                    "
                    >{{ t('目标 {p0}', { p0: t(formatScore(overview.targetScore)) }) }}
                  </small>
                  <small v-else>{{ t('尚未设置目标分') }}</small>
                </div>
              </div>
              <div class="trend-card">
                <div class="trend-card__title">
                  <span>{{ t('近五次趋势') }}</span>
                  <el-icon aria-hidden="true"><DataAnalysis /></el-icon>
                </div>
                <div v-if="overviewLoading" class="trend-card__empty">
                  {{ t('正在同步成绩...') }}
                </div>
                <div v-else-if="overviewError" class="trend-card__empty">
                  {{ t('趋势暂时无法加载') }}
                </div>
                <div v-else-if="!hasTrendData" class="trend-card__empty">
                  {{ t('完成模考后生成趋势') }}
                </div>
                <MockExamTrendChart v-else-if="overview" :overview="overview" />
              </div>
            </template>
          </section>

          <section class="countdown-card">
            <div class="countdown-card__icon" aria-hidden="true">
              <el-icon><Calendar /></el-icon>
            </div>
            <div class="countdown-card__copy">
              <span>{{ t('{p0} 考试倒计时', { p0: t(activeExamType) }) }}</span>
              <template v-if="countdown">
                <strong v-if="countdown.state === 'starts_today'">{{ t('今天考试') }}</strong>
                <strong v-else-if="countdown.state === 'active'">{{ t('考期进行中') }}</strong>
                <strong v-else
                  ><b>{{ t(countdown.daysRemaining) }}</b
                  >{{ t('天') }}</strong
                >
                <p>{{ t(examWindowLabel) }}</p>
                <small>{{ t('{p0} 官方考期', { p0: t(activeExamType) }) }}</small>
              </template>
              <template v-else>
                <strong class="countdown-card__pending">{{ t('待官方公布') }}</strong>
                <p>{{ t('当前没有已公布的未来考期') }}</p>
              </template>
            </div>
            <router-link
              v-if="auth.isLoggedIn"
              to="/profile"
              :aria-label="t('前往个人中心设置考期')"
              >{{ t('设置') }}</router-link
            >
            <a
              v-else
              :href="OFFICIAL_EXAM_DATES_SOURCE"
              target="_blank"
              rel="noreferrer"
              :aria-label="t('查看 UAT-UK 官方考期')"
              >{{ t('官方') }}</a
            >
          </section>

          <section class="notice-card">
            <div class="sidebar-card__heading">
              <span>{{ t(activeTab === 'modules' ? '单项须知' : '模考须知') }}</span>
            </div>
            <ul>
              <li>{{ t('严格按照正式题量、模块和时间完成。') }}</li>
              <li>{{ t('支持暂停恢复，已结束 Module/Paper 不可返回。') }}</li>
              <li>{{ t('可以同时保留多场未完成模考。') }}</li>
              <li>{{ t('正式答题仅支持电脑端。') }}</li>
            </ul>
          </section>
        </aside>
      </div>
    </main>

    <AppDialog
      v-model="subjectSetupDialogVisible"
      :title="t('设置 ESAT 备考科目')"
      :icon="WarningFilled"
      icon-color="var(--color-warning)"
      :confirm-text="t('前往设置')"
      :cancel-text="t('暂不设置')"
      @confirm="goToSubjectSettings"
    >
      <p>{{ t('开始 ESAT 模考前，需要先选择三门备考科目。是否前往个人中心进行设置？') }}</p>
    </AppDialog>

    <AppDialog
      v-model="startDialogVisible"
      :title="t(selectedStartModule ? '确认开始单项模考' : '确认开始模考')"
      :close-on-click-modal="true"
      :close-on-press-escape="true"
      :loading="Boolean(startingTargetId)"
      :confirm-disabled="!rulesAccepted"
      :confirm-text="t(startingTargetId ? '正在创建答卷...' : '开始模考')"
      @confirm="confirmStartContent"
      destroy-on-close
      @closed="clearStartSelection"
    >
      <div v-if="selectedStartContent" class="start-confirmation">
        <div class="start-confirmation__paper">
          <span>{{ t(selectedStartModule ? 'MODULE' : 'MOCK') }}</span>
          <div>
            <strong>{{ t(selectedStartContent.title) }}</strong>
            <small>
              {{
                t('{p0} 题 · {p1} · {p2}', {
                  p0: t(selectedStartContent.totalQuestions),
                  p1: t(formatDuration(selectedStartContent.durationSeconds)),
                  p2: t(formatStartContentModules()),
                })
              }}
            </small>
          </div>
        </div>
        <p v-if="selectedStartModule && isSelectedModulePracticed" class="practice-warning">
          {{ t('你已练习过该 Module/Paper，本次仍将使用相同题目并创建新的独立答卷。') }}
        </p>
        <ul>
          <li>{{ t('本次会创建一场新的独立答卷，不覆盖其他未完成记录。') }}</li>
          <li v-if="selectedStartModule">
            {{ t('本次只进行一个 Module/Paper，结束后直接交卷并生成独立成绩。') }}
          </li>
          <li v-else>{{ t('模块结束后不能返回修改，交卷后生成成绩和诊断报告。') }}</li>
          <li>{{ t('请使用电脑并预留完整考试时间。') }}</li>
        </ul>
        <label class="start-confirmation__check">
          <input v-model="rulesAccepted" type="checkbox" />
          <span>{{ t('我已阅读并了解以上规则') }}</span>
        </label>
      </div>
    </AppDialog>

    <AppDialog
      v-model="abandonDialogVisible"
      :title="t('放弃本次模考？')"
      :icon="WarningFilled"
      icon-color="var(--color-warning)"
      confirm-type="danger"
      :confirm-text="t(abandoning ? '正在放弃...' : '确认放弃')"
      :loading="abandoning"
      @confirm="confirmAbandon"
      @closed="selectedAbandonRecord = null"
    >
      <p>{{ t('放弃后本次进度将永久删除且无法恢复，不会生成成绩、报告或错题记录。') }}</p>
    </AppDialog>

    <AnalysisMembershipDialog
      v-model="wrongReviewMembershipOpen"
      :exam-type="wrongReviewExamType"
      @renewed="resumeWrongReview"
    />
    <DiagnosticAnalysisDialog
      :model-value="analysisDialogVisible"
      :exam-id="analysisExamRecordId"
      source="mock-exam"
      @view-report="handleAnalysisViewReport"
      @return-assessment="handleAnalysisReturn"
    />

    <DailyCardAccessDialog
      v-model="membershipAccessVisible"
      :exam-type="paymentExamType"
      :upgrade-message="
        t(
          pendingMembershipTarget?.kind === 'module'
            ? '当前单项需要会员权益，开通会员后即可开始单项模考。'
            : '当前模拟卷需要会员权益，开通会员后即可开始模拟套卷。',
        )
      "
      @activated="handleDailyCardActivated"
      @upgrade="handleMembershipUpgrade"
      @cancel="clearPendingMembershipAction"
    />

    <PaymentModal
      :model-value="paymentVisible"
      :default-exam-type="paymentExamType"
      @update:model-value="handlePaymentVisibilityChange"
      @paid="handlePaymentSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { i18n, t, translateInterfaceError } from '@/locales'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import mockBackgroundUrl from '@/assets/home/hero-learning-wave.webp'
import {
  ArrowRight,
  Calendar,
  Collection,
  DataAnalysis,
  Clock,
  Document,
  Lock,
  RefreshRight,
  Search,
  UserFilled,
  Warning,
  WarningFilled,
} from '@element-plus/icons-vue'
import NavBar from '@/components/NavBar.vue'
import GuestExamSwitcher from '@/components/GuestExamSwitcher.vue'
import AppPagination from '@/components/AppPagination.vue'
import AppButton from '@/components/AppButton.vue'
import AppDialog from '@/components/AppDialog.vue'
import AnalysisMembershipDialog from '@/components/AnalysisMembershipDialog.vue'
import DailyCardAccessDialog from '@/components/DailyCardAccessDialog.vue'
import DiagnosticAnalysisDialog from '@/components/DiagnosticAnalysisDialog.vue'
import PaymentModal from '@/components/PaymentModal.vue'
import MockExamTrendChart from '@/views/mockExam/MockExamTrendChart.vue'
import { useAuthStore, type ActiveExamType } from '@/stores/auth'
import { PAPER_ACCESS_TIER } from '@/constants/paperTypes'
import { createLoginRequiredRouteLocation } from '@/utils/authRedirect'
import { getApiErrorMessage, hasApiErrorCode } from '@/utils/request'
import { formatMockPaperSequenceNo } from '@/utils/mockPaperNumber'
import {
  OFFICIAL_EXAM_DATES_SOURCE,
  formatExamWindow,
  resolveExamCountdown,
} from '@/utils/examSittings'
import { getMember } from '@/api/member'
import { getExamReviewAccess, retryDiagnosticReport } from '@/api/exam'
import {
  abandonMockExam,
  getMockExamCatalogData,
  getMockExamModuleCatalogData,
  getMockExamOverviewData,
  getMockExamRecordsData,
  startMockExam,
  startSingleMockExam,
  type MockExamCatalogStatus,
  type MockExamModuleItem,
  type MockExamModuleStatus,
  type MockExamOverviewResult,
  type MockExamPaperItem,
  type MockExamRecordItem,
  type MockExamRecordMode,
  type MockExamRecordStatus,
} from '@/api/mockExams'
import type { PaginationMeta } from '@/api/papers'

type PageTab = 'catalog' | 'modules' | 'records'
type MembershipTarget = { kind: 'paper' | 'module'; id: string }

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const wrongReviewMembershipOpen = ref(false)
const wrongReviewChecking = ref(false)
const wrongReviewExamType = ref<string>(auth.activeExamType)
const pendingWrongReview = ref<MockExamRecordItem | null>(null)
let pageActive = true
onBeforeUnmount(() => {
  pageActive = false
})
const activeTab = ref<PageTab>(
  route.query.tab === 'records' ? 'records' : route.query.tab === 'modules' ? 'modules' : 'catalog',
)
const keywordDraft = ref('')
const keyword = ref('')
const catalogStatus = ref<MockExamCatalogStatus>('all')
const catalogPage = ref(1)
const catalogPageSize = ref(10)
const catalogLoading = ref(false)
const catalogError = ref('')
const papers = ref<MockExamPaperItem[]>([])
const locatedPaperId = ref('')
let pendingPaperId = ''
const catalogPagination = ref<PaginationMeta>(emptyPagination(10))
const moduleKeywordDraft = ref('')
const moduleKeyword = ref('')
const moduleCode = ref('')
const moduleStatus = ref<MockExamModuleStatus>('all')
const modulePage = ref(1)
const modulePageSize = ref(10)
const modulesLoading = ref(false)
const modulesError = ref('')
const modules = ref<MockExamModuleItem[]>([])
const modulePagination = ref<PaginationMeta>(emptyPagination(10))
const overview = ref<MockExamOverviewResult | null>(null)
const overviewLoading = ref(false)
const overviewError = ref('')
const recordStatus = ref<MockExamRecordStatus>(
  route.query.status === 'in_progress' ? 'in_progress' : 'completed',
)
const recordMode = ref<MockExamRecordMode>(
  route.query.mode === 'full' || route.query.mode === 'single' ? route.query.mode : 'all',
)
const recordPage = ref(1)
const recordPageSize = ref(10)
const recordsLoading = ref(false)
const recordsError = ref('')
const records = ref<MockExamRecordItem[]>([])
const locatedRecordId = ref('')
let pendingRecordId = ''
const recordPagination = ref<PaginationMeta>(emptyPagination(10))
const startDialogVisible = ref(false)
const selectedStartPaper = ref<MockExamPaperItem | null>(null)
const selectedStartModule = ref<MockExamModuleItem | null>(null)
const rulesAccepted = ref(false)
const startingTargetId = ref('')
const startRequestId = ref('')
const subjectSetupDialogVisible = ref(false)
const abandonDialogVisible = ref(false)
const selectedAbandonRecord = ref<MockExamRecordItem | null>(null)
const abandoning = ref(false)
const analysisDialogVisible = ref(false)
const analysisExamRecordId = ref('')
const retryingReportId = ref('')
const membershipAccessVisible = ref(false)
const paymentVisible = ref(false)
const paymentExamType = ref<ActiveExamType>(auth.activeExamType)
const pendingMembershipTarget = ref<MembershipTarget | null>(null)
let catalogLoadSequence = 0
let moduleLoadSequence = 0
let recordsLoadSequence = 0
let overviewLoadSequence = 0

const catalogStatusOptions: Array<{ label: string; value: MockExamCatalogStatus }> = [
  { label: '全部', value: 'all' },
  { label: '未开始', value: 'not_started' },
  { label: '已完成', value: 'completed' },
]

const recordModeOptions: Array<{ label: string; value: MockExamRecordMode }> = [
  { label: '全部', value: 'all' },
  { label: '模拟套卷', value: 'full' },
  { label: '单项模考', value: 'single' },
]

// 空分页对象让加载、失败与空数据阶段共用稳定的组件输入。
function emptyPagination(pageSize: number): PaginationMeta {
  return {
    page: 1,
    pageSize,
    total: 0,
    totalPages: 0,
    hasPrev: false,
    hasNext: false,
  }
}

// 页面只读取导航栏维护的全局考试类型。
const activeExamType = computed<ActiveExamType>(() => auth.activeExamType)

// 学科筛选跟随全局考试类型，单项 ESAT 不要求先配置三科组合。
const moduleCodeOptions = computed(() =>
  activeExamType.value === 'ESAT'
    ? [
        { label: '全部 Module', value: '' },
        { label: 'Math1', value: 'maths1' },
        { label: 'Math2', value: 'maths2' },
        { label: 'Physics', value: 'physics' },
        { label: 'Chemistry', value: 'chemistry' },
        { label: 'Biology', value: 'biology' },
      ]
    : [
        { label: '全部 Paper', value: '' },
        { label: 'Paper 1', value: 'paper1' },
        { label: 'Paper 2', value: 'paper2' },
      ],
)

// 考前确认复用同一弹窗，但始终只允许完整套卷或单项中的一个成为当前目标。
const selectedStartContent = computed(() => selectedStartModule.value || selectedStartPaper.value)

// 跨完整与单项的练习状态只用于提示，不阻止学生创建新的独立答卷。
const isSelectedModulePracticed = computed(() =>
  Boolean(
    selectedStartModule.value &&
    (selectedStartModule.value.practicedInFull || selectedStartModule.value.completedCount > 0),
  ),
)

// 已知存在待启用日卡时，在锁定试卷上并列展示免费与付费解锁入口。
const hasPendingDailyCard = computed(() => Boolean(auth.memberContext?.pendingDailyCards.length))

// 考试结构摘要不写死题量，以后台每套正式模考卷配置为准。
const examStructure = computed(() =>
  activeExamType.value === 'ESAT'
    ? {
        title: 'Mathematics 1 + 两个选考模块',
        description: '三模块独立计时，模块间按正式规则过渡',
      }
    : {
        title: 'Paper 1 + Paper 2',
        description: '两卷完整作答，生成综合成绩与诊断报告',
      },
)

// 个人中心只保存月份，官方配置负责映射到当前考试在本地区的具体日期。
const preferredExamPeriod = computed(() => auth.memberContext?.studyPreferences.examDate || null)

// 未设置或已过期时，工具会自动采用当前考试最近的官方未来考期。
const countdown = computed(() =>
  resolveExamCountdown(activeExamType.value, preferredExamPeriod.value),
)

// 倒计时卡完整展示多日窗口，避免首日计算口径被理解为唯一考试日。
const examWindowLabel = computed(() =>
  countdown.value ? formatExamWindow(countdown.value.sitting, i18n.global.locale.value) : '',
)

// 至少一条趋势包含有效成绩时才渲染折线图。
const hasTrendData = computed(() =>
  Boolean(overview.value?.series.some((series) => series.values.some((value) => value !== null))),
)

// 当前考试会员只解锁相同考试类型的会员卷。
function hasExamMembership(examType: string): boolean {
  return Boolean(auth.isAdmin || auth.memberContext?.quotas?.[examType]?.practiceAccess)
}

// 缓存显示为会员时在新建模考前向服务端复核，承接24小时日卡自然到期的长会话。
async function refreshCachedExamMembership(examType: string): Promise<boolean> {
  if (auth.isAdmin || !auth.memberContext?.quotas?.[examType]?.practiceAccess) return true
  try {
    auth.setMemberContext(await getMember())
    return true
  } catch {
    return false
  }
}

// 会员锁定只约束会员卷的新开始，已经创建的答卷仍可继续。
function isPaperLocked(paper: MockExamPaperItem): boolean {
  return (
    paper.accessTier !== PAPER_ACCESS_TIER.FREE &&
    !hasExamMembership(paper.examType || activeExamType.value)
  )
}

// 单项权限继承所属 Mock，与模拟套卷使用同一考试会员资格。
function isModuleLocked(module: MockExamModuleItem): boolean {
  return (
    module.accessTier !== PAPER_ACCESS_TIER.FREE &&
    !hasExamMembership(module.examType || activeExamType.value)
  )
}

// 页面切换保留各自分页状态，并按需请求个人记录。
function selectTab(tab: PageTab): void {
  pendingPaperId = ''
  locatedPaperId.value = ''
  pendingRecordId = ''
  locatedRecordId.value = ''
  activeTab.value = tab
  void router.replace({
    query: {
      ...route.query,
      tab: tab === 'catalog' ? undefined : tab,
      status: tab === 'records' ? recordStatus.value : undefined,
      mode: tab === 'records' && recordMode.value !== 'all' ? recordMode.value : undefined,
    },
  })
  if (tab === 'modules' && !modulesLoading.value) void loadModules()
  if (tab === 'records' && auth.isLoggedIn && !recordsLoading.value) void loadRecords()
  if (auth.isLoggedIn) void loadOverview()
}

// 单项所属套卷使用真实编号搜索，清除关系筛选后定位到对应版本的卡片。
function openSourcePaper(module: MockExamModuleItem): void {
  if (!module.fullExamReady) return
  selectTab('catalog')
  keywordDraft.value = module.sourcePaperSequenceNo || module.sourcePaperTitle
  keyword.value = keywordDraft.value
  catalogStatus.value = 'all'
  catalogPage.value = 1
  pendingPaperId = module.mockPaperSetId
  void loadCatalog()
}

// 搜索只在提交时刷新目录，避免每个输入字符都发请求。
function applySearch(): void {
  pendingPaperId = ''
  keyword.value = keywordDraft.value.trim()
  catalogPage.value = 1
  void loadCatalog()
}

// 登录用户可以按自己与试卷的关系筛选目录。
function selectCatalogStatus(status: MockExamCatalogStatus): void {
  if (catalogStatus.value === status) return
  catalogStatus.value = status
  pendingPaperId = ''
  catalogPage.value = 1
  void loadCatalog()
}

// 空结果清除搜索与关系筛选后回到完整目录。
function clearCatalogFilters(): void {
  pendingPaperId = ''
  keywordDraft.value = ''
  keyword.value = ''
  catalogStatus.value = 'all'
  catalogPage.value = 1
  void loadCatalog()
}

// 页容量变化时从第一页重新读取，避免旧页码超出新总页数。
function handleCatalogPageSizeChange(): void {
  catalogPage.value = 1
  void loadCatalog()
}

// 公开目录允许游客请求；后端按登录状态选择是否附带个人汇总。
async function loadCatalog(): Promise<void> {
  const sequence = ++catalogLoadSequence
  const targetPaperId = pendingPaperId
  locatedPaperId.value = ''
  catalogLoading.value = true
  catalogError.value = ''
  try {
    const params = {
      examType: activeExamType.value,
      keyword: keyword.value,
      status: auth.isLoggedIn ? catalogStatus.value : 'all',
      page: catalogPage.value,
      pageSize: catalogPageSize.value,
    } as const
    const data = await getMockExamCatalogData(params)
    if (sequence !== catalogLoadSequence) return
    papers.value = data.list
    catalogPagination.value = data.pagination
    catalogPage.value = data.pagination.page
    if (targetPaperId) {
      pendingPaperId = ''
      if (data.list.some((paper) => paper.id === targetPaperId)) {
        locatedPaperId.value = targetPaperId
      } else {
        ElMessage.info(t('该套卷已更新或暂不可用，请查看当前目录。'))
      }
    }
  } catch (error: unknown) {
    if (sequence !== catalogLoadSequence) return
    papers.value = []
    catalogPagination.value = emptyPagination(catalogPageSize.value)
    catalogError.value = getApiErrorMessage(error, '请检查网络后重试。')
  } finally {
    if (sequence === catalogLoadSequence) catalogLoading.value = false
  }
  await nextTick()
  if (sequence !== catalogLoadSequence || activeTab.value !== 'catalog' || !locatedPaperId.value)
    return
  const target = document.getElementById(`mock-paper-${locatedPaperId.value}`)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'center',
  })
}

// 单项目录与完整套卷独立加载，切换标签时保留各自的筛选和分页。
async function loadModules(): Promise<void> {
  const sequence = ++moduleLoadSequence
  modulesLoading.value = true
  modulesError.value = ''
  try {
    const data = await getMockExamModuleCatalogData({
      examType: activeExamType.value,
      keyword: moduleKeyword.value,
      moduleCode: moduleCode.value,
      status: auth.isLoggedIn ? moduleStatus.value : 'all',
      page: modulePage.value,
      pageSize: modulePageSize.value,
    })
    if (sequence !== moduleLoadSequence) return
    modules.value = data.list
    modulePagination.value = data.pagination
    modulePage.value = data.pagination.page
  } catch (error: unknown) {
    if (sequence !== moduleLoadSequence) return
    modules.value = []
    modulePagination.value = emptyPagination(modulePageSize.value)
    modulesError.value = getApiErrorMessage(error, '请检查网络后重试。')
  } finally {
    if (sequence === moduleLoadSequence) modulesLoading.value = false
  }
}

// 单项搜索只在提交时刷新，避免输入过程中连续请求。
function applyModuleSearch(): void {
  moduleKeyword.value = moduleKeywordDraft.value.trim()
  modulePage.value = 1
  void loadModules()
}

// 学科或 Paper 变化后回到第一页读取对应单项。
function handleModuleCodeChange(): void {
  modulePage.value = 1
  void loadModules()
}

// 单项沿用套卷的三种筛选入口，已完成仅查询独立单项答卷。
function selectModuleStatus(status: MockExamModuleStatus): void {
  if (moduleStatus.value === status) return
  moduleStatus.value = status
  modulePage.value = 1
  void loadModules()
}

// 单项目录空结果清除搜索、Module/Paper 和练习状态后恢复完整列表。
function clearModuleFilters(): void {
  moduleKeywordDraft.value = ''
  moduleKeyword.value = ''
  moduleCode.value = ''
  moduleStatus.value = 'all'
  modulePage.value = 1
  void loadModules()
}

// 单项页容量变化后从第一页重新加载。
function handleModulePageSizeChange(): void {
  modulePage.value = 1
  void loadModules()
}

// 目录只看模拟套卷，记录页则跟随当前类型筛选统计，避免单项与整卷成绩混淆。
async function loadOverview(): Promise<void> {
  if (!auth.isLoggedIn) {
    overview.value = null
    overviewError.value = ''
    return
  }
  const sequence = ++overviewLoadSequence
  overviewLoading.value = true
  overviewError.value = ''
  try {
    const overviewMode: MockExamRecordMode =
      activeTab.value === 'records'
        ? recordMode.value
        : activeTab.value === 'modules'
          ? 'single'
          : 'full'
    const data = await getMockExamOverviewData(activeExamType.value, overviewMode)
    if (sequence !== overviewLoadSequence) return
    overview.value = data
  } catch (error: unknown) {
    if (sequence !== overviewLoadSequence) return
    overview.value = null
    overviewError.value = getApiErrorMessage(error, '模考趋势暂时无法加载。')
  } finally {
    if (sequence === overviewLoadSequence) overviewLoading.value = false
  }
}

// 从试卷目录进入未完成列表，使用真实答卷 ID 定位最近一次未完成记录。
function openPendingRecords(
  item: MockExamPaperItem | MockExamModuleItem,
  mode: 'full' | 'single',
): void {
  pendingRecordId = item.inProgressAttempts[0]?.examRecordId || ''
  locatedRecordId.value = ''
  activeTab.value = 'records'
  recordStatus.value = 'in_progress'
  recordMode.value = mode
  recordPage.value = 1
  void router.replace({ query: { ...route.query, tab: 'records', status: 'in_progress', mode } })
  void loadRecords()
  void loadOverview()
}

// 未完成与已完成分别分页，切换状态时回到第一页。
function selectRecordStatus(status: MockExamRecordStatus): void {
  if (recordStatus.value === status) return
  recordStatus.value = status
  pendingRecordId = ''
  locatedRecordId.value = ''
  recordPage.value = 1
  void router.replace({
    query: {
      ...route.query,
      tab: 'records',
      status,
      mode: recordMode.value === 'all' ? undefined : recordMode.value,
    },
  })
  void loadRecords()
}

// 记录入口统一承载完整与单项答卷，类型筛选只改变列表而不拆分历史页面。
function selectRecordMode(mode: MockExamRecordMode): void {
  if (recordMode.value === mode) return
  recordMode.value = mode
  pendingRecordId = ''
  locatedRecordId.value = ''
  recordPage.value = 1
  void router.replace({
    query: {
      ...route.query,
      tab: 'records',
      status: recordStatus.value,
      mode: mode === 'all' ? undefined : mode,
    },
  })
  void loadRecords()
  void loadOverview()
}

// 记录页容量变化后重置页码，确保结果稳定。
function handleRecordPageSizeChange(): void {
  recordPage.value = 1
  void loadRecords()
}

// 个人记录仅在登录后请求；游客区域保持登录引导而不是错误态。
async function loadRecords(): Promise<void> {
  if (!auth.isLoggedIn) return
  const sequence = ++recordsLoadSequence
  const targetRecordId = pendingRecordId
  locatedRecordId.value = ''
  recordsLoading.value = true
  recordsError.value = ''
  try {
    const params = {
      examType: activeExamType.value,
      status: recordStatus.value,
      mode: recordMode.value,
      targetRecordId: targetRecordId || undefined,
      page: recordPage.value,
      pageSize: recordPageSize.value,
    }
    const data = await getMockExamRecordsData(params)
    if (sequence !== recordsLoadSequence) return
    records.value = data.list
    recordPagination.value = data.pagination
    recordPage.value = data.pagination.page
    if (targetRecordId) {
      pendingRecordId = ''
      if (data.list.some((record) => record.examRecordId === targetRecordId)) {
        locatedRecordId.value = targetRecordId
      } else {
        ElMessage.info(t('这场记录的状态已更新，已展示当前未完成记录。'))
      }
    }
  } catch (error: unknown) {
    if (sequence !== recordsLoadSequence) return
    records.value = []
    recordPagination.value = emptyPagination(recordPageSize.value)
    recordsError.value = getApiErrorMessage(error, '请检查网络后重试。')
  } finally {
    if (sequence === recordsLoadSequence) recordsLoading.value = false
  }
  await nextTick()
  if (sequence !== recordsLoadSequence || activeTab.value !== 'records' || !locatedRecordId.value)
    return
  const target = document.getElementById(`mock-record-${locatedRecordId.value}`)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'center',
  })
}

// 电脑端限制与现有诊断测试一致，只在开始或继续正式答题时拦截。
function requireDesktopForExamAction(): boolean {
  const isMobileViewport =
    window.matchMedia('(max-width: 760px)').matches || window.screen.width <= 760
  if (!isMobileViewport) return false
  ElMessage.info(t('正式模考仅支持电脑端，请使用电脑继续。'))
  return true
}

// 所有个人操作统一保留当前地址，登录后回到原考试与标签页。
function requireLogin(): boolean {
  if (auth.isLoggedIn) return false
  void router.push(createLoginRequiredRouteLocation(route.fullPath))
  return true
}

// ESAT 模拟套卷依赖个人中心三科设置；目录只返回能覆盖完整组合的套卷。
async function handleStartPaper(paper: MockExamPaperItem): Promise<void> {
  if (requireDesktopForExamAction()) return
  if (requireLogin()) return
  if (paper.publicationStatus !== 'published') {
    ElMessage.info(t('该模拟卷已下线，不能开始新的模考。'))
    return
  }
  if (!(await refreshCachedExamMembership(paper.examType))) return
  if (isPaperLocked(paper)) {
    openMembership(paper.examType, { kind: 'paper', id: paper.id })
    return
  }
  const esatSubjects = auth.memberContext?.studyPreferences.esatSubjects || []
  if (paper.examType === 'ESAT' && (esatSubjects.length !== 3 || !esatSubjects.includes('数学1'))) {
    subjectSetupDialogVisible.value = true
    return
  }
  selectedStartModule.value = null
  selectedStartPaper.value = paper
  rulesAccepted.value = false
  startRequestId.value = createStartRequestId()
  startDialogVisible.value = true
}

// 单项开考不依赖 ESAT 三科偏好，只校验目标 Module/Paper 自身状态与所属 Mock 权益。
async function handleStartModule(module: MockExamModuleItem): Promise<void> {
  if (requireDesktopForExamAction()) return
  if (requireLogin()) return
  if (module.publicationStatus !== 'published') {
    ElMessage.info(t('该单项已下线，不能开始新的模考。'))
    return
  }
  if (!(await refreshCachedExamMembership(module.examType))) return
  if (isModuleLocked(module)) {
    openMembership(module.examType, { kind: 'module', id: module.id })
    return
  }
  selectedStartPaper.value = null
  selectedStartModule.value = module
  rulesAccepted.value = false
  startRequestId.value = createStartRequestId()
  startDialogVisible.value = true
}

// 用户确认后携带目标编辑标识进入个人中心，由目标偏好弹窗直接承接科目设置。
function goToSubjectSettings(): void {
  subjectSetupDialogVisible.value = false
  void router.push({ path: '/profile', query: { editGoals: '1' } })
}

// 每次考前确认生成稳定请求标识，同一确认请求重试时只会创建一场答卷。
function createStartRequestId(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `mock-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

// 考前确认成功后由专用接口创建独立答卷，再进入复用的分段答题页。
async function confirmStartContent(): Promise<void> {
  const paper = selectedStartPaper.value
  const module = selectedStartModule.value
  const target = module || paper
  if (!target || !rulesAccepted.value || startingTargetId.value) return
  if (requireDesktopForExamAction()) return
  startingTargetId.value = target.id
  try {
    const requestId = startRequestId.value || createStartRequestId()
    const result = module
      ? await startSingleMockExam(module.id, requestId)
      : await startMockExam(paper!.id, requestId)
    startDialogVisible.value = false
    await router.push({
      name: 'mock-exam-session',
      params: { paperId: result.paperId },
      query: {
        examRecordId: result.examRecordId,
        sourceTab: module ? 'modules' : 'catalog',
      },
    })
  } catch (error: unknown) {
    if (hasApiErrorCode(error, 'MOCK_EXAM_PAPER_LOCKED')) {
      startDialogVisible.value = false
      openMembership(target.examType, { kind: module ? 'module' : 'paper', id: target.id })
      return
    }
    ElMessage.error(
      translateInterfaceError(getApiErrorMessage(error, '模考创建失败，请稍后重试。')),
    )
  } finally {
    startingTargetId.value = ''
  }
}

// 关闭确认弹窗时清空试卷引用和规则勾选，避免下次误用旧状态。
function clearStartSelection(): void {
  selectedStartPaper.value = null
  selectedStartModule.value = null
  rulesAccepted.value = false
  startRequestId.value = ''
}

// 记录页继续操作使用记录自身的 paperId 和 examRecordId。
function continueRecord(record: MockExamRecordItem): void {
  if (requireDesktopForExamAction()) return
  void router.push({
    name: 'mock-exam-session',
    params: { paperId: record.paperId },
    query: {
      examRecordId: record.examRecordId,
      sourceTab: 'records',
      sourceMode: record.mode,
    },
  })
}

// 锁定卷先进入会员权益拦截，并冻结试卷 ID 以便日卡启用后继续原操作。
function openMembership(examType?: string, target: MembershipTarget | null = null): void {
  if (requireLogin()) return
  paymentExamType.value =
    examType === 'ESAT' || examType === 'TMUA' ? examType : activeExamType.value
  pendingMembershipTarget.value = target
  membershipAccessVisible.value = true
}

// 用户明确选择长期会员时保存原试卷，并直接进入收银台而不隐藏付费入口。
function openMembershipPayment(examType?: string, target: MembershipTarget | null = null): void {
  if (requireLogin()) return
  paymentExamType.value =
    examType === 'ESAT' || examType === 'TMUA' ? examType : activeExamType.value
  pendingMembershipTarget.value = target
  membershipAccessVisible.value = false
  paymentVisible.value = true
}

// 免费日卡按钮沿用统一资格检查，确保刚到账或已过期的卡片状态会被刷新。
function handleDailyCardForPaper(paper: MockExamPaperItem): void {
  if (requireDesktopForExamAction()) return
  openMembership(paper.examType, { kind: 'paper', id: paper.id })
}

// 单项锁定卡使用与完整套卷一致的免费日卡入口。
function handleDailyCardForModule(module: MockExamModuleItem): void {
  if (requireDesktopForExamAction()) return
  openMembership(module.examType, { kind: 'module', id: module.id })
}

// 主按钮保留原开通会员语义；已解锁试卷仍进入正常考前检查流程。
function handlePaperPrimaryAction(paper: MockExamPaperItem): void {
  if (isPaperLocked(paper) && hasPendingDailyCard.value) {
    if (requireDesktopForExamAction()) return
    openMembershipPayment(paper.examType, { kind: 'paper', id: paper.id })
    return
  }
  void handleStartPaper(paper)
}

// 单项主按钮根据游客、锁定和练习历史进入登录、付费或考前确认。
function handleModulePrimaryAction(module: MockExamModuleItem): void {
  if (isModuleLocked(module) && hasPendingDailyCard.value) {
    if (requireDesktopForExamAction()) return
    openMembershipPayment(module.examType, { kind: 'module', id: module.id })
    return
  }
  void handleStartModule(module)
}

// 日卡启用后刷新目录并按 ID 重新定位试卷，避免使用已经下线的旧对象。
async function handleDailyCardActivated(): Promise<void> {
  const target = pendingMembershipTarget.value
  pendingMembershipTarget.value = null
  await Promise.all([loadCatalog(), loadModules()])
  if (!target) return
  if (target.kind === 'module') {
    const module = modules.value.find((item) => item.id === target.id)
    if (!module) {
      ElMessage.info(t('单项状态已更新，请重新选择。'))
      return
    }
    if (isModuleLocked(module)) {
      ElMessage.error(translateInterfaceError('会员权益尚未生效，请稍后重试。'))
      return
    }
    await handleStartModule(module)
    return
  }
  const paper = papers.value.find((item) => item.id === target.id)
  if (!paper) {
    ElMessage.info(t('试卷状态已更新，请重新选择。'))
    return
  }
  if (isPaperLocked(paper)) {
    ElMessage.error(translateInterfaceError('会员权益尚未生效，请稍后重试。'))
    return
  }
  await handleStartPaper(paper)
}

// 无可用日卡或用户主动升级时再进入原有支付流程。
function handleMembershipUpgrade(): void {
  paymentVisible.value = true
}

// 未完成购买便关闭收银台时结束本次试卷恢复意图。
function handlePaymentVisibilityChange(visible: boolean): void {
  paymentVisible.value = visible
  if (!visible) clearPendingMembershipAction()
}

// 关闭拦截或切换考试时不再保留旧试卷操作。
function clearPendingMembershipAction(): void {
  pendingMembershipTarget.value = null
}

// 支付完成后刷新会员上下文，目录无需整页刷新即可解除锁定。
async function handlePaymentSuccess(): Promise<void> {
  try {
    const context = await getMember()
    auth.setMemberContext(context)
    paymentVisible.value = false
    await handleDailyCardActivated()
  } catch (error: unknown) {
    ElMessage.error(
      translateInterfaceError(getApiErrorMessage(error, '会员状态刷新失败，请稍后重试。')),
    )
  }
}

// 卡片报告入口使用最近一次已完成答卷，完整历史仍在个人记录标签页。
function openPaperReport(paper: MockExamPaperItem): void {
  if (!paper.latestCompletedExamRecordId) return
  openReport(paper.latestCompletedExamRecordId)
}

// 记录报告统一进入当前考试对应的现有诊断报告页面。
async function openRecordReport(record: MockExamRecordItem): Promise<void> {
  if (record.mode === 'single') return
  if (record.reportStatus === 'completed') {
    openReport(record.examRecordId)
    return
  }
  if (record.reportStatus === 'failed') {
    retryingReportId.value = record.examRecordId
    try {
      await retryDiagnosticReport(record.examRecordId)
    } catch (error: unknown) {
      ElMessage.error(
        translateInterfaceError(getApiErrorMessage(error, '重新分析失败，请稍后重试。')),
      )
      return
    } finally {
      retryingReportId.value = ''
    }
  }
  analysisExamRecordId.value = record.examRecordId
  analysisDialogVisible.value = true
}

// 报告生成中或失败时由公共分析弹窗轮询真实进度，并在失败后发起任务重试。
function handleAnalysisViewReport(target: string): void {
  analysisDialogVisible.value = false
  analysisExamRecordId.value = ''
  void router.push(target)
}

// 关闭进度弹窗后重新读取记录状态，确保重试结果能更新按钮文案。
function handleAnalysisReturn(): void {
  analysisDialogVisible.value = false
  analysisExamRecordId.value = ''
  void loadRecords()
}

// 点击错题回顾时按原答卷实时校验权益，到期提示在模考列表内展示。
async function openWrongReview(record: MockExamRecordItem): Promise<void> {
  if (record.wrongCount === 0 || wrongReviewChecking.value) return
  wrongReviewChecking.value = true
  pendingWrongReview.value = record
  const openedPath = route.fullPath
  const openedExamType = activeExamType.value
  try {
    const access = await getExamReviewAccess(record.examRecordId)
    if (!pageActive || route.fullPath !== openedPath || activeExamType.value !== openedExamType)
      return
    wrongReviewExamType.value = access.examType
    if (!access.allowed) {
      wrongReviewMembershipOpen.value = true
      return
    }
    pendingWrongReview.value = null
    await router.push({
      name: 'exam-question-review',
      params: { id: record.examRecordId },
      query: {
        from: 'mock-exam',
        recordSource: 'mock-exam',
        report: access.examType.toLowerCase(),
        wrongOnly: '1',
        returnTo: `/mock-exams?tab=records&status=completed&mode=${record.mode}`,
      },
    })
  } catch {
    // 请求层提示实际错误，网络故障不能误报为会员到期。
  } finally {
    wrongReviewChecking.value = false
  }
}

// 续费后重新验证原答卷，避免购买其他考试会员后错误解锁。
async function resumeWrongReview(): Promise<void> {
  if (pendingWrongReview.value) await openWrongReview(pendingWrongReview.value)
}

// ESAT 与 TMUA 报告复用现有路由，并由报告页面标记模考来源。
function openReport(examRecordId: string): void {
  void router.push(`/exam-result/${examRecordId}/${activeExamType.value.toLowerCase()}`)
}

// 报告未完成时文案保留真实处理状态。
function reportActionLabel(record: MockExamRecordItem): string {
  if (retryingReportId.value === record.examRecordId) return '正在重新分析'
  if (record.reportStatus === 'completed') return '查看报告'
  if (record.reportStatus === 'failed') return '重新分析'
  return '查看进度'
}

// 放弃前保存目标记录并打开不可逆确认。
function requestAbandon(record: MockExamRecordItem): void {
  selectedAbandonRecord.value = record
  abandonDialogVisible.value = true
}

// 服务端确认删除后同时刷新记录、目录汇总和概览。
async function confirmAbandon(): Promise<void> {
  const record = selectedAbandonRecord.value
  if (!record || abandoning.value) return
  abandoning.value = true
  try {
    await abandonMockExam(record.examRecordId)
    abandonDialogVisible.value = false
    ElMessage.success(t('本次未完成模考已放弃。'))
    await Promise.all([loadRecords(), loadCatalog(), loadModules(), loadOverview()])
  } catch (error: unknown) {
    ElMessage.error(translateInterfaceError(getApiErrorMessage(error, '放弃失败，请稍后重试。')))
  } finally {
    abandoning.value = false
  }
}

// 试卷按钮同时表达游客、锁定、首次开始和重新模考状态。
function paperPrimaryAction(paper: MockExamPaperItem): string {
  if (!auth.isLoggedIn) return '登录后开始'
  if (isPaperLocked(paper)) return '开通会员'
  if (paper.completedCount > 0) return '重新做'
  if (paper.inProgressCount > 0) return '开始新模考'
  return '开始模考'
}

// 单项主按钮在存在历史时强调创建新答卷，不把重新练习误解为覆盖旧成绩。
function modulePrimaryAction(module: MockExamModuleItem): string {
  if (!auth.isLoggedIn) return '登录后开始'
  if (isModuleLocked(module)) return '开通会员'
  if (module.completedCount > 0 || module.inProgressCount > 0 || module.practicedInFull) {
    return '再次练习'
  }
  return '开始单项模考'
}

// 模块名称来自后台固定组卷配置，空配置时回退到当前考试结构名称。
function formatModuleNames(paper: MockExamPaperItem): string {
  const names = paper.modules.map((module) => module.subject || module.code).filter(Boolean)
  if (names.length) return names.join(' · ')
  return paper.examType === 'ESAT' ? '三个正式模块' : 'Paper 1 · Paper 2'
}

// 考前确认根据当前目标展示完整结构或唯一 Module/Paper。
function formatStartContentModules(): string {
  if (selectedStartModule.value) return selectedStartModule.value.label
  return selectedStartPaper.value ? formatModuleNames(selectedStartPaper.value) : '--'
}

// 后端统一返回秒，页面按完整分钟展示整卷时长。
function formatDuration(seconds: number): string {
  const minutes = Math.max(0, Math.round(seconds / 60))
  if (minutes < 60) return t('{p0} 分钟', { p0: minutes })
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? t('{p0} 小时 {p1} 分钟', { p0: hours, p1: rest }) : t('{p0} 小时', { p0: hours })
}

// 成绩未知时用占位符，避免把未生成误显示为 0 分。
function formatScore(score: number | null | undefined): string {
  if (score === null || score === undefined || !Number.isFinite(score)) return '--'
  return Number.isInteger(score) ? String(score) : score.toFixed(1)
}

// ESAT 没有官方综合分时提示查看模块成绩，TMUA 继续显示统一综合分。
function formatRecordScore(record: MockExamRecordItem): string {
  if (record.score !== null && record.score !== undefined) return `${formatScore(record.score)} 分`
  return record.moduleScores.length ? '见模块成绩' : '--'
}

// 后端返回一位小数百分比，缺失时不把未知状态误显示成零。
function formatAccuracy(accuracy: number | null): string {
  if (accuracy === null || !Number.isFinite(accuracy)) return '--'
  return `${accuracy.toFixed(accuracy % 1 === 0 ? 0 : 1)}%`
}

// 日期时间跟随界面语言，使用原有本地时区，空值保持占位。
function formatDateTime(value: string | null): string {
  if (!value) return '--'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '--'
  return new Intl.DateTimeFormat(i18n.global.locale.value === 'en' ? 'en-GB' : 'zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

// 暂停答卷的剩余秒数转换为时分秒，不在前端自行继续扣减。
function formatRemainingTime(seconds: number | null): string {
  if (seconds === null || seconds < 0) return '以系统记录为准'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const rest = seconds % 60
  return [hours, minutes, rest].map((value) => String(value).padStart(2, '0')).join(':')
}

// 考试类型切换后清理旧考试页面状态并重新读取当前目录和个人概览。
watch(activeExamType, () => {
  wrongReviewMembershipOpen.value = false
  pendingWrongReview.value = null
  pendingPaperId = ''
  locatedPaperId.value = ''
  pendingRecordId = ''
  locatedRecordId.value = ''
  keywordDraft.value = ''
  keyword.value = ''
  catalogStatus.value = 'all'
  catalogPage.value = 1
  moduleKeywordDraft.value = ''
  moduleKeyword.value = ''
  moduleCode.value = ''
  moduleStatus.value = 'all'
  modulePage.value = 1
  recordPage.value = 1
  papers.value = []
  modules.value = []
  records.value = []
  membershipAccessVisible.value = false
  clearPendingMembershipAction()
  if (!paymentVisible.value) paymentExamType.value = activeExamType.value
  void Promise.all([
    loadCatalog(),
    ...(activeTab.value === 'modules' ? [loadModules()] : []),
    loadOverview(),
  ])
  if (activeTab.value === 'records' && auth.isLoggedIn) void loadRecords()
})

// 初始化优先恢复会员与个人考期，再并行读取目录和概览。
onMounted(async () => {
  if (auth.isLoggedIn) {
    try {
      await auth.ensureMemberContext()
    } catch {
      // 目录仍可公开浏览，会员和个人考期区域分别按缺省状态展示。
    }
  }
  await Promise.all([
    loadCatalog(),
    ...(activeTab.value === 'modules' ? [loadModules()] : []),
    loadOverview(),
    ...(activeTab.value === 'records' && auth.isLoggedIn ? [loadRecords()] : []),
  ])
})
</script>

<style scoped lang="scss">
.mock-exam-page {
  min-width: var(--fluid-page-min-width);
  min-height: 100vh;
  background:
    radial-gradient(circle at 82% 118px, rgba(0, 0, 0, 0.035), transparent 260px), var(--color-bg);
  color: var(--color-ink);
}

.mock-exam-shell {
  width: var(--fluid-shell-width);
  margin: 0 auto;
  padding: 44px 0 72px;
}

.mock-hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
  padding: 8px 4px 25px;
  border-bottom: 1px solid var(--color-line);
}

.mock-hero__eyebrow-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.mock-hero__eyebrow {
  display: block;
  color: var(--color-ink-muted);
  font-size: 11px;
  font-weight: var(--weight-bold);
  letter-spacing: 0.2em;
}

.mock-hero__title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.mock-hero h1 {
  font-size: 38px;
  font-weight: var(--weight-bold);
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.mock-hero__copy p {
  margin-top: 12px;
  color: var(--color-ink-soft);
  font-size: var(--text-base);
}

.mock-hero__structure {
  display: grid;
  min-width: 350px;
  padding: 18px 22px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.8);
  box-shadow: var(--shadow-sm);
}

.mock-hero__structure span {
  color: var(--color-ink-muted);
  font-size: 11px;
  font-weight: var(--weight-bold);
  letter-spacing: 0.12em;
}

.mock-hero__structure strong {
  margin-top: 5px;
  font-size: var(--text-base);
  font-weight: var(--weight-semi);
}

.mock-hero__structure small {
  margin-top: 3px;
  color: var(--color-ink-muted);
  font-size: 12px;
}

.mock-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 316px;
  align-items: start;
  gap: 28px;
  padding-top: 28px;
}

.mock-content,
.overview-card,
.countdown-card,
.notice-card {
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.mock-content {
  /* 随同一网格行拉伸，记录较少时容器底部仍与右侧概览对齐。 */
  align-self: stretch;
  min-height: 650px;
  padding: 0 28px 24px;
  border-radius: var(--radius-xl);
}

.mock-tabs {
  display: flex;
  gap: 30px;
  height: 66px;
  border-bottom: 1px solid var(--color-line);
}

.mock-tabs button {
  position: relative;
  border: 0;
  background: transparent;
  color: var(--color-ink-muted);
  font-family: inherit;
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  cursor: pointer;
}

.mock-tabs button::after {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: transparent;
  content: '';
}

.mock-tabs button.is-active {
  color: var(--color-ink);
  font-weight: var(--weight-semi);
}

.mock-tabs button.is-active::after {
  background: var(--color-ink);
}

.catalog-toolbar,
.record-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 22px 0;
}

.catalog-toolbar--modules {
  align-items: flex-start;
  flex-wrap: wrap;
}

.catalog-toolbar--modules .catalog-search {
  width: auto;
  min-width: 240px;
  flex: 1 1 280px;
}

.module-toolbar-filters,
.record-filter-groups {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.module-filter-select {
  width: 170px;
  flex: 0 0 170px;
}

.catalog-search {
  display: flex;
  align-items: center;
  width: min(380px, 46%);
  height: 40px;
  padding-left: 13px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface-alt);
  color: var(--color-ink-muted);
}

.catalog-search:focus-within {
  border-color: var(--color-ink);
  background: var(--color-surface);
}

.catalog-search input {
  min-width: 0;
  flex: 1;
  height: 100%;
  padding: 0 10px;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--color-ink);
  font-family: inherit;
}

.catalog-search button {
  height: 100%;
  padding: 0 15px;
  border: 0;
  border-left: 1px solid var(--color-line);
  background: transparent;
  color: var(--color-ink);
  font-family: inherit;
  font-weight: var(--weight-semi);
  cursor: pointer;
}

.catalog-filters {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: var(--radius-md);
  background: var(--color-hover);
}

.catalog-filters button {
  flex: 0 0 auto;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-ink-muted);
  font-family: inherit;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}

.catalog-filters button.is-active {
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  color: var(--color-ink);
  font-weight: var(--weight-semi);
}

.record-mode-switch,
.record-status-switch {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: var(--radius-md);
  background: var(--color-hover);
}

.record-mode-switch button,
.record-status-switch button {
  flex: 0 0 auto;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-ink-muted);
  font-family: inherit;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}

.record-mode-switch button.is-active,
.record-status-switch button.is-active {
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  color: var(--color-ink);
  font-weight: var(--weight-semi);
}

.paper-list,
.record-list {
  display: grid;
  gap: 14px;
}

.paper-card {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 162px;
  min-height: 161px;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  transition:
    transform var(--duration-base) ease,
    box-shadow var(--duration-base) ease,
    border-color var(--duration-base) ease;
}

.paper-card:hover {
  transform: translateY(-1px);
  border-color: #d8d8d8;
  box-shadow: var(--shadow-md);
}

.paper-card--locked {
  background: linear-gradient(105deg, #fff 0%, #fff 70%, #f7f7f7 100%);
}

.paper-card--offline {
  opacity: 0.68;
}

.paper-card__accent {
  position: absolute;
  inset: 0 auto 0 0;
  width: 4px;
  background: var(--color-ink);
}

.paper-card--locked .paper-card__accent {
  background: var(--color-warning);
}

.paper-card__main {
  padding: 15px 22px 12px 24px;
}

.paper-card__heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}

.paper-card__heading > div:first-child {
  min-width: 0;
  max-width: 100%;
}

.paper-card__badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-bottom: 9px;
}

.paper-card__badges span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 22px;
  padding: 0 8px;
  border-radius: var(--radius-pill);
  background: var(--color-info-bg);
  color: var(--color-ink-soft);
  font-size: 10px;
  font-weight: var(--weight-semi);
  letter-spacing: 0.03em;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.paper-card__badges .paper-badge--free {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.paper-card__badges .paper-badge--member {
  background: var(--color-warning-bg);
  color: #a66b08;
}

.paper-card__badges .paper-badge--module {
  background: #edf3ff;
  color: #315c9f;
}

.paper-card__heading h2,
.record-card h2 {
  font-size: var(--text-lg);
  font-weight: var(--weight-semi);
  letter-spacing: -0.015em;
}

.paper-card__lock-copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 180px;
  color: var(--color-ink-muted);
  font-size: 11px;
  line-height: 1.45;
}

.paper-card__facts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  margin-top: 17px;
  color: var(--color-ink-soft);
  font-size: 12px;
}

.paper-card__facts span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.paper-card__suite-link {
  font-weight: 700;
}

.paper-card__suite-link :deep(.app-button--link .app-button__label),
.paper-card__progress .progress-pending :deep(.app-button__label) {
  text-decoration: none;
}

.paper-card__progress {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 17px;
  padding-top: 13px;
  border-top: 1px dashed var(--color-line);
  color: var(--color-ink-muted);
  font-size: 12px;
}

.paper-card__progress strong {
  margin-inline: 3px;
  color: inherit;
  font-weight: var(--weight-semi);
}

/* 进度按完成、待完成及成绩着色，与上方中性的试卷信息区分。 */
.paper-card__progress .progress-completed {
  color: #059669;
}

.paper-card__progress .progress-pending {
  color: #b45309;
}

.paper-card__progress {
  align-items: center;
}

.record-card.record-card--located,
.paper-card.paper-card--located {
  border-color: #82ade8;
  box-shadow: 0 0 0 3px rgb(71 134 221 / 12%);
  scroll-margin-top: calc(var(--nav-height, 72px) + 24px);
}

.paper-card__progress .progress-score {
  color: #2563eb;
}

.paper-card__progress .practice-mark {
  color: var(--color-success);
  font-weight: var(--weight-semi);
}

.paper-card__progress--guest {
  color: var(--color-ink-muted);
}

.paper-card__actions {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  align-items: flex-end;
  padding: 20px;
  border-left: 1px solid var(--color-line-soft);
  background: rgba(250, 250, 250, 0.72);
}

/* 同一卡片的操作按钮占满各自列宽，避免图标造成宽度不一致。 */
.paper-card__actions > .app-button.el-button {
  width: 100%;
}

.state-panel,
.login-gate {
  display: flex;
  min-height: 390px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: var(--color-ink-muted);
  text-align: center;
}

.state-panel > .el-icon,
.login-gate__icon {
  display: grid;
  width: 52px;
  height: 52px;
  margin-bottom: 16px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-hover);
  color: var(--color-ink-soft);
  font-size: 22px;
}

.state-panel strong,
.login-gate h2 {
  color: var(--color-ink);
  font-size: var(--text-lg);
  font-weight: var(--weight-semi);
}

.state-panel p,
.login-gate p {
  max-width: 460px;
  margin-top: 8px;
  font-size: var(--text-sm);
}

.state-panel__spinner {
  width: 30px;
  height: 30px;
  margin-bottom: 18px;
  border: 2px solid var(--color-line);
  border-top-color: var(--color-ink);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.state-panel--error > .el-icon {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}

.record-toolbar > div:first-child {
  display: grid;
  gap: 3px;
}

.record-toolbar strong {
  font-weight: var(--weight-semi);
}

.record-toolbar span {
  color: var(--color-ink-muted);
  font-size: 12px;
}

.record-card {
  padding: 14px 22px 8px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.record-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.record-card__top > div > span {
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.5;
  font-weight: var(--weight-bold);
  letter-spacing: 0.1em;
}

.record-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.record-card__meta > span {
  color: var(--color-ink-muted);
  font-size: 12px;
  letter-spacing: 0.1em;
  overflow-wrap: anywhere;
}

.record-card__meta b,
.record-card__title-line b {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 9px;
  border-radius: 5px;
  background: #eef3fc;
  color: #44649a;
  font-size: 12px;
  line-height: 1.5;
  font-weight: var(--weight-semi);
  white-space: nowrap;
}

.record-card__meta b[data-mode='single'] {
  background: #f2effb;
  color: #7560a5;
}

.record-card__top small {
  display: block;
  margin-top: 5px;
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.5;
}

.record-card__title-line {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 12px;
}

.record-card__title-line b {
  align-self: center;
}

.record-card__title-line small {
  margin-top: 0;
}

.record-card__top em {
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  background: var(--color-warning-bg);
  color: #a66b08;
  font-size: 12px;
  line-height: 1.5;
  font-style: normal;
  font-weight: var(--weight-semi);
}

.record-card__top em[data-status='completed'] {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.record-card__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  margin-top: 12px;
  padding: 15px 0 0;
  border-top: 1px solid var(--color-line-soft);
}

.record-card__summary {
  min-width: 0;
}

.record-card dl {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.record-card dl.record-card__stats--completed {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px 20px;
}

.record-card dl div {
  display: grid;
  gap: 3px;
}

.record-card dt {
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.5;
}

.record-card dd {
  color: var(--color-ink-soft);
  font-size: 12px;
  font-weight: var(--weight-medium);
}

.record-card__module-stat dd {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.record-card__module-stat dd strong {
  color: #315caa;
  font-size: 13px;
  font-weight: var(--weight-semi);
}

.record-card__module-stat dd small {
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.5;
}

.record-card__actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 12px;
}

/* 进行中记录的放弃与继续操作并排显示，沿用同一行的垂直居中对齐。 */
.record-card__actions--in-progress {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* 记录操作上下排列并共用列宽，图标不影响同组按钮的对齐。 */
.record-card__actions > .app-button.el-button {
  width: 100%;
}

.record-card__actions > .record-card__abandon.app-button.el-button {
  --app-button-color: var(--color-danger);
  --app-button-hover-bg: var(--color-danger-bg);
}

.mock-sidebar {
  display: grid;
  gap: 16px;
}

.overview-card,
.notice-card {
  padding: 21px;
  border-radius: var(--radius-xl);
}

.sidebar-card__heading,
.trend-card__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sidebar-card__heading > span,
.trend-card__title > span {
  font-size: var(--text-sm);
  font-weight: var(--weight-semi);
}

.sidebar-card__heading small {
  padding: 3px 7px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: var(--color-hover);
  color: var(--color-ink-muted);
  font-size: 10px;
  font-weight: var(--weight-bold);
}

.sidebar-card__heading small[data-exam-type='ESAT'] {
  border-color: #cfddff;
  background: #e9f0ff;
  color: #315caa;
}

.sidebar-card__heading small[data-exam-type='TMUA'] {
  border-color: #ddd2f5;
  background: #f2edfc;
  color: #6a4ca4;
}

.overview-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 18px;
}

.overview-metrics > div {
  display: grid;
  min-height: 104px;
  align-content: center;
  padding: 13px;
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  background: var(--color-surface-alt);
}

.overview-metrics > div:first-child {
  border-color: #dce7ff;
  background: #f3f7ff;
}

.overview-metrics > div:last-child {
  border-color: #f1dfc8;
  background: #fff8ef;
}

.overview-metrics span,
.overview-metrics small {
  color: var(--color-ink-muted);
  font-size: 10px;
}

.overview-metrics strong {
  margin: 3px 0;
  font-size: 27px;
  font-weight: var(--weight-bold);
  letter-spacing: -0.04em;
}

.overview-metrics > div:first-child strong {
  color: #315caa;
}

.overview-metrics > div:last-child strong {
  color: #b46616;
}

.overview-metrics > div:first-child span,
.overview-metrics > div:first-child small {
  color: #6579a8;
}

.overview-metrics > div:last-child span,
.overview-metrics > div:last-child small {
  color: #9b744c;
}

.overview-login {
  margin-top: 18px;
  padding: 17px;
  border-radius: var(--radius-lg);
  background: var(--color-surface-alt);
  color: var(--color-ink-muted);
  font-size: 12px;
}

.module-guide-card > strong {
  display: block;
  margin-top: 18px;
  font-size: var(--text-base);
}

.module-guide-card > p {
  margin-top: 8px;
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.6;
}

.module-guide-card ul {
  display: grid;
  gap: 8px;
  margin-top: 16px;
  padding-left: 17px;
  color: var(--color-ink-soft);
  font-size: 11px;
  line-height: 1.5;
}

.trend-card {
  margin-top: 18px;
  padding-top: 17px;
  border-top: 1px solid var(--color-line);
}

.trend-card__title .el-icon {
  color: var(--color-ink-soft);
  font-size: 20px;
}

.trend-card__empty {
  display: grid;
  height: 122px;
  place-items: center;
  color: var(--color-ink-muted);
  font-size: 11px;
}

.countdown-card {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 19px;
  border-color: #dfe6ff;
  border-radius: var(--radius-xl);
  background: #f8faff;
  box-shadow: 0 8px 24px rgba(75, 96, 190, 0.08);
}

.countdown-card__icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: var(--radius-lg);
  background: #4f6fd8;
  box-shadow: 0 8px 18px rgba(79, 108, 224, 0.26);
  color: #ffffff;
}

.countdown-card__icon :deep(svg) {
  width: 19px;
  height: 19px;
}

.countdown-card__copy {
  display: grid;
}

.countdown-card__copy > span,
.countdown-card__copy small {
  font-size: 9px;
}

.countdown-card__copy > span {
  color: #596baf;
  font-weight: var(--weight-semi);
}

.countdown-card__copy small {
  color: #7080b8;
  font-weight: var(--weight-medium);
}

.countdown-card__copy strong {
  margin: 1px 0;
  font-size: var(--text-lg);
  font-weight: var(--weight-semi);
}

.countdown-card__copy strong b {
  margin-right: 4px;
  font-size: 24px;
  font-weight: var(--weight-bold);
}

.countdown-card__copy p {
  color: var(--color-ink-soft);
  font-size: 10px;
}

.countdown-card__pending {
  font-size: var(--text-base) !important;
}

.countdown-card > a {
  color: #5c6fc2;
  font-size: 10px;
  font-weight: var(--weight-semi);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.notice-card ul {
  display: grid;
  gap: 10px;
  margin-top: 16px;
  padding-left: 17px;
  color: var(--color-ink-soft);
  font-size: 11px;
  line-height: 1.5;
}

.start-confirmation__paper {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 15px;
  border-radius: var(--radius-lg);
  background: var(--color-surface-alt);
}

.start-confirmation__paper > span {
  display: grid;
  min-width: 58px;
  height: 42px;
  place-items: center;
  border-radius: var(--radius-md);
  background: var(--color-ink);
  color: var(--color-ink-inverse);
  font-size: 10px;
  font-weight: var(--weight-bold);
}

.start-confirmation__paper > div {
  display: grid;
  gap: 3px;
}

.start-confirmation__paper strong {
  font-weight: var(--weight-semi);
}

.start-confirmation__paper small {
  color: var(--color-ink-muted);
  font-size: 11px;
}

.start-confirmation ul {
  display: grid;
  gap: 9px;
  margin: 18px 0;
  padding-left: 18px;
  color: var(--color-ink-soft);
  font-size: 12px;
}

.practice-warning {
  margin-top: 14px;
  padding: 11px 13px;
  border: 1px solid #cfe4db;
  border-radius: var(--radius-md);
  background: var(--color-success-bg);
  color: var(--color-success);
  font-size: 12px;
  line-height: 1.55;
}

.start-confirmation__check {
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  font-size: 12px;
}

:deep(.app-pagination) {
  margin-top: 20px;
  background: transparent;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 1320px) {
  .mock-exam-page {
    --fluid-shell-width: 1120px;
  }

  .mock-layout {
    grid-template-columns: minmax(0, 1fr) 292px;
    gap: 20px;
  }

  .mock-content {
    padding-right: 22px;
    padding-left: 22px;
  }
}

@media (max-width: 860px) {
  .mock-exam-page {
    --fluid-shell-width: 100%;

    width: 100%;
    min-width: 0;
    max-width: 100%;
    overflow-x: clip;
  }

  .mock-exam-shell {
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    padding: 24px 14px 48px;
  }

  .mock-hero {
    align-items: stretch;
    flex-direction: column;
    gap: 18px;
    padding: 4px 2px 22px;
  }

  .mock-hero__copy {
    min-width: 0;
  }

  .mock-hero__eyebrow-line {
    margin-bottom: 9px;
  }

  .mock-hero__eyebrow {
    font-size: 9px;
    letter-spacing: 0.16em;
  }

  .mock-hero h1 {
    font-size: 30px;
  }

  .mock-hero__copy p {
    margin-top: 9px;
    font-size: 13px;
    line-height: 1.65;
  }

  .mock-hero__structure {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    padding: 14px 16px;
  }

  .mock-layout {
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding-top: 18px;
  }

  .mock-content {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 0;
    padding: 0 14px 18px;
    overflow: hidden;
    border-radius: 12px;
  }

  .mock-tabs {
    gap: 22px;
    height: 56px;
    overflow-x: auto;
  }

  .mock-tabs button {
    flex: 0 0 auto;
    font-size: 14px;
  }

  .catalog-toolbar,
  .record-toolbar {
    align-items: stretch;
    flex-direction: column;
    gap: 12px;
    padding: 16px 0;
  }

  .catalog-search {
    box-sizing: border-box;
    width: 100%;
  }

  .catalog-toolbar--modules .catalog-search {
    width: 100%;
    min-width: 0;
    flex-basis: auto;
  }

  .module-toolbar-filters {
    align-items: stretch;
    flex-direction: column;
  }

  .module-filter-select {
    width: 100%;
    flex-basis: auto;
  }

  .catalog-filters,
  .record-status-switch {
    align-self: flex-start;
    max-width: 100%;
    overflow-x: auto;
  }

  .paper-card {
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }

  .paper-card__main {
    min-width: 0;
    padding: 15px 14px 13px 17px;
  }

  .paper-card__heading {
    flex-direction: column;
    gap: 9px;
  }

  .paper-card__badges {
    flex-wrap: wrap;
  }

  .paper-card__heading h2,
  .record-card h2 {
    overflow-wrap: anywhere;
    font-size: 16px;
  }

  .paper-card__lock-copy {
    max-width: none;
  }

  .paper-card__facts,
  .paper-card__progress {
    flex-wrap: wrap;
    gap: 9px 14px;
    margin-top: 13px;
  }

  .paper-card__actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 12px 14px 14px;
    border-top: 1px solid var(--color-line-soft);
    border-left: 0;
  }

  .state-panel,
  .login-gate {
    min-height: 280px;
    padding: 32px 18px;
  }

  .record-card {
    padding: 16px 14px 8px;
  }

  .record-card__top {
    align-items: flex-start;
  }

  .record-card__details {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .record-card dl {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .record-card dl.record-card__stats--completed {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .mock-sidebar {
    width: 100%;
    min-width: 0;
  }

  .overview-card,
  .notice-card,
  .countdown-card {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    border-radius: 12px;
  }

  :deep(.app-pagination) {
    max-width: 100%;
    overflow-x: auto;
  }
}

@media (max-width: 480px) {
  .mock-exam-shell {
    padding: 20px 10px 40px;
  }

  .mock-content {
    padding-inline: 10px;
  }

  .paper-card__actions {
    grid-template-columns: minmax(0, 1fr);
  }

  .record-card dl {
    grid-template-columns: minmax(0, 1fr);
  }

  .record-card dl.record-card__stats--completed {
    grid-template-columns: minmax(0, 1fr);
  }

  .countdown-card {
    grid-template-columns: 38px minmax(0, 1fr) auto;
    gap: 9px;
    padding: 14px;
  }
}
/* 操作容器只负责排列与间距，按钮样式统一由 AppButton 提供。 */
.state-panel__actions {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>

<style scoped lang="scss" src="@/views/mockExam/mock-exam-desktop.scss"></style>
