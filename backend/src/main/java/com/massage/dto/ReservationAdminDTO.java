package com.massage.dto;

import java.time.LocalDateTime;

// Une réservation vue par l'admin, avec les coordonnées du client.
// prestation, nom, email et telephone sont null pour un créneau bloqué.
public record ReservationAdminDTO(Long id, LocalDateTime debut, LocalDateTime fin,
		String prestation, String nom, String email, String telephone) {
}
