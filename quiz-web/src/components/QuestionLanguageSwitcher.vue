<!-- 做题与错题的单题语言入口：复用导航栏图标，仅切换当前题目的中英文。 -->
<script setup lang="ts">
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import { t } from '@/locales'
import type { QuestionLanguage } from '@/types'

defineProps<{ modelValue: QuestionLanguage }>()
const emit = defineEmits<{ 'update:modelValue': [value: QuestionLanguage] }>()
</script>

<template>
  <LanguageSwitcher
    class="question-language-switcher"
    :model-value="modelValue"
    :label="t(modelValue === 'en' ? '将当前题目切换为中文' : '将当前题目切换为英文')"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
