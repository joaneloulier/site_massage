import { isAxiosError } from 'axios'
import { useEffect, useState, type FormEvent } from 'react'
import { getPrestations, type Prestation } from '../api/prestationsApi'
import { getCreneaux, reserver, type Reservation } from '../api/reservationsApi'
import { formatDate, formatDuree, formatHeure, formatPrix } from '../format'

// Date du jour + quelques jours ou mois, au format "2027-01-06" attendu par <input type="date">
function dateDansLeFutur(jours: number, mois = 0) {
  const d = new Date()
  d.setMonth(d.getMonth() + mois)
  d.setDate(d.getDate() + jours)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function Reserver() {
  const [prestations, setPrestations] = useState<Prestation[]>([])
  const [prestationId, setPrestationId] = useState<number | null>(null)
  const [date, setDate] = useState('')
  const [creneaux, setCreneaux] = useState<string[] | null>(null)
  const [heure, setHeure] = useState<string | null>(null)
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<Reservation | null>(null)

  useEffect(() => {
    getPrestations()
      .then(setPrestations)
      .catch(() => setErreur('Impossible de charger les prestations. Rechargez la page.'))
  }, [])

  // Recharge les heures libres à chaque changement de prestation ou de date
  useEffect(() => {
    if (prestationId === null || date === '') return
    // Si l'utilisateur change de date avant la réponse, on ignore l'ancienne réponse
    let ignorer = false
    getCreneaux(date, prestationId)
      .then((liste) => {
        if (!ignorer) setCreneaux(liste)
      })
      .catch(() => setErreur('Impossible de charger les horaires. Rechargez la page.'))
    return () => {
      ignorer = true
    }
  }, [prestationId, date])

  // Une autre prestation ou une autre date : l'heure choisie et la liste ne valent plus
  function choisirPrestation(id: number) {
    setPrestationId(id)
    setCreneaux(null)
    setHeure(null)
  }

  function choisirDate(nouvelleDate: string) {
    setDate(nouvelleDate)
    setCreneaux(null)
    setHeure(null)
  }

  function envoyer(event: FormEvent) {
    // Empêche le navigateur de recharger la page à l'envoi du formulaire
    event.preventDefault()
    if (prestationId === null || heure === null) return
    setEnvoi(true)
    setErreur(null)
    reserver({ prestationId, debut: `${date}T${heure}`, nom, email, telephone })
      .then(setConfirmation)
      .catch((e: unknown) => {
        if (isAxiosError(e) && e.response?.status === 409) {
          setErreur('Ce créneau vient d’être pris. Choisissez une autre heure.')
          setHeure(null)
          getCreneaux(date, prestationId).then(setCreneaux)
        } else {
          setErreur('La réservation n’a pas été enregistrée. Vérifiez vos coordonnées et réessayez.')
        }
      })
      .finally(() => setEnvoi(false))
  }

  if (confirmation) {
    return (
      <main className="reserver">
        <h1>Rendez-vous confirmé</h1>
        <p>
          {confirmation.prestation}, le {formatDate(confirmation.debut)} à{' '}
          {formatHeure(confirmation.debut.slice(11))}.
        </p>
        <p>5 Rue des Joncs, Lanta. Pour toute question : <a href="tel:+33752456932">07 52 45 69 32</a>.</p>
      </main>
    )
  }

  return (
    <main className="reserver">
      <h1>Réserver</h1>
      <p>
        Au 5 Rue des Joncs, à Lanta, du lundi au samedi de 10 h à 19 h. Pour toute question :{' '}
        <a href="tel:+33752456932">07 52 45 69 32</a>.
      </p>

      <form onSubmit={envoyer}>
        <fieldset>
          <legend>Prestation</legend>
          {prestations.map((prestation) => (
            <label key={prestation.id} className="choix">
              <input
                type="radio"
                name="prestation"
                checked={prestationId === prestation.id}
                onChange={() => choisirPrestation(prestation.id)}
              />
              <span>{prestation.nom}</span>
              <span>
                {formatDuree(prestation.dureeMinutes)}, {formatPrix(prestation.prix)}
              </span>
            </label>
          ))}
        </fieldset>

        {prestationId !== null && (
          <fieldset>
            <legend>Date</legend>
            <input
              type="date"
              value={date}
              min={dateDansLeFutur(1)}
              max={dateDansLeFutur(0, 2)}
              onChange={(e) => choisirDate(e.target.value)}
              aria-label="Date du rendez-vous"
            />
          </fieldset>
        )}

        {creneaux !== null && (
          <fieldset>
            <legend>Heure</legend>
            {creneaux.length === 0 && (
              <p>Aucun horaire libre ce jour-là. Choisissez une autre date.</p>
            )}
            <div className="heures">
              {creneaux.map((creneau) => (
                <button
                  key={creneau}
                  type="button"
                  className={creneau === heure ? 'choisie' : ''}
                  aria-pressed={creneau === heure}
                  onClick={() => setHeure(creneau)}
                >
                  {formatHeure(creneau)}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {heure !== null && (
          <fieldset>
            <legend>Vos coordonnées</legend>
            <label>
              Prénom et nom
              <input value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" required />
            </label>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>
            <label>
              Téléphone
              <input
                type="tel"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                autoComplete="tel"
                required
              />
            </label>
            <button type="submit" className="bouton" disabled={envoi}>
              {envoi ? 'Réservation…' : `Réserver le ${formatDate(`${date}T${heure}`)} à ${formatHeure(heure)}`}
            </button>
          </fieldset>
        )}

        {erreur && (
          <p className="erreur" role="alert">
            {erreur}
          </p>
        )}
      </form>
    </main>
  )
}

export default Reserver
