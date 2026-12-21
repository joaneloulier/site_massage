import { useEffect, useState } from 'react'
import { getPrestations, type Prestation } from '../api/prestationsApi'
import { formatDuree, formatPrix } from '../format'
import massageCorps from '../assets/massage1.jpg'
import massageTete from '../assets/massage2.jpg'

// Photo de chaque prestation, d'après son id dans data.sql
const photos: Record<number, string> = {
  1: massageTete,
  2: massageCorps,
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
      {/* Une colonne par prestation : photo, nom, description, durée et tarif les uns sous les autres */}
      <div className="colonnes">
        {prestations.map((prestation) => (
          <article key={prestation.id}>
            <img src={photos[prestation.id]} alt="" />
            <h2>{prestation.nom}</h2>
            <p>{prestation.description}</p>
            {/* dl : liste de paires « intitulé (dt) / valeur (dd) » */}
            <dl className="infos">
              <dt>Durée</dt>
              <dd>{formatDuree(prestation.dureeMinutes)}</dd>
              <dt>Tarif</dt>
              <dd>{formatPrix(prestation.prix)}</dd>
            </dl>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Prestations
