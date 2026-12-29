import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrestationsApi } from '../../api/prestations-api';
import { Reservation, ReservationsApi } from '../../api/reservations-api';
import { formatDate, formatDuree, formatHeure, formatPrix } from '../../format';

// Date du jour + quelques jours ou mois, au format "2027-01-06" attendu par <input type="date">
function dateDansLeFutur(jours: number, mois = 0) {
  const d = new Date();
  const jourDuMois = d.getDate();
  d.setMonth(d.getMonth() + mois);
  // 29 décembre + 2 mois : le 29 février n'existe pas, on revient au 28
  if (d.getDate() !== jourDuMois) d.setDate(0);
  d.setDate(d.getDate() + jours);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

@Component({
  selector: 'app-reserver',
  imports: [FormsModule],
  templateUrl: './reserver.html',
  styleUrl: './reserver.css',
})
export class Reserver {
  private readonly api = inject(ReservationsApi);
  protected readonly prestations = inject(PrestationsApi).prestations;

  // Les choix du client
  protected readonly prestationId = signal<number | null>(null);
  protected readonly date = signal('');
  protected readonly creneaux = this.api.creneaux(this.date, this.prestationId);

  // Revient à null dès que la prestation ou la date change
  protected readonly heure = linkedSignal<string | null>(() => {
    this.prestationId();
    this.date();
    return null;
  });

  // Ses coordonnées
  protected readonly nom = signal('');
  protected readonly email = signal('');
  protected readonly telephone = signal('');

  // L'état de l'envoi
  protected readonly envoi = signal(false);
  protected readonly erreur = signal<string | null>(null);
  protected readonly confirmation = signal<Reservation | null>(null);

  protected readonly dateMin = dateDansLeFutur(1);
  protected readonly dateMax = dateDansLeFutur(0, 2);

  // Le template ne voit que les membres de la classe
  protected readonly formatDate = formatDate;
  protected readonly formatDuree = formatDuree;
  protected readonly formatHeure = formatHeure;
  protected readonly formatPrix = formatPrix;

  protected choisirHeure(creneau: string) {
    this.heure.set(creneau);
    this.erreur.set(null);
  }

  protected envoyer() {
    const prestationId = this.prestationId();
    const heure = this.heure();
    if (prestationId === null || heure === null) return;

    this.envoi.set(true);
    this.erreur.set(null);

    this.api
      .reserver({
        prestationId,
        debut: `${this.date()}T${heure}`,
        nom: this.nom(),
        email: this.email(),
        telephone: this.telephone(),
      })
      .subscribe({
        next: (reservation) => this.confirmation.set(reservation),
        error: (e: HttpErrorResponse) => {
          this.envoi.set(false);
          if (e.status === 409) {
            this.erreur.set('Ce créneau vient d’être pris. Choisissez une autre heure.');
            this.heure.set(null);
            this.creneaux.reload();
          } else if (e.status === 400) {
            this.erreur.set('Vérifiez vos coordonnées et réessayez.');
          } else {
            this.erreur.set('Le service est indisponible. Réessayez plus tard ou appelez-nous.');
          }
        },
      });
  }
}