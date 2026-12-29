import { HttpClient, httpResource } from "@angular/common/http";
import { inject, Service, Signal } from "@angular/core";

export interface ReservationDemande {
    prestationId: number;
    debut: string;
    nom: string;
    email: string;
    telephone: string;
}

export interface Reservation {
    id: number;
    prestation: string;
    debut: string;
    fin: string;
}

@Service()
export class ReservationsApi {
  private readonly http = inject(HttpClient);

  // Heures libres, rechargées dès que la date ou la prestation change
  creneaux(date: Signal<string>, prestationId: Signal<number | null>) {
    return httpResource<string[]>(() => {
      const id = prestationId();
      if (id === null || !date()) return undefined; // pas de requête
      return { url: '/api/creneaux', params: { date: date(), prestationId: id } };
    });
  }

  reserver(demande: ReservationDemande) {
    return this.http.post<Reservation>('/api/reservations', demande);
  }
}