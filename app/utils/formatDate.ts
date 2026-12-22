// サーバー(Vercel は UTC)とブラウザでタイムゾーンが違うと日付がずれて
// Hydration mismatch になるため、常に日本時間で整形する
const formatter = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
})

/** ISO 日付文字列を 2024.06.12 形式(日本時間)に整形する */
export const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return ''
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]))
  return `${parts.year}.${parts.month}.${parts.day}`
}
