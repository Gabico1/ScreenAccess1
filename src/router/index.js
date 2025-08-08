import { createRouter, createWebHistory } from 'vue-router'
import Loginview from '@/views/Loginview.vue'
import UploadView from '@/views/UploadView.vue'
import AdminView from '@/views/AdminView.vue'
import ScreenView from '@/views/ScreenView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Loginview },
  { path: '/upload', component: UploadView },
  { path: '/admin', component: AdminView },
  {path: '/screen', component: ScreenView},
    {
    path: '/site/:siteId',
    component: UploadView
  },
  {
    path: '/site/:siteId/screen/:screenId',
    component: UploadView,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const isAdmin = localStorage.getItem('is_admin') === 'true'

  if (to.path === '/admin' && (!token || !isAdmin)) {
    alert("Accès réservé aux administrateurs.")
    return next('/upload')
  }

  next()
})

export default router
