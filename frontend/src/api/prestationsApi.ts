import { http } from '../http'

export type Prestation = {
  id: number
  nom: string
  description: string
  dureeMinutes: number
  prix: number
}

export async function getPrestations() {
  const { data } = await http.get<Prestation[]>('/prestations')
  return data
}
