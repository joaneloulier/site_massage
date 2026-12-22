package com.massage.service;

import com.massage.dto.ReservationAdminDTO;
import com.massage.dto.ReservationDTO;
import com.massage.dto.ReservationDemandeDTO;
import com.massage.model.Prestation;
import com.massage.model.Reservation;
import com.massage.repository.PrestationRepository;
import com.massage.repository.ReservationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Period;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

@Service
public class ReservationService {

	// Règles de réservation, voir PLAN.md
	static final LocalTime OUVERTURE = LocalTime.of(10, 0);
	static final LocalTime FERMETURE = LocalTime.of(19, 0);
	static final Duration PAS = Duration.ofMinutes(30);
	static final Duration PAUSE = Duration.ofMinutes(15);
	static final Duration DELAI_MINIMUM = Duration.ofHours(36);
	static final Period DELAI_MAXIMUM = Period.ofMonths(2);
	static final ZoneId PARIS = ZoneId.of("Europe/Paris");

	private final ReservationRepository reservationRepository;
	private final PrestationRepository prestationRepository;

	public ReservationService(ReservationRepository reservationRepository,
			PrestationRepository prestationRepository) {
		this.reservationRepository = reservationRepository;
		this.prestationRepository = prestationRepository;
	}

	public List<LocalTime> findCreneaux(LocalDate date, Long prestationId) {
		Prestation prestation = findPrestation(prestationId);
		return creneauxLibres(date, prestation.getDureeMinutes(), reservationsDuJour(date), maintenant());
	}

	public ReservationDTO reserver(ReservationDemandeDTO demande) {
		Prestation prestation = findPrestation(demande.prestationId());
		LocalDateTime debut = demande.debut();
		List<Reservation> reservations = reservationsDuJour(debut.toLocalDate());

		// Revérifié ici : le créneau a pu être pris depuis que le client a vu la liste
		if (!estLibre(debut, prestation.getDureeMinutes(), reservations, maintenant())) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce créneau n'est pas disponible.");
		}

		Reservation reservation = reservationRepository.save(new Reservation(
				debut,
				debut.plusMinutes(prestation.getDureeMinutes()),
				prestation,
				demande.nom().trim(),
				demande.email().trim(),
				demande.telephone().trim()));

		return new ReservationDTO(reservation.getId(), prestation.getNom(),
				reservation.getDebut(), reservation.getFin());
	}

	public List<ReservationAdminDTO> findAVenir() {
		return reservationRepository.findByFinAfterOrderByDebut(maintenant()).stream()
				.map(ReservationService::toAdminDTO)
				.toList();
	}

	// Les heures de début possibles ce jour-là, toutes les 30 minutes
	static List<LocalTime> creneauxLibres(LocalDate date, int dureeMinutes,
			List<Reservation> reservations, LocalDateTime maintenant) {
		List<LocalTime> creneaux = new ArrayList<>();
		for (LocalTime heure = OUVERTURE; heure.isBefore(FERMETURE); heure = heure.plus(PAS)) {
			if (estLibre(date.atTime(heure), dureeMinutes, reservations, maintenant)) {
				creneaux.add(heure);
			}
		}
		return creneaux;
	}

	static boolean estLibre(LocalDateTime debut, int dureeMinutes,
			List<Reservation> reservations, LocalDateTime maintenant) {
		LocalDateTime fin = debut.plusMinutes(dureeMinutes);
		LocalTime heure = debut.toLocalTime();

		boolean ouvert = debut.getDayOfWeek() != DayOfWeek.SUNDAY
				&& !heure.isBefore(OUVERTURE)
				// Date et heure : 0 h 20 le lendemain est bien après 19 h
				&& !fin.isAfter(debut.toLocalDate().atTime(FERMETURE))
				&& heure.toSecondOfDay() % PAS.toSeconds() == 0;
		boolean dansLesDelais = !debut.isBefore(maintenant.plus(DELAI_MINIMUM))
				&& !debut.isAfter(maintenant.plus(DELAI_MAXIMUM));

		return ouvert && dansLesDelais
				&& reservations.stream().noneMatch(r -> chevauche(debut, fin, r));
	}

	// Chevauchement, en gardant une pause après chaque rendez-vous :
	// la nouvelle réservation [debut, fin] et r se chevauchent si
	// debut < fin de r + pause  et  fin + pause > début de r
	static boolean chevauche(LocalDateTime debut, LocalDateTime fin, Reservation r) {
		return debut.isBefore(r.getFin().plus(PAUSE)) && fin.plus(PAUSE).isAfter(r.getDebut());
	}

	private Prestation findPrestation(Long id) {
		return prestationRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Prestation inconnue."));
	}

	private List<Reservation> reservationsDuJour(LocalDate date) {
		return reservationRepository.findByDebutBetween(date.atStartOfDay(), date.atTime(LocalTime.MAX));
	}

	// Un créneau bloqué n'a pas de prestation : on évite le NullPointerException
	private static ReservationAdminDTO toAdminDTO(Reservation r) {
		String prestation = r.getPrestation() == null ? null : r.getPrestation().getNom();
		return new ReservationAdminDTO(r.getId(), r.getDebut(), r.getFin(),
				prestation, r.getNom(), r.getEmail(), r.getTelephone());
	}

	private LocalDateTime maintenant() {
		return LocalDateTime.now(PARIS);
	}

}
