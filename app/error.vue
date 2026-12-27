<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'
import { calculatorRoutes } from './utils/calculator-routes'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error?.statusCode === 404)
const title = computed(() => isNotFound.value ? 'Page not found' : 'Something went wrong')
const message = computed(() => isNotFound.value
  ? 'The page you were looking for has moved, been removed, or never made it out of the oven.'
  : 'An unexpected error interrupted this bake. Try again or head back to the recipe calculator.')
const codeLabel = computed(() => isNotFound.value ? 'Error 404' : `Error ${props.error?.statusCode ?? 500}`)

/** Clears the Nuxt error state and returns to the recipe calculator. */
function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="border-b border-line bg-header-surface">
      <div class="mx-auto flex min-h-[74px] w-[min(1240px,calc(100%_-_48px))] items-center below-720:min-h-[65px] below-720:w-[calc(100%_-_30px)]">
        <NuxtLink class="brand inline-flex items-center gap-[10px] no-underline" to="/" aria-label="Tipo 00 home">
          <img class="h-[35px] w-[35px] below-720:h-[31px] below-720:w-[31px]" src="/logo.svg" alt="">
          <span class="text-[18px] font-bold tracking-[-.05em] below-720:text-[16px]">Tipo <span class="text-clay-dark">00</span></span>
        </NuxtLink>
      </div>
    </header>

    <main class="mx-auto flex w-[min(1160px,calc(100%_-_48px))] flex-1 flex-col justify-center py-[70px] below-720:w-[calc(100%_-_30px)] below-720:py-[48px]">
      <section class="rounded-[15px] border border-line bg-paper p-[22px] shadow-card below-720:p-[18px]" aria-labelledby="error-title">
        <p class="eyebrow m-0 mb-[9px] font-mono text-[10px] uppercase tracking-[0.13em] text-clay-eyebrow">{{ codeLabel }}</p>
        <h1 id="error-title" class="m-0 font-serif text-[clamp(34px,5vw,56px)] font-semibold leading-[1.08] tracking-[-.045em] below-720:text-[clamp(35px,10vw,47px)]">{{ title }}</h1>
        <p class="mb-0 mt-[12px] max-w-[520px] text-[14px] leading-[1.65] text-muted below-720:text-[13px]">{{ message }}</p>

        <button
          type="button"
          class="mt-[24px] inline-flex items-center justify-center rounded-[8px] border-0 bg-clay px-[16px] py-[11px] text-[12px] font-bold text-on-clay transition-opacity duration-[.15s] hover:opacity-90"
          @click="goHome"
        >
          Back to recipe calculator
        </button>

        <nav class="mt-[27px] grid grid-cols-4 gap-[10px] below-960:grid-cols-2 below-720:gap-[7px] below-420:grid-cols-1" aria-label="Calculator tools">
          <NuxtLink
            v-for="item in calculatorRoutes"
            :key="item.path"
            :to="item.path"
            class="tool-nav__item flex min-w-0 items-center gap-[11px] rounded-[10px] border border-line bg-surface-subtle p-[13px] no-underline transition-[transform,border-color] duration-[.15s] hover:-translate-y-[2px] hover:border-clay-border below-720:gap-[8px] below-720:p-[10px_9px] below-420:p-[11px_13px]"
          >
            <span class="tool-nav__number font-mono text-[10px] text-clay-dark">{{ item.number }}</span>
            <span class="grid min-w-0 gap-[3px]"><strong class="overflow-hidden text-[11px] font-bold text-ellipsis whitespace-nowrap text-ink-soft below-720:text-[10px]">{{ item.navTitle }}</strong><small class="text-[10px] text-muted">{{ item.navDetail }}</small></span>
            <span class="ml-auto text-[13px] text-muted-soft" aria-hidden="true">↗</span>
          </NuxtLink>
        </nav>
      </section>
    </main>

    <footer class="mx-auto flex w-[min(1160px,calc(100%_-_48px))] justify-between border-t border-line pt-[18px] pb-[24px] font-mono text-[10px] uppercase tracking-[0.03em] text-muted-soft below-720:w-[calc(100%_-_30px)] below-720:text-[9px] below-420:gap-[12px]">
      <span>Good dough takes time.</span>
      <span>Keep your hands floured.</span>
    </footer>
  </div>
</template>
