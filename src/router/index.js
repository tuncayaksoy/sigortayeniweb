import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Aradığın Sigorta, En İyi Fiyatla Burada!' } },
  {
    path: '/teklif',
    name: 'quote',
    component: () => import('@/views/QuoteView.vue'),
    meta: { title: 'Ücretsiz Teklif Al' }
  },
  {
    path: '/urunler/:slug',
    name: 'product',
    component: () => import('@/views/ProductView.vue')
  },
  {
    path: '/hakkimizda',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'Hakkımızda' }
  },
  {
    path: '/sss',
    name: 'faq',
    component: () => import('@/views/FaqView.vue'),
    meta: { title: 'Sıkça Sorulan Sorular' }
  },
  {
    path: '/iletisim',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: 'İletişim' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Sayfa Bulunamadı' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 90 }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const base = 'sigortayeni.com'
  document.title = to.meta.title ? `${to.meta.title} | ${base}` : base
})

export default router
