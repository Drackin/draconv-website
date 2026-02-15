// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/device',
  ],
  app: {
    head: {
      title: 'Draconv - A fast file converter',
      link: [
        { rel: 'icon', type: 'image/png', href: '/icon.png' },
      ],
      meta: [
        { name: 'description', content: 'Draconv is a fast file converter built with Rust and Tauri, designed to provide a seamless and efficient conversion experience for users across various platforms.' },
        { name: 'keywords', content: 'file converter, fast converter, Rust, Tauri, cross-platform, efficient conversion' },
      ]
    }
  }
})