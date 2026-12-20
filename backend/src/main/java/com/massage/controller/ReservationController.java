package com.massage.controller;

import com.massage.dto.ReservationDTO;
import com.massage.dto.ReservationDemandeDTO;
import com.massage.service.ReservationService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ReservationController {

	private final ReservationService reservationService;

	public ReservationController(ReservationService reservationService) {
		this.reservationService = reservationService;
	}

	// Exemple : GET /api/creneaux?date=2027-01-15&prestationId=1 → ["10:00:00", "10:30:00", …]
	// @DateTimeFormat : la date arrive au format 2027-01-15
	@GetMapping("/creneaux")
	public List<LocalTime> findCreneaux(
			@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
			@RequestParam Long prestationId) {
		return reservationService.findCreneaux(date, prestationId);
	}

	// @ResponseStatus : répond 201 Created au lieu de 200
	@PostMapping("/reservations")
	@ResponseStatus(HttpStatus.CREATED)
	public ReservationDTO reserver(@Valid @RequestBody ReservationDemandeDTO demande) {
		return reservationService.reserver(demande);
	}

}
