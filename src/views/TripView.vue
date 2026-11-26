<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTripsStore } from '@/stores/trips'
import { formatDate } from '@/utils/formatDate'

const route = useRoute()
const router = useRouter()
const store = useTripsStore()

const trip = computed(() => store.getTrip(Number(route.params.id)))

// якщо такої подорожі немає — на 404
watchEffect(() => {
  if (!trip.value) {
    router.replace('/404')
  }
})
</script>

<template>
  <div v-if="trip" class="card bg-base-100 shadow">
    <div class="card-body">
      <RouterLink to="/" class="btn btn-sm w-fit">← Назад</RouterLink>

      <h1 class="text-3xl font-bold">{{ trip.title }}</h1>
      <p class="opacity-70">{{ trip.country }}<span v-if="trip.city">, {{ trip.city }}</span> · {{ formatDate(trip.dateFrom) }} — {{ formatDate(trip.dateTo) }}</p>

      <div class="flex flex-wrap gap-1">
        <span v-for="tag in trip.tags" :key="tag" class="badge badge-primary">#{{ tag }}</span>
      </div>

      <p class="mt-2">{{ trip.text }}</p>

      <h2 class="text-xl font-semibold mt-4">Фото</h2>
      <div class="grid gap-2 sm:grid-cols-2">
        <img
          v-for="photo in trip.photos"
          :key="photo"
          :src="photo"
          :alt="trip.title"
          class="rounded-box w-full h-56 object-cover"
        />
      </div>
      <p v-if="trip.photos.length === 0" class="opacity-70">Фото ще немає</p>

      <h2 class="text-xl font-semibold mt-4">Відвідані місця</h2>
      <ul class="list-disc pl-6">
        <li v-for="place in trip.places" :key="place">{{ place }}</li>
      </ul>
    </div>
  </div>
</template>
