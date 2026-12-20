package com.massage.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import java.time.LocalDateTime;

// Ce que le client envoie pour réserver
public record ReservationDemandeDTO(
		@NotNull Long prestationId,
		@NotNull LocalDateTime debut,
		@NotBlank String nom,
		@NotBlank @Email String email,
		// Chiffres, espaces, points et un + au début : « 06 12 34 56 78 », « +33612345678 »
		@NotBlank @Pattern(regexp = "\\+?[0-9 .]{10,20}") String telephone) {
}
