package com.massage.service;

import com.massage.model.Reservation;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

// Tests sans Spring ni base : on appelle directement les règles de calcul
class ReservationServiceTest {

	// Lundi 4 janvier 2027, 9 h : « maintenant » est fixé pour que les tests donnent toujours le même résultat
	static final LocalDateTime MAINTENANT = LocalDateTime.of(2027, 1, 4, 9, 0);
	// Mercredi 6 janvier 2027
	static final LocalDate MERCREDI = LocalDate.of(2027, 1, 6);

	static Reservation reservation(LocalDateTime debut, int dureeMinutes) {
		return new Reservation(debut, debut.plusMinutes(dureeMinutes), null, "Client", "client@exemple.fr", "0600000000");
	}

	@Test
	void journeeLibre_toutesLesDemiHeuresJusquaFinirA19h() {
		List<LocalTime> creneaux = ReservationService.creneauxLibres(MERCREDI, 50, List.of(), MAINTENANT);

		assertThat(creneaux).hasSize(17);
		assertThat(creneaux.getFirst()).isEqualTo(LocalTime.of(10, 0));
		assertThat(creneaux.getLast()).isEqualTo(LocalTime.of(18, 0));
	}

	@Test
	void massageDe1h30_dernierCreneauA17h30() {
		List<LocalTime> creneaux = ReservationService.creneauxLibres(MERCREDI, 90, List.of(), MAINTENANT);

		assertThat(creneaux.getLast()).isEqualTo(LocalTime.of(17, 30));
	}

	@Test
	void dimanche_aucunCreneau() {
		LocalDate dimanche = LocalDate.of(2027, 1, 10);

		assertThat(ReservationService.creneauxLibres(dimanche, 50, List.of(), MAINTENANT)).isEmpty();
	}

	@Test
	void reservationExistante_bloqueSonCreneauEtLaPause() {
		// Déjà réservé : 14 h – 14 h 50, donc occupé avec la pause jusqu'à 15 h 05
		List<Reservation> reservations = List.of(reservation(MERCREDI.atTime(14, 0), 50));

		List<LocalTime> creneaux = ReservationService.creneauxLibres(MERCREDI, 50, reservations, MAINTENANT);

		assertThat(creneaux)
				.contains(LocalTime.of(12, 30), LocalTime.of(15, 30))
				// 13 h finirait à 13 h 50, sans 15 min de pause avant 14 h ; 15 h tombe pendant la pause
				.doesNotContain(LocalTime.of(13, 0), LocalTime.of(14, 0), LocalTime.of(14, 30), LocalTime.of(15, 0));
	}

	@Test
	void moinsDe36hAvant_creneauRefuse() {
		// Mardi 5 janvier, minuit : mercredi n'est réservable qu'à partir de 12 h
		LocalDateTime maintenant = LocalDateTime.of(2027, 1, 5, 0, 0);

		List<LocalTime> creneaux = ReservationService.creneauxLibres(MERCREDI, 50, List.of(), maintenant);

		assertThat(creneaux.getFirst()).isEqualTo(LocalTime.of(12, 0));
	}

	@Test
	void plusDe2MoisAvant_aucunCreneau() {
		LocalDate dans2MoisEtUnJour = LocalDate.of(2027, 3, 5);

		assertThat(ReservationService.creneauxLibres(dans2MoisEtUnJour, 50, List.of(), MAINTENANT)).isEmpty();
	}

	@Test
	void heureHorsDesDemiHeures_refusee() {
		assertThat(ReservationService.estLibre(MERCREDI.atTime(10, 15), 50, List.of(), MAINTENANT)).isFalse();
	}

	@Test
	void massageFinissantApresMinuit_refuse() {
		assertThat(ReservationService.estLibre(MERCREDI.atTime(23, 30), 50, List.of(), MAINTENANT)).isFalse();
		assertThat(ReservationService.estLibre(MERCREDI.atTime(23, 0), 90, List.of(), MAINTENANT)).isFalse();
	}

	@Test
	void chevauchement_tientCompteDeLaPause() {
		Reservation existante = reservation(MERCREDI.atTime(10, 0), 50); // fin 10 h 50, pause jusqu'à 11 h 05

		assertThat(ReservationService.chevauche(MERCREDI.atTime(11, 5), MERCREDI.atTime(11, 55), existante)).isFalse();
		assertThat(ReservationService.chevauche(MERCREDI.atTime(11, 4), MERCREDI.atTime(11, 54), existante)).isTrue();
		// Une réservation qui finit 15 min avant le début de l'existante passe
		assertThat(ReservationService.chevauche(MERCREDI.atTime(8, 55), MERCREDI.atTime(9, 45), existante)).isFalse();
		assertThat(ReservationService.chevauche(MERCREDI.atTime(9, 0), MERCREDI.atTime(9, 50), existante)).isTrue();
	}

}
