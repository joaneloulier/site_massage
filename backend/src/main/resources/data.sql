-- Exécuté à chaque démarrage : une prestation déjà présente n'est ni dupliquée ni modifiée
INSERT INTO prestation (id, nom, description, duree_minutes, prix) VALUES
  (1, 'Massage crânien', 'Un massage qui relâchera les tensions et permettra de se vider la tête.', 50, 60.00),
  (2, 'Massage corps entier', 'Un massage qui purifie énergétiquement le corps dans sa globalité.', 90, 90.00)
ON CONFLICT (id) DO NOTHING;
