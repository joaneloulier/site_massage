package com.massage.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

import java.math.BigDecimal;

@Entity
public class Prestation {

	// Pas de @GeneratedValue : les id sont écrits dans data.sql
	@Id
	private Long id;

	@Column(nullable = false)
	private String nom;

	// Par défaut une colonne texte est limitée à 255 caractères
	@Column(nullable = false, length = 1000)
	private String description;

	@Column(nullable = false)
	private int dureeMinutes;

	@Column(nullable = false)
	private BigDecimal prix;

	// Constructeur vide exigé par JPA
	protected Prestation() {
	}

	public Long getId() {
		return id;
	}

	public String getNom() {
		return nom;
	}

	public String getDescription() {
		return description;
	}

	public int getDureeMinutes() {
		return dureeMinutes;
	}

	public BigDecimal getPrix() {
		return prix;
	}

}
