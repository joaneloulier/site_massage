package com.massage.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

import java.time.LocalDateTime;

@Entity
public class Reservation {

	// IDENTITY : PostgreSQL attribue lui-même l'id à l'insertion
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false)
	private LocalDateTime debut;

	@Column(nullable = false)
	private LocalDateTime fin;

	// Plusieurs réservations pour une même prestation : colonne prestation_id
	@ManyToOne
	private Prestation prestation;

	private String nom;

	private String email;

	private String telephone;

	protected Reservation() {
	}

	public Reservation(LocalDateTime debut, LocalDateTime fin, Prestation prestation,
			String nom, String email, String telephone) {
		this.debut = debut;
		this.fin = fin;
		this.prestation = prestation;
		this.nom = nom;
		this.email = email;
		this.telephone = telephone;
	}

	public Long getId() {
		return id;
	}

	public LocalDateTime getDebut() {
		return debut;
	}

	public LocalDateTime getFin() {
		return fin;
	}

	public Prestation getPrestation() {
		return prestation;
	}

	public String getNom() {
		return nom;
	}

	public String getEmail() {
		return email;
	}

	public String getTelephone() {
		return telephone;
	}

}
