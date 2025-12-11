export default defineNuxtPlugin((nuxtApp) => {
  // Only run on client
  if (import.meta.server) return

  // Global error handler for debugging
  nuxtApp.vueApp.config.errorHandler = (err, instance, info) => {
    console.error('[Vue Error Handler]', {
      error: err,
      instance,
      info,
      message: err?.message,
      stack: err?.stack
    })
  }

  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    console.error('[Unhandled Promise Rejection]', event.reason)
  })
})

