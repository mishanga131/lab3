// "2025-07-05" -> "05.07.2025"
export function formatDate(date: string) {
  const parts = date.split('-')
  return parts[2] + '.' + parts[1] + '.' + parts[0]
}
