import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Profile } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(sessionStorage.getItem('token') || '')
  const isLoggedIn = computed(() => token.value !== '')

  const savedProfile = localStorage.getItem('profile')
  const profile = ref<Profile>(savedProfile ? JSON.parse(savedProfile) : { name: '', avatar: '', bio: '' })

  watch(
    profile,
    () => {
      localStorage.setItem('profile', JSON.stringify(profile.value))
    },
    { deep: true },
  )

  function login(nickname: string) {
    // "токен" — просто рядок з ніком і часом входу
    token.value = nickname + '-' + Date.now()
    sessionStorage.setItem('token', token.value)
    if (!profile.value.name) {
      profile.value.name = nickname
    }
  }

  function logout() {
    token.value = ''
    sessionStorage.removeItem('token')
  }

  return { token, isLoggedIn, profile, login, logout }
})
