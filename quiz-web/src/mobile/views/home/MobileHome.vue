<!-- 移动端首页：按诊断、学习、模考、错题顺序连续展示，复用首页的认证和支付流程。 -->
<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDown, Position, Right, TopRight } from '@element-plus/icons-vue'
import { t, useSiteLocale } from '@/locales'
import HomeDiagnosticIntro from '@/views/home/HomeDiagnosticIntro.vue'
import HomeLearningIntro from '@/views/home/HomeLearningIntro.vue'
import MockPaperCatalog from '@/views/home/MockPaperCatalog.vue'
import HomeMistakeIntro from '@/views/home/HomeMistakeIntro.vue'
import type { ActiveExamType } from '@/stores/auth'
import type { AnnualPlan } from '@/constants/annualMembership'
import AppButton from '@/components/AppButton.vue'
import AnnualMembershipPlans from '@/components/AnnualMembershipPlans.vue'
import MobileLayout from '@/mobile/layouts/MobileLayout.vue'
import wave from '@/assets/home/hero-learning-wave.webp'

defineProps<{ currentExam: ActiveExamType | null }>()
const emit = defineEmits<{
  home: []
  navigate: [path: string]
  'open-payment': [plan: AnnualPlan]
}>()

const { isEnglish } = useSiteLocale()
const plansOpened = ref(false)

// 用户展开会员区时再读取价格，收起后保留已加载的方案。
function handlePlansToggle(event: Event) {
  if ((event.currentTarget as HTMLDetailsElement).open) plansOpened.value = true
}
</script>

<template>
  <MobileLayout
    :current-exam="currentExam"
    @home="emit('home')"
    @navigate="emit('navigate', $event)"
  >
    <div class="mobile-home">
      <slot v-if="$slots.overview" name="overview" />
      <section v-else id="home-marketing-hero" class="intro" aria-labelledby="mobile-home-title">
        <p class="eyebrow">{{ t('ESAT / TMUA 备考平台') }}</p>
        <h1 id="mobile-home-title">
          <template v-if="isEnglish">Know your potential.<br />Make progress<span>.</span></template
          ><template v-else>看清潜力，<br />精准进阶<span>。</span></template>
        </h1>
        <p class="subtitle">
          {{
            isEnglish
              ? 'Find your weak spots. Practise with purpose.'
              : '用真题找到薄弱点，让每一次练习更有方向。'
          }}
        </p>
        <div class="journey">
          <div class="wave">
            <img :src="wave" alt="" width="2172" height="724" fetchpriority="high" />
            <ol :aria-label="t('备考流程：诊断、学习、练习、复盘')">
              <li v-for="step in ['诊断', '学习', '练习', '复盘']" :key="step">{{ t(step) }}</li>
            </ol>
          </div>
        </div>
        <div class="actions">
          <AppButton
            class="start"
            :icon="Position"
            icon-position="right"
            @click="emit('navigate', '/assessment')"
          >
            {{ t('开始免费诊断') }}
          </AppButton>
          <a class="explore" href="#home-learning-intro">
            {{ t('探索学习平台') }}<el-icon><Right /></el-icon>
          </a>
        </div>
      </section>

      <HomeDiagnosticIntro @navigate="emit('navigate', $event)" />
      <HomeLearningIntro @navigate="emit('navigate', $event)" />

      <section class="feature" aria-labelledby="mobile-mock">
        <p class="eyebrow">{{ t('全真模考') }}</p>
        <h2 id="mobile-mock">{{ t('提前进入考试节奏。') }}</h2>
        <p class="subject">
          {{
            isEnglish
              ? 'Choose a paper here and take the timed exam on desktop.'
              : '按正式考试限时作答，请在电脑上完成模考。'
          }}
        </p>
        <MockPaperCatalog mobile @navigate="emit('navigate', $event)" />
      </section>

      <HomeMistakeIntro id="home-mistake-preview" @navigate="emit('navigate', $event)" />
      <nav class="exams" :aria-label="t('考试介绍')">
        <RouterLink
          v-for="exam in ['ESAT', 'TMUA']"
          :key="exam"
          :to="'/exam-intro/' + exam.toLowerCase()"
        >
          <strong
            >{{ exam }} <el-icon><TopRight /></el-icon
          ></strong>
          {{ t(exam === 'ESAT' ? '数学 · 科学' : '数学 · 推理') }}
        </RouterLink>
      </nav>
      <details id="home-pricing" class="pricing" @toggle="handlePlansToggle">
        <summary>
          {{ t('查看会员方案') }} <el-icon><ArrowDown /></el-icon>
        </summary>
        <AnnualMembershipPlans v-if="plansOpened" @select="emit('open-payment', $event)" />
      </details>
    </div>
  </MobileLayout>
</template>

<style scoped src="./home.css"></style>
