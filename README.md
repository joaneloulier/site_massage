# Site de réservation de massage
Création d'un site de massage dans le cadre d'un projet scolaire.
J'ai utilisé Springboot et Angular et ai fait un site en avec Claude et les skills 
frontend-design et java-spring boot. Pour la base de données j'ai utilisé du Postgresql.

Je me suis largement inspirée pour faire ce site du projet Annuaire Téléphonique :
https://github.com/apprendreacoder/app-annuaire-telephonique-fullstack/
Dont j'ai réalisé le tutoriel en préparation, pré-projet de cet autre projet.

## Fonctionnalités du site
- Pages Accueil, Prestations et Contact
- Liste des prestations, chargée depuis la base
- Réservation : choix d'une prestation, d'une date et d'un créneau libre
- Liste des réservations à venir (à l'URL /api/admin/reservations) : à protéger
  impérativement par un mot de passe (je n'ai pas eu le temps de le faire).

Fonctionnalités prévues, en cours de développement :
- Espace admin protégé
- Emails de confirmation
- Bons cadeaux
- Mise en ligne du site.

## Etapes de réalisation du site
Toutes présentes dans PLAN.md.

## Stack utilisée 
Pour le frontend : Angular 22, TypeScript.

Pour le backend : Java 25, Spring Boot, Maven, Spring Data JPA, Validation.
Base de données : PostgreSQL 18, lancée avec Docker.

Architecture 3-tier: Angular -> API REST -> PostgreSQL. Le backend est décomposé en 
controller -> service -> repository.

## Installation
 
```bash
git clone https://github.com/joaneloulier/site_massage.git
cd site_massage
cp .env.example .env
```
 
Dans `.env`, remplace `à-remplacer` par un mot de passe pour la base, sans guillemets. Ce fichier n'est pas versionné.
 
Puis installe les dépendances du frontend :
 
```bash
cd frontend-ng
npm install
```
 
## Lancer le projet
 
**1. La base de données**, depuis la racine :
 
```bash
docker compose up -d
```
 
PostgreSQL écoute sur le port **5433** de la machine.
 
**2. Le backend**, dans un terminal :
 
```bash
cd backend
./mvnw spring-boot:run
```
 
L'API est sur http://localhost:8080. Le backend lit `DB_PASSWORD` dans `../.env` : il doit être lancé depuis le dossier `backend/`. Dans IntelliJ, règle le **Working directory** de la configuration Run sur `backend`.
 
Au démarrage, Hibernate crée les tables et `data.sql` insère les prestations.
 
**3. Le frontend**, dans un autre terminal :
 
```bash
cd frontend-ng
npm start
```

Le site est sur http://localhost:4200.

## Endpoints API
Dans AdminController.java :
- GET /api/admin/reservcations : donne la liste des réservations à venir,
  A ENLEVER POUR LA VERSION FINALE

Dans PrestationController.java :
- GET /api/prestations : Renvoie la liste des prestations

Dans ReservationController.java :
- POST /reservations : prend un DTO de la réservation envoyée par Angular et crée
  la réservation dans la db.
- GET /api/creneaux?date=…&prestationId=… : créneaux libres d'une journée

