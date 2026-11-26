import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Trip } from '@/types'
import { startTrips } from '@/data/trips'

export const useTripsStore = defineStore('trips', () => {
  const saved = localStorage.getItem('trips')
  const trips = ref<Trip[]>(saved ? JSON.parse(saved) : startTrips)

  // зберігаємо подорожі, щоб нові не зникали після перезавантаження
  watch(
    trips,
    () => {
      localStorage.setItem('trips', JSON.stringify(trips.value))
    },
    { deep: true },
  )

  function getTrip(id: number) {
    return trips.value.find((trip) => trip.id === id)
  }

  function addTrip(trip: Omit<Trip, 'id'>) {
    const newTrip = { ...trip, id: Date.now() }
    trips.value.push(newTrip)
    return newTrip.id
  }

  return { trips, getTrip, addTrip }
})
