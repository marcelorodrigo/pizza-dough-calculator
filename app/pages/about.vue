<script setup lang="ts">
import { createPageHead } from '../utils/seo'

useHead(createPageHead('/about'))
</script>

<template>
  <PageHeader
    eyebrow="About Tipo 00"
    title="A quiet kitchen tool."
    description="Tipo 00 is a free pizza dough calculator that keeps your recipes and calculations on your own device."
    badge="About & privacy"
  />
  <section
    class="w-[min(720px,100%)] rounded-[15px] border border-line bg-paper p-[22px] shadow-card below-720:p-[18px]"
    aria-labelledby="about-content-heading"
  >
    <h2 id="about-content-heading" class="m-0 mb-[12px] font-serif text-[23px] font-semibold tracking-[-.025em]">About this calculator</h2>
    <div class="grid gap-[14px] text-[13px] leading-[1.7] text-muted">
      <p class="m-0">
        Tipo 00 is a free, baker-focused pizza dough calculator for home pizza makers. It combines a complete recipe workspace with dedicated tools for flour strength, tin dough mass and water temperature.
      </p>
      <p class="m-0">
        Every calculation runs in your browser on your device. There are no accounts, no server, and no cloud storage; your inputs are saved only on this device so you can pick up where you left off.
      </p>
      <p class="m-0">
        After your first online visit, you can install the app and use it offline. Nothing you enter is sent anywhere.
      </p>
      <p class="m-0">
        Tipo 00 is open source. You can read the code on
        <NuxtLink
          to="https://github.com/marcelorodrigo/tipo00"
          class="font-semibold text-clay-dark underline decoration-clay-border underline-offset-[3px] hover:text-clay"
          target="_blank"
          rel="noopener noreferrer"
        >Source on GitHub</NuxtLink>.
      </p>
    </div>
  </section>
</template>
