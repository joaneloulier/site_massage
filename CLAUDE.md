# CLAUDE.md

Site vitrine d'une praticienne de massage, avec réservation en ligne et commande de bons cadeaux.
C'est aussi un projet d'apprentissage : le code doit rester assez simple pour que son auteur puisse tout expliquer.

Le périmètre et l'ordre des étapes sont dans `PLAN.md`. **Étape en cours : 4.1**

## Règles de travail

- Ne coder que l'étape en cours. Ne rien préparer pour les suivantes.
- Choisir la solution la plus courte qui répond au besoin. Pas de classe, couche, option ou dépendance « au cas où ».
- Demander avant d'ajouter une dépendance absente de la section Stack.
- Avancer par petits changements, et expliquer en une ou deux phrases chaque notion nouvelle (annotation, signal…).
- Ne jamais inventer un tarif, un horaire, une prestation ou un texte de présentation : écrire `TODO` et le signaler.

## Stack

- **Backend** : Java 25, Spring Boot 4.2, Maven, Spring Data JPA, Validation
- **Frontend** : Angular 22, TypeScript, Angular Router, `HttpClient`, `FormsModule`, CSS simple
- **Base de données** : PostgreSQL, lancée avec Docker

Ajoutés seulement à leur étape : Spring Security (4), Spring Mail (5), Flyway (7).

## Commandes

```bash
docker compose up -d                      # PostgreSQL, depuis la racine
cd backend && ./mvnw spring-boot:run      # API sur http://localhost:8080
cd backend && ./mvnw test                 # tests
cd frontend-ng && npm install             # première fois
cd frontend-ng && npm start               # site sur http://localhost:4200
cd frontend-ng && npm run build           # vérifie les types et construit le site
cd frontend-ng && npm test                # tests
```

## Architecture

3-tier (Angular → API REST → PostgreSQL). Le backend est en couches : controller → service → repository.

```
compose.yaml
backend/
  pom.xml
  src/main/java/<package>/
    controller/    reçoit la requête HTTP, appelle le service
    service/       règles métier
    repository/    interfaces JpaRepository
    model/         entités JPA
    dto/           données reçues et renvoyées par l'API
frontend-ng/
  proxy.conf.json  proxy /api → http://localhost:8080
  public/          photos et icône
  src/
    styles.css     couleurs et styles communs
    app/
      api/         un service d'appels par ressource
      pages/       un dossier par page (ts, html, css)
      menu/        menu commun à toutes les pages
      format.ts    mise en forme des prix, durées et dates
      app.routes.ts  routes
```

## Conventions backend

- Un service est une classe `@Service`, sans interface ni `Impl`.
- Injection par constructeur.
- Aucune règle métier dans un controller.
- Les DTO sont des `record`, avec les validations (`@NotBlank`, `@Email`…) et `@Valid` dans le controller.
- Ne jamais renvoyer l'entité `Reservation` ou `BonCadeau` telle quelle : passer par un DTO.
- N'écrire que les endpoints et les méthodes réellement appelés, pas un CRUD complet par défaut.
- Dates en `LocalDateTime`, heure de Paris. Prix en `BigDecimal`.

## Conventions frontend

- État des composants avec `signal` et `linkedSignal`. Pas de bibliothèque d'état.
- Lecture avec `httpResource`, envoi avec `HttpClient`. Formulaires avec `FormsModule` (`ngModel`).
- Templates avec `@if` et `@for`.
- Les appels HTTP passent par `src/app/api/`, jamais directement dans un composant.
- Pas de `any`.
- Textes en français. Le site doit être utilisable sur téléphone.

## Nommage

Vocabulaire métier en français (`Prestation`, `Reservation`, `BonCadeau`, `creneau`), termes techniques en anglais (`Controller`, `findById`).

## Règles métier

- Une seule praticienne : deux réservations ne se chevauchent jamais. Deux créneaux se chevauchent si `debutA < finB` et `finA > debutB`.
- La fin d'une réservation est calculée par le backend à partir de la durée de la prestation.
- La disponibilité est toujours revérifiée par le backend au moment d'enregistrer.
- Le prix vient toujours de la base, jamais du frontend.

## Sécurité et données personnelles

- `GET /api/creneaux` ne renvoie que des heures libres, jamais un nom de client.
- Les données des clients ne sont lisibles que sous `/api/admin/**`.
- Ne collecter que nom, email et téléphone. Pas de champ libre : des clients y écriraient des informations de santé.
- Aucun mot de passe ni clé dans Git : variables d'environnement.

## Tests

Tester les règles métier qui peuvent vraiment casser : calcul des créneaux, chevauchement, validité d'un bon cadeau. Pas de test sur les getters ou le CRUD simple.