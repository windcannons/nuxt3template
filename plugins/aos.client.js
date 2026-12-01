import AOS from 'aos'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    AOS.init({
      duration: 700,
      easing: 'ease-in-out',
      offset: 80,
      once: true
    })
  })

  return {
    provide: {
      aos: () => AOS
    }
  }
})
