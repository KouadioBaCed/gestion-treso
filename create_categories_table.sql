-- Script SQL pour créer la table categories dans Supabase
-- À exécuter dans l'onglet SQL Editor de votre dashboard Supabase

-- Créer la table categories
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL UNIQUE,
  type text NOT NULL CHECK (type IN ('entree', 'sortie')),
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Activer RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Politiques d'accès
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

-- Insérer des catégories par défaut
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