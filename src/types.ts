export interface Trip {
  id: number
  title: string
  country: string
  city: string
  dateFrom: string
  dateTo: string
  description: string
  text: string
  tags: string[]
  photos: string[]
  places: string[]
}

export interface Profile {
  name: string
  avatar: string
  bio: string
}
