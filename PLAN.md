# Plan de création du site

## Objectif de la première version

Un client peut découvrir les massages, réserver un créneau et commander un bon cadeau. Ta mère peut voir et gérer ses réservations et ses bons.

Remis à plus tard : Paiement en ligne, comptes clients, modification des textes depuis l'admin, avis, plusieurs langues.

## Choix techniques

| Sujet | Choix | Pourquoi |
|---|---|---|
| Base de données | PostgreSQL dès le début, avec Docker | C'est ta feuille de route, et une seule base à configurer au lieu de H2 puis une autre |
| Langage frontend | TypeScript | Vu en cours ; les erreurs apparaissent avant l'exécution |
| Services Java | Une classe, sans interface | Il n'y aura qu'une seule implémentation |
| TanStack Query, React Hook Form | Pas maintenant | `useState` et `useEffect` suffisent pour deux formulaires |
| React Admin | Pas maintenant | Une page avec deux listes suffit |
| Flyway | À la mise en ligne | Avant, Hibernate crée les tables (`ddl-auto=update`) |
| Spring Boot | 4.2 au lieu de 3.3.2 | La 3.3 du tuto n'est plus maintenue |

## Ce qu'on garde du dépôt annuaire, et ce qui change

**On garde :** les dossiers `backend/` et `frontend/`, les couches controller, service et repository, les DTO, le proxy Vite, `http` et le dossier `api/`.

Lien github de ce répo : https://github.com/apprendreacoder/app-annuaire-telephonique-fullstack/

**On change :**

- `pom.xml` va dans `backend/`. Dans l'annuaire il est à la racine, où Maven cherche le code dans `src/main/java` et non dans `backend/src/main/java`.
- Pas de dossier `service/impl/`, de contrôleur de test, d'export CSV ni de Selenium.
- L'API renvoie des DTO au lieu des entités, pour ne pas exposer les données des clients.

## Modèle de données

**Prestation** : id, nom, description, dureeMinutes, prix

**Reservation** : id, debut, fin, prestation, nom, email, telephone
- Une prestation a 0 ou plusieurs réservations.
- Un créneau bloqué par ma mère (congés, rendez-vous pris par téléphone) est une réservation sans prestation ni client. Pas besoin d'une autre table.

**BonCadeau** (étape 6) : id, code, prestation, nomAcheteur, emailAcheteur, nomBeneficiaire, dateExpiration, statut (`COMMANDE`, `PAYE`, `UTILISE`)

Les horaires d'ouverture sont des constantes dans `ReservationService`. 

Voici les textes des pages ainsi que les guidelines à suivre (couleur d.a)
Page d'Accueil texte
Bonjour, je m’appelle Géraldine Loulier, mariée et maman de quatre enfants.

Après avoir travaillé plusieurs années pour le Ministère des transports, à la naissance de mon quatrième enfant, je décide de quitter la fonction publique pour me consacrer à ma famille.

Puis une rencontre en 2019, Martine Scalzotto. Elle me propose un massage que je reçois. Ce massage relié au divin, nettoie les mémoires et me rend plus vivante, vibrante. C’est alors que je décide de me former auprès de Martine.

Je crée alors MG Massage en 2020, au départ cela signifiait Massage Géraldine, maintenant ce M signifie Multidimensions. Car au fur et à mesure que je pratiquais, l’énergétique est venu à moi, je ressens, nettoie et reprogramme. Je ne cesse depuis de progresser en lien avec vous et le divin. L’ajout des sons diphoniques, du tambour chamanique et du toucher conscient dans ma pratique m’a ouvert d’autres champs des possibles.

Vous souhaitez vivre et vibrer plus fort, vous rapprocher de votre essence divine, vous êtes au bon endroit.

Chacun a des besoins différents, c’est pourquoi, je vous propose un panel de soins et de massages variés.

Je vous laisse feuilleter ces quelques pages afin de choisir le soin qui vous correspond à ce moment précis.

Bonne lecture et à bientôt

