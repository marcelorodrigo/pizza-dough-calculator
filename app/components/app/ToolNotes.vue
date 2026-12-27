<script setup lang="ts">
import { computed } from 'vue'
import { toolContent, type ToolContentPath } from '../../utils/tool-content'

const props = defineProps<{
  path: ToolContentPath
}>()

const content = computed(() => toolContent[props.path])
</script>

<template>
  <section
    class="mt-[27px] rounded-[15px] border border-line bg-surface-subtle p-[22px] below-720:p-[18px]"
    aria-labelledby="tool-notes-heading"
  >
    <div class="max-w-[760px]">
      <p class="eyebrow m-0 mb-[6px] font-mono text-[10px] uppercase tracking-[0.13em] text-clay-eyebrow">Good to know</p>
      <h2 id="tool-notes-heading" class="m-0 font-serif text-[21px] font-semibold tracking-[-.02em]">{{ content.heading }}</h2>
      <div class="mt-[12px] grid gap-[10px] text-[13px] leading-[1.7] text-muted">
        <p v-for="(paragraph, index) in content.paragraphs" :key="index" class="m-0">{{ paragraph }}</p>
      </div>
      <section class="mt-[20px] border-t border-line-subtle pt-[18px]" aria-labelledby="tool-faq-heading">
        <h2 id="tool-faq-heading" class="m-0 font-serif text-[18px] font-semibold tracking-[-.015em] text-ink-soft">Questions bakers ask</h2>
        <dl class="m-0 mt-[12px] grid gap-[13px]">
          <div v-for="faq in content.faqs" :key="faq.question" class="grid gap-[4px]">
            <dt class="text-[13px] font-semibold text-ink-soft">{{ faq.question }}</dt>
            <dd class="m-0 text-[13px] leading-[1.65] text-muted">{{ faq.answer }}</dd>
          </div>
        </dl>
      </section>
    </div>
  </section>
</template>
