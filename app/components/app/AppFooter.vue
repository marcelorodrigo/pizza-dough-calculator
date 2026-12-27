<template>
  <footer
    class="site-footer mx-auto flex w-[min(1160px,calc(100%_-_48px))] flex-wrap items-center justify-between gap-[8px_16px] border-t border-line pt-[18px] pb-[24px] font-mono text-[10px] tracking-[0.03em] uppercase text-muted-soft below-720:w-[calc(100%_-_30px)] below-720:text-[9px] below-420:gap-[12px]"
  >
    <span>Good dough takes time.</span>
    <NuxtLink
      to="/about"
      class="footer-about-link no-underline transition-colors duration-[.15s] hover:text-ink-soft"
    >About &amp; privacy</NuxtLink>
    <span>Keep your hands floured.</span>
  </footer>
</template>