Prestations texte :
- Massage crânien, votre mental tourne à 100 à l’heure, vous souffrez de maux de tête ou de tensions cervicales, ce massage du crâne, de la zone cou/cervicales et du visage est fait pour vous. Une pause très recherchée qui viendra apaiser votre mental et soulager les tensions crânienne' .50 min, 60€.
- Massage corps entier,"UVous recherchez un moment de détente globale, le massage associant la réflexologie plantaire et le massage crânien est fait pour vous. L’action sur les zones réflexes des pieds agit sur l’ensemble du corps relançant les circulations et le massage crânien vous emmène vers une détente extrême.", 1h30, 90€.
- 
Attention à soigner la présentation des minutes et du prix.

Réservation texte :
5 Rue des Joncs, Lanta. 0752456932.
Liste des 2 massages avec le prix et le temps.
Heures d'ouverture : 10h - 19h du lundi au samedi.
On choisit l'horaire et la date puis on donne son prénom, nom de famille email. Et on submit.
Délai entre les rendez-vous : 15 min


Délais pour les réservations :
- de 2 mois avant à 36h avant. Réservation confirmée tout de suite.
- Un rendez-vous peut commencer toutes les 30 min, et doit être fini à 19h. Pas de pause à midi.
- 15 min de pause entre deux clients.

Couleurs :
- Fond des pages : #E6C07D
- Menu : #825B35, texte en blanc
- Cartes des prestations : #F5E3C2
- Titres, boutons et détails : #A65626
- Texte : #2F2A24

Photos dans frontend/src/assets
- pour l'accueil : photo_profit
- pour les prestations: massage1 massage tout le corps, massage2 massage de la tête.
- pour toutes les pages en général et l'icône de la page: feuille.png


## Étapes

### 0. Mise en place
- Créer le dépôt Git avec `CLAUDE.md` et `PLAN.md`.
- Backend sur start.spring.io : Maven, Java 25, Spring Web, Spring Data JPA, PostgreSQL Driver, Validation.
- Frontend : `npm create vite@latest frontend -- --template react-ts`, puis `npm install react-router axios`.
- Écrire `compose.yaml` (PostgreSQL), `application.properties` et le proxy Vite.

**Fini quand** le backend démarre connecté à PostgreSQL et que la page React s'affiche.

### 1. Prestations
- Prestations : nom, description, durée, prix. 
1. Massage crânien, 'Un massage qui relâchera les tensions et permettra de se vider la tête' 50 min, 60€. 
2. Massage corps entier,"Un massage qui purifie énergétiquement le corps dans sa globalité.", 1h30, 90€.
- Entité, repository, service, controller : `GET /api/prestations`.
- Insérer les vraies prestations avec un fichier `data.sql`. Il faut `spring.sql.init.mode=always` et `spring.jpa.defer-datasource-initialization=true`, et des `INSERT … ON CONFLICT (id) DO NOTHING` pour ne pas créer de doublons à chaque démarrage.
- Tester avec Postman, puis afficher la liste dans React.




**Fini quand** une prestation passe de la base à l'écran. C'est le trajet complet de l'annuaire, en plus petit.

### 2. Site vitrine
- Pages Accueil, Prestations et Contact, avec un menu commun.
- Mise en forme pensée d'abord pour le téléphone.

**Fini quand** ta mère a relu les textes et validé le style.

### 3. Réservation
- `GET /api/creneaux?date=…&prestationId=…` : les heures libres.
- `POST /api/reservations` : vérifie le créneau, calcule la fin, enregistre. Répond 409 si le créneau est pris.
- Page Réserver : prestation, date, heure, coordonnées, confirmation.
- Tests du chevauchement et du calcul des créneaux.

**Fini quand** un créneau réservé n'est plus proposé et qu'une seconde demande est refusée.

### 4. Espace admin
- Spring Security avec un seul compte, mot de passe en variable d'environnement, sur `/api/admin/**`.
- Voir les réservations à venir, en annuler une, bloquer un créneau.

Choix faits : connexion par formulaire avec session (cookie), protection CSRF gardée, annuler = supprimer la ligne, un blocage a un début et une fin et peut couvrir plusieurs jours, page `/admin` absente du menu.

Étapes intermédiaires, chacune vérifiable avant de passer à la suivante :

**4.1 Liste des réservations à venir**
- `ReservationAdminDTO` (id, debut, fin, prestation, nom, email, telephone : null pour un blocage).
- `findByFinAfterOrderByDebut(maintenant)` et `GET /api/admin/reservations`, encore sans sécurité.

