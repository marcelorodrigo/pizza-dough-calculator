<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { DoughRecipeInput } from '../../domain/dough-recipe/types'
import { encodeRecipeShare, SHARE_HASH_PARAM } from '../../utils/recipe-share'

const props = defineProps<{
  recipe: DoughRecipeInput
}>()

const canShare = ref(false)
const statusMessage = ref('')

onMounted(() => {
  canShare.value = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
})

function buildShareUrl(): string {
  const payload = encodeRecipeShare(props.recipe)
  return `${window.location.origin}${window.location.pathname}#${SHARE_HASH_PARAM}=${payload}`
}

function isAbortError(error: unknown): boolean {
  return typeof error === 'object'
    && error !== null
    && 'name' in error
    && error.name === 'AbortError'
}

async function copyRecipeLink() {
  statusMessage.value = ''
  try {
    await navigator.clipboard.writeText(buildShareUrl())
    statusMessage.value = 'Recipe link copied'
  } catch {
    statusMessage.value = 'Could not copy recipe link. Copy the address bar URL instead.'
  }
}

async function shareRecipe() {
  if (typeof navigator.share !== 'function') return
  statusMessage.value = ''
  const url = buildShareUrl()
  try {
    await navigator.share({
      title: 'Tipo 00 pizza dough recipe',
      text: 'My pizza dough recipe',
      url
    })
  } catch (error) {
    if (isAbortError(error)) return
    statusMessage.value = 'Could not share recipe link.'
  }
}
</script>

<template>
  <section
    class="rounded-[15px] border border-line bg-paper p-[20px] shadow-card below-720:p-[18px]"
    aria-label="Share this recipe"
  >
    <p class="eyebrow m-0 mb-[5px] font-mono text-[10px] uppercase tracking-[0.13em] text-clay-eyebrow">Keep the formula</p>
    <h2 class="m-0 font-serif text-[20px] font-semibold tracking-[-.02em]">Share this recipe</h2>
    <p class="mb-[14px] mt-[6px] text-[12px] leading-[1.5] text-muted">
      The recipe travels in the link hash, so it stays out of server logs and works without an account.
    </p>
    <div class="flex flex-wrap items-center gap-[10px]">
      <button
        type="button"
        class="rounded-[8px] border-0 bg-clay px-[13px] py-[9px] text-[12px] font-bold text-on-clay transition-opacity duration-[.15s] hover:opacity-90"
        @click="copyRecipeLink"
      >
        Copy recipe link
      </button>
      <button
        v-if="canShare"
        type="button"
        class="rounded-[8px] border border-line-strong bg-surface px-[13px] py-[9px] text-[12px] font-semibold text-ink transition-colors duration-[.15s] hover:border-clay-border"
        @click="shareRecipe"
      >
        Share recipe
      </button>
    </div>
    <output class="mb-0 mt-[10px] block min-h-[16px] text-[11px] text-muted" aria-live="polite">{{ statusMessage }}</output>
  </section>
</template>
