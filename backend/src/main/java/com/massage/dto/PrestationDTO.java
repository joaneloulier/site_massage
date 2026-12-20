package com.massage.dto;

import java.math.BigDecimal;

public record PrestationDTO(Long id, String nom, String description, int dureeMinutes, BigDecimal prix) {
}
