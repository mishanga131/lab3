<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const nickname = ref('')
const error = ref('')

function submit() {
  if (nickname.value.trim() === '') {
    error.value = 'Введіть нікнейм'
    return
  }
  auth.login(nickname.value.trim())
  router.push('/cabinet')
}
</script>

<template>
  <div class="card bg-base-100 shadow max-w-sm mx-auto mt-10">
    <form class="card-body" @submit.prevent="submit">
      <h2 class="card-title">Вхід</h2>
      <input
        v-model="nickname"
        type="text"
        placeholder="Нікнейм"
        class="input w-full"
        :class="{ 'input-error': error }"
        @input="error = ''"
      />
      <p v-if="error" class="text-error text-sm">{{ error }}</p>
      <button type="submit" class="btn btn-primary">Увійти</button>
    </form>
  </div>
</template>
