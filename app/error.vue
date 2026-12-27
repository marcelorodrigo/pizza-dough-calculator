<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'
import { calculatorRoutes } from './utils/calculator-routes'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error?.status === 404)
const title = computed(() => 'Something went wrong')
const message = computed(() => 'An unexpected error interrupted this bake. Try again or head back to the recipe calculator.')
const codeLabel = computed(() => `Error ${props.error?.status ?? 500}`)

/** Clears the Nuxt error state and returns to the recipe calculator. */
function goHome() {
  void clearError({ redirect: '/' })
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

    <main v-if="isNotFound" class="mx-auto flex w-[min(1160px,calc(100%_-_48px))] flex-1 flex-col items-center justify-center py-[64px] below-720:w-[calc(100%_-_30px)] below-720:py-[42px]">
      <section class="w-full max-w-[400px] rounded-t-[4px] bg-paper px-[24px] pt-[26px] pb-[34px] font-mono text-ink shadow-card below-720:px-[18px]" aria-labelledby="error-title">
        <div class="text-center text-[10px] uppercase tracking-[0.16em] text-clay-eyebrow">Tipo 00 · Oven receipt</div>
        <div class="mt-[8px] border-y border-dashed border-line-strong py-[10px] text-center text-[10px] tracking-[0.1em] text-muted">
          <p class="m-0">ERROR 404 · NO ITEMS FOUND</p>
          <p class="m-0 mt-[3px]">ORDER #404 · BAKER'S COPY</p>
        </div>

        <div class="py-[20px] text-center">
          <h1 id="error-title" class="m-0 font-serif text-[clamp(30px,5vw,40px)] font-semibold leading-[1.08] tracking-[-.04em]">Dough recipe not found</h1>
          <p class="mx-auto mt-[10px] mb-0 max-w-[300px] font-sans text-[13px] leading-[1.6] text-muted">
            We searched the kitchen and the till. This page never made it onto the menu — but the
            oven's still warm, so start a fresh one below.
          </p>
        </div>

        <ul class="m-0 grid list-none gap-[9px] border-t border-dashed border-line-strong p-0 py-[16px] text-[11px]">
          <li class="flex items-baseline gap-[6px]"><span>1 × Block of dough</span><span class="min-w-[12px] flex-1 border-b border-dotted border-line-strong"></span><span class="text-clay-dark">404 g</span></li>
          <li class="flex items-baseline gap-[6px]"><span>1 × Hydration</span><span class="min-w-[12px] flex-1 border-b border-dotted border-line-strong"></span><span class="text-clay-dark">0 %</span></li>
          <li class="flex items-baseline gap-[6px]"><span>1 × Fermentation</span><span class="min-w-[12px] flex-1 border-b border-dotted border-line-strong"></span><span class="text-clay-dark">LOST</span></li>
          <li class="flex items-baseline gap-[6px]"><span>1 × Page you wanted</span><span class="min-w-[12px] flex-1 border-b border-dotted border-line-strong"></span><span class="text-clay-dark">MISSING</span></li>
        </ul>

        <div class="border-t border-dashed border-line-strong pt-[14px] text-center">
          <p class="m-0 text-[10px] uppercase tracking-[0.14em] text-muted">TOTAL DUE · NOTHING</p>
          <p class="m-0 mt-[6px] text-[10px] tracking-[0.06em] text-muted-soft">THANK YOU · PLEASE TRY AGAIN</p>
        </div>

        <button
          type="button"
          class="mt-[20px] inline-flex w-full items-center justify-center rounded-[8px] border-0 bg-clay px-[16px] py-[11px] text-[12px] font-bold text-on-clay transition-opacity duration-[.15s] hover:opacity-90"
          @click="goHome"
        >
          Back to the recipe calculator
        </button>

        <nav class="mt-[16px] flex flex-wrap justify-center gap-x-[12px] gap-y-[6px] text-[10px]" aria-label="Calculator tools">
          <NuxtLink
            v-for="item in calculatorRoutes"
            :key="item.path"
            :to="item.path"
            class="text-clay-dark underline underline-offset-[3px] transition-opacity hover:opacity-75"
          >
            {{ item.navTitle }}
          </NuxtLink>
        </nav>
      </section>
    </main>

    <main v-else class="mx-auto flex w-[min(1160px,calc(100%_-_48px))] flex-1 flex-col justify-center py-[70px] below-720:w-[calc(100%_-_30px)] below-720:py-[48px]">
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
