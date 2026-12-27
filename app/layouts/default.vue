<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <OfflineStatus />
    <PwaUpdatePrompt />
    <main
      id="main-content"
      class="mx-auto w-[min(1160px,calc(100%_-_48px))] flex-1 pt-[46px] pb-[70px] below-720:w-[calc(100%_-_30px)] below-720:pt-[28px] below-720:pb-[48px]"
    >
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
