export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          nom: string
          type: 'entree' | 'sortie'
          description: string
          created_at: string
        }
        Insert: {
          id?: string
          nom: string
          type: 'entree' | 'sortie'
          description?: string
          created_at?: string
        }
        Update: {
          id?: string
          nom?: string
          type?: 'entree' | 'sortie'
          description?: string
          created_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          type: 'entree' | 'sortie'
          montant: number
          categorie: string
          description: string
          date: string
          created_at: string
        }
        Insert: {
          id?: string
          type: 'entree' | 'sortie'
          montant: number
          categorie: string
          description?: string
          date?: string
          created_at?: string
        }
        Update: {
          id?: string
          type?: 'entree' | 'sortie'
          montant?: number
          categorie?: string
          description?: string
          date?: string
          created_at?: string
        }
      }
    }
  }
}

export type Transaction = Database['public']['Tables']['transactions']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
