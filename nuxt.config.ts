// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxtjs/tailwindcss'
  ],
  css: [],
  vite: {
    optimizeDeps: {
      include: ['naive-ui', 'vueuc']
    },
    ssr: {
      // Don't externalize naive-ui and vueuc - bundle them for SSR
      noExternal: ['naive-ui', 'vueuc']
    }
  },
  
  nitro: {
    // Ensure vueuc is properly handled during SSR
    esbuild: {
      options: {
        target: 'esnext'
      }
    },
    // Inline vueuc to handle CommonJS properly
    externals: {
      inline: ['vueuc']
    }
  },
  runtimeConfig: {
    // Public variables (Exposed to the client)
    public: {
      FLASK_BACKEND_URL: process.env.NUXT_PUBLIC_FLASK_BACKEND_URL || process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:5000',
      FLASK_BACKEND_KEY: process.env.NUXT_PUBLIC_FLASK_BACKEND_KEY || process.env.NUXT_PUBLIC_API_KEY || ''
    }
  },

  plugins: ['~/plugins/axios.js'],
  
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
        }
      ]
    }
  }
})

