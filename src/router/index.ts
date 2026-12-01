import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Typisiert meta.title für alle Routen
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Startseite' },
    },
    {
      path: '/ueber-uns',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'Über uns' },
    },
    {
      path: '/lizenz',
      name: 'license',
      component: () => import('../views/LicenseView.vue'),
      meta: { title: 'Lizenz' },
    },
    {
      path: '/kontakt',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
      meta: { title: 'Kontakt' },
    },
    {
      path: '/impressum',
      name: 'imprint',
      component: () => import('../views/ImprintView.vue'),
      meta: { title: 'Impressum' },
    },
    {
      path: '/datenschutz',
      name: 'privacy',
      component: () => import('../views/PrivacyView.vue'),
      meta: { title: 'Datenschutzerklärung' },
    },
    {
      path: '/barrierefreiheit',
      name: 'accessibility',
      component: () => import('../views/AccessibilityView.vue'),
      meta: { title: 'Erklärung zur Barrierefreiheit' },
    },
    {
      path: '/bildnachweise',
      name: 'credits',
      component: () => import('../views/CreditsView.vue'),
      meta: { title: 'Medien- und Lizenznachweise' },
    },
  ],
  // Nach jedem Seitenwechsel oben beginnen
  scrollBehavior() {
    return { top: 0 }
  },
})

// Eindeutiger Seitentitel pro Route (WCAG 2.4.2)
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} – Run4ward` : 'Run4ward'
})

export default router