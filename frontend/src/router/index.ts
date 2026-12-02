
import { createRouter, createWebHistory } from 'vue-router'

import DashboardLayout from '../layouts/DashboardLayout.vue'

import AuthView from '../views/AuthView.vue'

import DashboardView from '../views/DashboardView.vue'
import ContentView from '../views/ContentView.vue'
import AnalyticsView from '../views/AnalyticsView.vue'
import AIInsightsView from '../views/AIInsightsView.vue'
import ContentStudioView from '../views/ContentStudioView.vue'
import AccountsView from '../views/AccountsView.vue'
import ReportsView from '../views/ReportsView.vue'
import SettingsView from '../views/SettingsView.vue'

import { getToken, getCurrentUser } from '../services/api'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/login',
      name: 'login',
      component: AuthView,
    },
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/',
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
        },
        {
          path: 'content',
          name: 'content',
          component: ContentView,
        },
        {
          path: 'analytics',
          name: 'analytics',
          component: AnalyticsView,
        },
        {
          path: 'ai-insights',
          name: 'ai-insights',
          component: AIInsightsView,
        },
        {
          path: 'content-studio',
          name: 'content-studio',
          component: ContentStudioView,
        },
        {
          path: 'accounts',
          name: 'accounts',
          component: AccountsView,
        },
        {
          path: 'reports',
          name: 'reports',
          component: ReportsView,
        },
        {
          path: 'settings',
          name: 'settings',
          component: SettingsView,
        },
      ],
    },
  ],
})

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    if (!getToken()) {
      return { name: 'login' }
    }

    try {
      await getCurrentUser()
    } catch {
      localStorage.removeItem('socialscope_token')
      return { name: 'login' }
    }
  }

  if (to.name === 'login' && getToken()) {
    try {
      await getCurrentUser()
      return { name: 'dashboard' }
    } catch {
      localStorage.removeItem('socialscope_token')
    }
  }

  return true
})

export default router
