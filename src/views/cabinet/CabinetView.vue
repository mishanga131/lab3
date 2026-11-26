<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>

<template>
  <h1 class="text-2xl font-bold mb-4">Кабінет: {{ auth.profile.name }}</h1>

  <div class="tabs tabs-box mb-4 w-fit">
    <RouterLink to="/cabinet/new-trip" class="tab" active-class="tab-active">Нова подорож</RouterLink>
    <RouterLink to="/cabinet/profile" class="tab" active-class="tab-active">Профіль</RouterLink>
  </div>

  <RouterView />
</template>
