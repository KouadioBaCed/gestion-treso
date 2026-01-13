/*
  # Création de la table des catégories

  1. Nouvelle Table
    - `categories`
      - `id` (uuid, clé primaire) - Identifiant unique de la catégorie
      - `nom` (text) - Nom de la catégorie
      - `type` (text) - Type de catégorie: 'entree' (revenu) ou 'sortie' (dépense)
      - `description` (text) - Description optionnelle de la catégorie
      - `created_at` (timestamptz) - Date de création

  2. Sécurité
    - Activation de RLS sur la table `categories`
    - Politiques permettant la lecture, insertion, mise à jour et suppression
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL UNIQUE,
  type text NOT NULL CHECK (type IN ('entree', 'sortie')),
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permettre lecture des catégories"
  ON categories
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Permettre insertion des catégories"
  ON categories
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Permettre mise à jour des catégories"
  ON categories
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permettre suppression des catégories"
  ON categories
  FOR DELETE
  TO anon
  USING (true);

-- Insérer quelques catégories par défaut
INSERT INTO categories (nom, type, description) VALUES
  ('Salaire', 'entree', 'Revenus salariaux'),
  ('Vente', 'entree', 'Revenus de ventes'),
  ('Investissement', 'entree', 'Revenus d''investissements'),
  ('Nourriture', 'sortie', 'Dépenses alimentaires'),
  ('Transport', 'sortie', 'Dépenses de transport'),
  ('Logement', 'sortie', 'Loyer, charges, etc.'),
  ('Loisirs', 'sortie', 'Divertissements et loisirs'),
  ('Santé', 'sortie', 'Dépenses médicales')
ON CONFLICT (nom) DO NOTHING;