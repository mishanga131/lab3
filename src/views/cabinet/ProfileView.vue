<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

// копія профілю, щоб зміни застосувались тільки після "Зберегти"
const name = ref(auth.profile.name)
const avatar = ref(auth.profile.avatar)
const bio = ref(auth.profile.bio)
const saved = ref(false)
const error = ref('')
const avatarBroken = ref(false)

function changed() {
  saved.value = false
  error.value = ''
}

function changedAvatar() {
  changed()
  avatarBroken.value = false
}

function save() {
  if (!name.value.trim()) {
    error.value = "Ім'я не може бути порожнім"
    return
  }
  auth.profile.name = name.value.trim()
  auth.profile.avatar = avatar.value.trim()
  auth.profile.bio = bio.value.trim()
  saved.value = true
}
</script>

<template>
  <form class="card bg-base-100 shadow" @submit.prevent="save">
    <div class="card-body gap-3">
      <div class="flex items-center gap-4">
        <div class="avatar">
          <div class="w-20 rounded-full bg-base-300 flex items-center justify-center">
            <img v-if="avatar && !avatarBroken" :src="avatar" alt="аватар" @error="avatarBroken = true" />
            <span v-else class="text-3xl">🧳</span>
          </div>
        </div>
        <p class="text-lg font-semibold">{{ name || 'Без імені' }}</p>
      </div>
      <p v-if="avatarBroken" class="text-warning text-sm">Не вдалося завантажити картинку за цим посиланням</p>

      <label class="form-control">
        <span class="label">Ім'я</span>
        <input v-model="name" type="text" class="input w-full" :class="{ 'input-error': error }" @input="changed" />
      </label>

      <label class="form-control">
        <span class="label">Аватар (посилання на картинку)</span>
        <input v-model="avatar" type="text" placeholder="https://..." class="input w-full" @input="changedAvatar" />
      </label>

      <label class="form-control">
        <span class="label">Біографія</span>
        <textarea v-model="bio" class="textarea w-full" rows="4" @input="changed"></textarea>
      </label>

      <p v-if="error" class="text-error">{{ error }}</p>
      <p v-if="saved" class="text-success">Профіль збережено</p>

      <button type="submit" class="btn btn-primary">Зберегти</button>
    </div>
  </form>
</template>
