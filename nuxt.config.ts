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
        { name: "theme-color", content: "#00D47D" },
        { name: "author", content: "Drackin" },
        { name: 'description', content: 'Draconv is a fast file converter built with Rust and Tauri, designed to provide a seamless and efficient conversion experience for users across various platforms.' },
        { property: "og:title", content: "Draconv" },
        { property: "og:site_name", content: "draconv.drackin.dev" },
        { property: "og:url", content: "https://draconv.drackin.dev/" },
        { property: "og:image", content: "https://draconv.drackin.dev/banner.png" },
        { property: "og:image:secure_url", content: "https://draconv.drackin.dev/banner.png" },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1920" },
        { property: "og:image:height", content: "1080" },
        { property: "og:image:alt", content: "Draconv - A fast file converter" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://draconv.drackin.dev/banner.png" },
        { name: "twitter:title", content: "Draconv" },
        { name: "twitter:description", content: "Open-source, free and modern file converter" },
        { property: "og:description", content: "Open-source, free and modern file converter" },
        { name: "keywords", content: "draconv, Draconv, free file converter, mp4 to mp3, file converter, fast converter, Rust, Tauri, cross-platform, efficient conversion, Drackin, drackin, drackin best, Drackin Best, github drackin, ess, portfolio, developer, blog drackin, drackin blog, blog, ess web, drackin website, drackin site, drackin me, drackin.com" }
      ],
      htmlAttrs: {
          lang: "en"
      },
    }
  }
})
