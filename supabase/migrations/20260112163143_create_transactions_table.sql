/*
  # Création de la table des transactions de trésorerie

  1. Nouvelle Table
    - `transactions`
      - `id` (uuid, clé primaire) - Identifiant unique de la transaction
      - `type` (text) - Type de transaction: 'entree' (revenu) ou 'sortie' (dépense)
      - `montant` (numeric) - Montant de la transaction en devise locale
      - `categorie` (text) - Catégorie de la transaction (ex: vente, achat, charge, etc.)
      - `description` (text) - Description détaillée de la transaction
      - `date` (date) - Date de la transaction
      - `created_at` (timestamptz) - Date de création de l'enregistrement

  2. Sécurité
    - Activation de RLS sur la table `transactions`
    - Politique permettant à tous de lire les transactions (application simple sans auth pour le moment)
    - Politique permettant à tous d'insérer des transactions
    - Politique permettant à tous de mettre à jour leurs transactions
    - Politique permettant à tous de supprimer leurs transactions

  Note: Pour une version de production, il faudrait ajouter l'authentification et restreindre l'accès par utilisateur.
*/

CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('entree', 'sortie')),
  montant numeric NOT NULL CHECK (montant > 0),
  categorie text NOT NULL,
  description text DEFAULT '',
  date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permettre lecture des transactions"
  ON transactions
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Permettre insertion des transactions"
  ON transactions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Permettre mise à jour des transactions"
  ON transactions
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permettre suppression des transactions"
  ON transactions
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);