*Fini quand* curl renvoie la liste avec les coordonnées des clients : c'est justement ce qui ne doit pas rester public. Sans risque tant que le site tourne seulement en local.

**4.2 Fermer `/api/admin/**`**
- Ajouter `spring-boot-starter-security` (et `spring-boot-starter-security-test` pour les tests).
- `ADMIN_USER` et `ADMIN_PASSWORD` dans `.env` et `.env.example`, lus par `spring.security.user.name` / `spring.security.user.password`.
- `SecurityConfig` : `/api/admin/**` demande d'être connecté, tout le reste est public ; pas connecté → 401 (pas de redirection).
- Tests MockMvc : `GET /api/admin/reservations` sans connexion → 401 ; connectée (`@WithMockUser`) → 200.

*Fini quand* le même curl qu'en 4.1 répond 401, et que les pages publiques et la réservation marchent toujours.

**4.3 Se connecter et se déconnecter**
- `POST /api/login` (username, password) : 204 si bon, 401 sinon. `POST /api/logout` : 204.
- CSRF avec `csrf.spa()` : jeton dans le cookie `XSRF-TOKEN`, renvoyé par Axios dans l'en-tête `X-XSRF-TOKEN`.

*Fini quand*, avec curl : mauvais mot de passe → 401, bon → 204 puis la liste revient, POST sans jeton → 403, après déconnexion → 401.

**4.4 Page `/admin`**
- `api/adminApi.ts` : login, logout, liste.
- Formulaire de connexion, puis liste ; un 401 (session expirée) ramène au formulaire.

*Fini quand* on se connecte depuis le téléphone, que la session survit à un rechargement, et que « Se déconnecter » ramène au formulaire.

**4.5 Annuler une réservation**
- `DELETE /api/admin/reservations/{id}` : 204, 404 si inconnue.
- Bouton « Annuler » avec confirmation.

*Fini quand* le créneau annulé est de nouveau proposé sur la page Réserver.

**4.6 Bloquer un créneau**
- Remplacer `findByDebutBetween` par `findByDebutBeforeAndFinAfter` : trouve aussi un blocage commencé un jour précédent (semaine de congés).
- `BlocageDTO` (debut, fin) et `POST /api/admin/blocages` : enregistre une réservation sans prestation ni client. Ni horaires d'ouverture ni délais ; 400 si la fin n'est pas après le début, 409 si ça chevauche une réservation (pause de 15 min comprise).
- Tests : blocage sur une réservation refusé ; blocage un dimanche, sur deux jours, accepté.
- Formulaire début / fin dans la page admin.

*Fini quand* une semaine bloquée n'est plus proposée aux clients et qu'un blocage sur un rendez-vous existant est refusé.

**Fini quand** la liste des réservations est inaccessible sans mot de passe.

### 5. Emails
- Confirmation au client et notification à ta mère à chaque réservation.

Fini quand les deux emails arrivent. Si l'envoi échoue, la réservation reste enregistrée.

### 6. Bons cadeaux, sans paiement en ligne
- Page de commande : prestation, acheteur, bénéficiaire.
- Ta mère reçoit le paiement comme d'habitude, puis marque le bon « payé » : le code part alors par email.
- Au rendez-vous, elle le marque « utilisé ».

**Fini quand** un bon fait tout le trajet commandé, payé, utilisé, et ne peut pas servir deux fois.

### 7. Mise en ligne
- Remplacer `ddl-auto=update` par Flyway, avec `ddl-auto=validate`.
- Ajouter dans PostgreSQL une contrainte qui interdit les chevauchements. Elle couvre le cas de deux clients qui valident à la même seconde.
- Servir le site et `/api` sur le même domaine, en HTTPS : pas de CORS à configurer.
- Mettre en place des sauvegardes de la base.
- Publier les mentions légales et la politique de confidentialité, et fixer une durée de conservation des données.

**Fini quand** une vraie réservation marche depuis un téléphone et qu'une sauvegarde a été restaurée une fois.

### Ensuite, si le besoin est là
Paiement en ligne des bons, textes et horaires modifiables dans l'admin, rappel avant le rendez-vous.


**Avant l'étape 6**
- Durée de validité d'un bon, et moyens de paiement acceptés.
- Bon pour une prestation ou pour un montant ? Le plan suppose une prestation.