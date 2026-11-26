<script setup lang="ts">
import type { Trip } from '@/types'
import { formatDate } from '@/utils/formatDate'

defineProps<{
  trip: Trip
}>()
</script>

<template>
  <RouterLink :to="'/trips/' + trip.id" class="card bg-base-100 shadow hover:shadow-lg transition">
    <figure v-if="trip.photos.length > 0">
      <img :src="trip.photos[0]" :alt="trip.title" class="h-40 w-full object-cover" />
    </figure>
    <div class="card-body">
      <h2 class="card-title">{{ trip.title }}</h2>
      <p class="text-sm opacity-70">{{ trip.country }}<span v-if="trip.city">, {{ trip.city }}</span></p>
      <p class="text-sm opacity-70">{{ formatDate(trip.dateFrom) }} — {{ formatDate(trip.dateTo) }}</p>
      <p>{{ trip.description }}</p>
      <div class="flex flex-wrap gap-1">
        <span v-for="tag in trip.tags" :key="tag" class="badge badge-outline">#{{ tag }}</span>
      </div>
    </div>
  </RouterLink>
</template>
