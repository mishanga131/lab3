import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  // при переході на іншу сторінку прокручуємо вгору
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/trips/:id',
      name: 'trip',
      component: () => import('@/views/TripView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/cabinet',
      component: () => import('@/views/cabinet/CabinetView.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/cabinet/new-trip',
        },
        {
          path: 'new-trip',
          name: 'new-trip',
          component: () => import('@/views/cabinet/NewTripView.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('@/views/cabinet/ProfileView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

// навігаційний гард
router.beforeEach((to) => {
  const auth = useAuthStore()

  // в кабінет тільки після входу
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return '/login'
  }

  // якщо вже увійшов — на логін не пускаємо
  if (to.name === 'login' && auth.isLoggedIn) {
    return '/'
  }
})

export default router
