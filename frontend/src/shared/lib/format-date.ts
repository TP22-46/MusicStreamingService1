export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  })
}