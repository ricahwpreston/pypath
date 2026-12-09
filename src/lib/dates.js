// Dates as plain "YYYY-MM-DD" strings, always on the learner's own calendar
// (Manila time for Ricah), never UTC. Studying at 7:30 in the morning
// must count for that morning, not the day before.

function pad(n) {
  return String(n).padStart(2, '0')
}

export function localDateString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number)
  // Noon avoids any daylight-saving edge where midnight doesn't exist.
  const date = new Date(y, m - 1, d + n, 12)
  return localDateString(date)
}
