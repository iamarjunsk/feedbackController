// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  devServer: {
    port: 3500,
    host: '0.0.0.0',
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3000',
    },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'FeedbackFlow',
      meta: [
        { name: 'description', content: 'Headless Feedback-as-a-Service managed dashboard' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})
