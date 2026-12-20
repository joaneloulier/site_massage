package com.massage.dto;

import java.time.LocalDateTime;

// Ce que l'API renvoie après une réservation : de quoi afficher la confirmation
public record ReservationDTO(Long id, String prestation, LocalDateTime debut, LocalDateTime fin) {
}
