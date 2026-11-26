<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <header class="navbar bg-base-100 shadow">
    <div class="max-w-5xl w-full mx-auto flex justify-between">
      <RouterLink to="/" class="text-xl font-bold">
        🌍 <span class="hidden sm:inline">Щоденник мандрівника</span>
      </RouterLink>

      <nav class="flex gap-2 items-center">
        <RouterLink to="/" class="nav-link btn btn-ghost btn-sm">Стрічка</RouterLink>
        <RouterLink to="/cabinet" class="nav-link btn btn-ghost btn-sm">Кабінет</RouterLink>
        <RouterLink v-if="!auth.isLoggedIn" to="/login" class="nav-link btn btn-ghost btn-sm">Увійти</RouterLink>
        <button v-else class="btn btn-outline btn-sm" @click="logout">Вийти</button>
      </nav>
    </div>
  </header>
</template>
