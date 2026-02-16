export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  modules: [],
  app: {
    rootTag: 'body',
    head: {
      title: 'Тестовое задание',
    },
  },
  css: ['~/assets/scss/styles.scss'],
  vite: {
    build: {
      cssCodeSplit: false,
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          additionalData: [
            '@use "~/assets/scss/base/_variables.scss" as *;',
            '@use "~/assets/scss/base/_mixins.scss" as *;',
          ].join('\n'),
        },
      },
    },
  },
})
