package com.massage.repository;

import com.massage.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

	// Spring Data écrit la requête à partir du nom : WHERE debut BETWEEN :du AND :au
	List<Reservation> findByDebutBetween(LocalDateTime du, LocalDateTime au);

	// WHERE fin > :maintenant ORDER BY debut : les réservations pas encore finies, la plus proche en premier
	List<Reservation> findByFinAfterOrderByDebut(LocalDateTime maintenant);

}
