import { http } from '../http'

export type ReservationDemande = {
  prestationId: number
  debut: string // "2027-01-06T10:30:00"
  nom: string
  email: string
  telephone: string
}

export type Reservation = {
  id: number
  prestation: string
  debut: string
  fin: string
}

// Heures de début libres, ex. ["10:00:00", "10:30:00"]
export async function getCreneaux(date: string, prestationId: number) {
  const { data } = await http.get<string[]>('/creneaux', { params: { date, prestationId } })
  return data
}

export async function reserver(demande: ReservationDemande) {
  const { data } = await http.post<Reservation>('/reservations', demande)
  return data
}
