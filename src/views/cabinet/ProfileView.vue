<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

// копія профілю, щоб зміни застосувались тільки після "Зберегти"
const name = ref(auth.profile.name)
const avatar = ref(auth.profile.avatar)
const bio = ref(auth.profile.bio)
const saved = ref(false)

function save() {
  auth.profile.name = name.value
  auth.profile.avatar = avatar.value
  auth.profile.bio = bio.value
  saved.value = true
}
</script>

<template>
  <form class="card bg-base-100 shadow" @submit.prevent="save">
    <div class="card-body gap-3">
      <div class="flex items-center gap-4">
        <div class="avatar">
          <div class="w-20 rounded-full bg-base-300">
            <img v-if="avatar" :src="avatar" alt="аватар" />
          </div>
        </div>
        <p class="text-lg font-semibold">{{ name || 'Без імені' }}</p>
      </div>

      <label class="form-control">
        <span class="label">Ім'я</span>
        <input v-model="name" type="text" class="input w-full" @input="saved = false" />
      </label>

      <label class="form-control">
        <span class="label">Аватар (посилання на картинку)</span>
        <input v-model="avatar" type="text" placeholder="https://..." class="input w-full" @input="saved = false" />
      </label>

      <label class="form-control">
        <span class="label">Біографія</span>
        <textarea v-model="bio" class="textarea w-full" rows="4" @input="saved = false"></textarea>
      </label>

      <p v-if="saved" class="text-success">Профіль збережено</p>

      <button type="submit" class="btn btn-primary">Зберегти</button>
    </div>
  </form>
</template>
