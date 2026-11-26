<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTripsStore } from '@/stores/trips'

const store = useTripsStore()
const router = useRouter()

const title = ref('')
const country = ref('')
const city = ref('')
const dateFrom = ref('')
const dateTo = ref('')
const description = ref('')
const text = ref('')
const tags = ref('')
const places = ref('')
const photos = ref('')
const error = ref('')

// "гори, похід" -> ['гори', 'похід']
function toList(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item !== '')
}

function save() {
  // trim — щоб не можна було зберегти назву з самих пробілів
  if (!title.value.trim() || !country.value.trim() || !dateFrom.value || !dateTo.value) {
    error.value = 'Заповніть назву, країну і дати'
    return
  }
  if (dateTo.value < dateFrom.value) {
    error.value = 'Дата кінця не може бути раніше дати початку'
    return
  }

  // мітки з маленької літери і без #, щоб не було дублів у фільтрі
  const tagList: string[] = []
  for (const tag of toList(tags.value)) {
    const clean = tag.toLowerCase().replace('#', '')
    if (!tagList.includes(clean)) {
      tagList.push(clean)
    }
  }

  const id = store.addTrip({
    title: title.value.trim(),
    country: country.value.trim(),
    city: city.value.trim(),
    dateFrom: dateFrom.value,
    dateTo: dateTo.value,
    description: description.value.trim(),
    text: text.value.trim(),
    tags: tagList,
    photos: toList(photos.value),
    places: toList(places.value),
  })

  router.push('/trips/' + id)
}
</script>

<template>
  <form class="card bg-base-100 shadow" @submit.prevent="save">
    <div class="card-body grid gap-3 sm:grid-cols-2">
      <label class="form-control sm:col-span-2">
        <span class="label">Назва *</span>
        <input v-model="title" type="text" class="input w-full" />
      </label>

      <label class="form-control">
        <span class="label">Країна *</span>
        <input v-model="country" type="text" class="input w-full" />
      </label>

      <label class="form-control">
        <span class="label">Місто</span>
        <input v-model="city" type="text" class="input w-full" />
      </label>

      <label class="form-control">
        <span class="label">Дата початку *</span>
        <input v-model="dateFrom" type="date" class="input w-full" />
      </label>

      <label class="form-control">
        <span class="label">Дата кінця *</span>
        <input v-model="dateTo" type="date" class="input w-full" />
      </label>

      <label class="form-control sm:col-span-2">
        <span class="label">Короткий опис</span>
        <input v-model="description" type="text" class="input w-full" />
      </label>

      <label class="form-control sm:col-span-2">
        <span class="label">Повний опис</span>
        <textarea v-model="text" class="textarea w-full" rows="4"></textarea>
      </label>

      <label class="form-control">
        <span class="label">Мітки (через кому)</span>
        <input v-model="tags" type="text" placeholder="гори, похід" class="input w-full" />
      </label>

      <label class="form-control">
        <span class="label">Відвідані місця (через кому)</span>
        <input v-model="places" type="text" class="input w-full" />
      </label>

      <label class="form-control sm:col-span-2">
        <span class="label">Фото (посилання через кому)</span>
        <input v-model="photos" type="text" placeholder="https://..." class="input w-full" />
      </label>

      <p v-if="error" class="text-error sm:col-span-2">{{ error }}</p>

      <button type="submit" class="btn btn-primary sm:col-span-2">Додати подорож</button>
    </div>
  </form>
</template>
