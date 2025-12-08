import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import Dashboard from '@/views/Dashboard.vue'
import Settings from '@/views/Settings.vue'
import Test from '@/Test.vue'

const routes :RouteRecordRaw[] = [
  { path: '/', redirect: '/login' },  // ルートはログイン画面へ遷移
  { path: '/login', name: 'login', component: Login },
  {
    path: '/dashboard',
    component: DashboardLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'settings', name: 'settings', component: Settings },
    ],
  },
  { path: '/test', name: 'test', component: Test },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
