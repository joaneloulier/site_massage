// Mise en forme des valeurs affichées, utilisée par plusieurs pages

// 50 → « 50 min », 90 → « 1 h 30 »
export function formatDuree(dureeMinutes: number) {
  const heures = Math.floor(dureeMinutes / 60)
  const minutes = dureeMinutes % 60
  if (heures === 0) return `${minutes} min`
  if (minutes === 0) return `${heures} h`
  return `${heures} h ${String(minutes).padStart(2, '0')}`
}

// 60 → « 60 € », 62.5 → « 62,50 € »
export function formatPrix(prix: number) {
  return prix.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
  })
}

// "10:30:00" → « 10 h 30 », "10:00:00" → « 10 h »
export function formatHeure(heure: string) {
  const [h, m] = heure.split(':')
  return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`
}

// "2027-01-06T10:30:00" → « mercredi 6 janvier 2027 »
export function formatDate(dateHeure: string) {
  return new Date(dateHeure).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
