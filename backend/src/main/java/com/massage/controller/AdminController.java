package com.massage.controller;

import com.massage.dto.ReservationAdminDTO;
import com.massage.service.ReservationService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

// Les endpoints de l'admin. Encore publics : ils seront protégés à l'étape 4.2.
@RestController
@RequestMapping("/api/admin")
public class AdminController {

	private final ReservationService reservationService;

	public AdminController(ReservationService reservationService) {
		this.reservationService = reservationService;
	}

	@GetMapping("/reservations")
	public List<ReservationAdminDTO> findAVenir() {
		return reservationService.findAVenir();
	}

}
