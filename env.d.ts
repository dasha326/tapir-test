/// <reference path="./.nuxt/nuxt.d.ts" />

declare global {
  const ref: typeof import('vue')['ref']
  const computed: typeof import('vue')['computed']
  const onMounted: typeof import('vue')['onMounted']
  const onUnmounted: typeof import('vue')['onUnmounted']
  const $fetch: typeof import('ofetch')['$fetch']
}

export {}
