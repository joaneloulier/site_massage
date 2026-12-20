-- Exécuté à chaque démarrage : une prestation absente est créée, une prestation présente est mise à jour
INSERT INTO prestation (id, nom, description, duree_minutes, prix) VALUES
  (1, 'Massage crânien', 'Votre mental tourne à 100 à l’heure, vous souffrez de maux de tête ou de tensions cervicales, ce massage du crâne, de la zone cou/cervicales et du visage est fait pour vous. Une pause très recherchée qui viendra apaiser votre mental et soulager les tensions crâniennes.', 50, 60.00),
  (2, 'Massage corps entier', 'Vous recherchez un moment de détente globale, le massage associant la réflexologie plantaire et le massage crânien est fait pour vous. L’action sur les zones réflexes des pieds agit sur l’ensemble du corps relançant les circulations et le massage crânien vous emmène vers une détente extrême.', 90, 90.00)
ON CONFLICT (id) DO UPDATE SET
  nom = EXCLUDED.nom,
  description = EXCLUDED.description,
  duree_minutes = EXCLUDED.duree_minutes,
  prix = EXCLUDED.prix;
