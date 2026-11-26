<script setup lang="ts">
import { computed, ref } from 'vue'
import { useTripsStore } from '@/stores/trips'
import TripCard from '@/components/TripCard.vue'

const store = useTripsStore()

const selectedTag = ref('')
const sortOrder = ref('new')

// всі мітки без повторів
const allTags = computed(() => {
  const tags: string[] = []
  for (const trip of store.trips) {
    for (const tag of trip.tags) {
      if (!tags.includes(tag)) {
        tags.push(tag)
      }
    }
  }
  return tags
})

const shownTrips = computed(() => {
  let result = store.trips

  if (selectedTag.value !== '') {
    result = result.filter((trip) => trip.tags.includes(selectedTag.value))
  }

  // сортування за датою початку
  result = [...result].sort((a, b) => {
    if (sortOrder.value === 'new') {
      return b.dateFrom.localeCompare(a.dateFrom)
    }
    return a.dateFrom.localeCompare(b.dateFrom)
  })

  return result
})
</script>

<template>
  <h1 class="text-2xl font-bold mb-4">Мої подорожі</h1>

  <div class="flex flex-wrap gap-3 mb-6">
    <select v-model="selectedTag" class="select w-auto">
      <option value="">Всі мітки</option>
      <option v-for="tag in allTags" :key="tag" :value="tag">#{{ tag }}</option>
    </select>

    <select v-model="sortOrder" class="select w-auto">
      <option value="new">Спочатку нові</option>
      <option value="old">Спочатку старі</option>
    </select>
  </div>

  <p v-if="shownTrips.length === 0" class="opacity-70">Подорожей з такою міткою немає</p>

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <TripCard v-for="trip in shownTrips" :key="trip.id" :trip="trip" />
  </div>
</template>
