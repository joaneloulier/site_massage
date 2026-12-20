import { useEffect, useState } from 'react'
import { getPrestations, type Prestation } from '../api/prestationsApi'

// 50 → « 50 min », 90 → « 1 h 30 »
function formatDuree(dureeMinutes: number) {
  const heures = Math.floor(dureeMinutes / 60)
  const minutes = dureeMinutes % 60
  if (heures === 0) return `${minutes} min`
  if (minutes === 0) return `${heures} h`
  return `${heures} h ${String(minutes).padStart(2, '0')}`
}

function formatPrix(prix: number) {
  return prix.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })
}

function Prestations() {
  const [prestations, setPrestations] = useState<Prestation[]>([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(false)

  useEffect(() => {
    getPrestations()
      .then(setPrestations)
      .catch(() => setErreur(true))
      .finally(() => setChargement(false))
  }, [])

  return (
    <main>
      <h1>Prestations</h1>
      {chargement && <p>Chargement…</p>}
      {erreur && <p>Impossible de charger les prestations.</p>}
      {prestations.map((prestation) => (
        <article key={prestation.id}>
          <h2>{prestation.nom}</h2>
          <p>{prestation.description}</p>
          <p>
            {formatDuree(prestation.dureeMinutes)} – {formatPrix(prestation.prix)}
          </p>
        </article>
      ))}
    </main>
  )
}

export default Prestations
