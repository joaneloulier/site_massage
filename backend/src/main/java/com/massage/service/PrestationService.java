package com.massage.service;

import com.massage.dto.PrestationDTO;
import com.massage.model.Prestation;
import com.massage.repository.PrestationRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PrestationService {

	private final PrestationRepository prestationRepository;

	public PrestationService(PrestationRepository prestationRepository) {
		this.prestationRepository = prestationRepository;
	}

	public List<PrestationDTO> findAll() {
		return prestationRepository.findAll(Sort.by("id")).stream()
				.map(this::toDTO)
				.toList();
	}

	private PrestationDTO toDTO(Prestation prestation) {
		return new PrestationDTO(
				prestation.getId(),
				prestation.getNom(),
				prestation.getDescription(),
				prestation.getDureeMinutes(),
				prestation.getPrix());
	}

}
