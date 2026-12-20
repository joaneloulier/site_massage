import { useEffect, useState } from 'react'
import { getPrestations, type Prestation } from '../api/prestationsApi'
import massageCorps from '../assets/massage1.jpg'
import massageTete from '../assets/massage2.jpg'

// Photo de chaque prestation, d'après son id dans data.sql
const photos: Record<number, string> = {
  1: massageTete,
  2: massageCorps,
}

// 50 → « 50 min », 90 → « 1 h 30 »
function formatDuree(dureeMinutes: number) {
  const heures = Math.floor(dureeMinutes / 60)
  const minutes = dureeMinutes % 60
  if (heures === 0) return `${minutes} min`
  if (minutes === 0) return `${heures} h`
  return `${heures} h ${String(minutes).padStart(2, '0')}`
}

// 60 → « 60 € », 62.5 → « 62,50 € »
function formatPrix(prix: number) {
  return prix.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
  })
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
    <main className="prestations">
      <h1>Prestations</h1>
      {chargement && <p>Chargement…</p>}
      {erreur && <p>Impossible de charger les prestations.</p>}
      {prestations.map((prestation) => (
        <article key={prestation.id}>
          <img src={photos[prestation.id]} alt="" />
          <div className="contenu">
            <h2>{prestation.nom}</h2>
            <p>{prestation.description}</p>
            {/* dl : liste de paires « intitulé (dt) / valeur (dd) » */}
            <dl className="infos">
              <div>
                <dt>Durée</dt>
                <dd>{formatDuree(prestation.dureeMinutes)}</dd>
              </div>
              <div>
                <dt>Tarif</dt>
                <dd>{formatPrix(prestation.prix)}</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </main>
  )
}

export default Prestations
