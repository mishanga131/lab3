import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Profile } from '@/types'

// у кожного ніка свій профіль у localStorage
function loadProfile(nickname: string): Profile {
  const saved = localStorage.getItem('profile-' + nickname)
  return saved ? JSON.parse(saved) : { name: nickname, avatar: '', bio: '' }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(sessionStorage.getItem('token') || '')
  const nickname = ref(sessionStorage.getItem('nickname') || '')
  const isLoggedIn = computed(() => token.value !== '')

  const profile = ref<Profile>(loadProfile(nickname.value))

  watch(
    profile,
    () => {
      if (nickname.value) {
        localStorage.setItem('profile-' + nickname.value, JSON.stringify(profile.value))
      }
    },
    { deep: true },
  )

  function login(name: string) {
    // "токен" — просто рядок з ніком і часом входу
    token.value = name + '-' + Date.now()
    nickname.value = name
    sessionStorage.setItem('token', token.value)
    sessionStorage.setItem('nickname', name)
    profile.value = loadProfile(name)
  }

  function logout() {
    token.value = ''
    nickname.value = ''
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('nickname')
  }

  return { token, isLoggedIn, profile, login, logout }
})
