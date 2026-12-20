package com.massage.controller;

import com.massage.dto.PrestationDTO;
import com.massage.service.PrestationService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/prestations")
public class PrestationController {

	private final PrestationService prestationService;

	public PrestationController(PrestationService prestationService) {
		this.prestationService = prestationService;
	}

	@GetMapping
	public List<PrestationDTO> findAll() {
		return prestationService.findAll();
	}

}
