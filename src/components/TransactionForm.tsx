import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Category } from '../lib/database.types';

interface TransactionFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function TransactionForm({ onClose, onSuccess }: TransactionFormProps) {
  const [type, setType] = useState<'entree' | 'sortie'>('entree');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('nom');

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des catégories:', error);
    } finally {
      setLoadingCategories(false);
    }
  };

  const filteredCategories = categories.filter(cat => cat.type === type);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!montant || !categorie) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const montantNum = parseFloat(montant);
    if (isNaN(montantNum) || montantNum <= 0) {
      setError('Le montant doit être un nombre positif');
      return;
    }

    setLoading(true);

    try {
      const { error: insertError } = await supabase
        .from('transactions')
        .insert({
          type,
          montant: montantNum,
          categorie,
          description,
          date,
        } as any);

      if (insertError) throw insertError;

      onSuccess();
    } catch (err) {
      console.error('Erreur lors de l\'ajout de la transaction:', err);
      setError('Une erreur est survenue lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white via-slate-50 to-blue-50 w-full sm:max-w-lg sm:rounded-2xl rounded-t-3xl max-h-[90vh] overflow-hidden shadow-2xl border border-white/20">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white p-6 flex items-center justify-between shadow-lg">
          <h2 className="text-2xl font-bold">Nouvelle transaction</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-all duration-200 hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Type de transaction *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setType('entree');
                  setCategorie('');
                }}
                className={`p-5 rounded-xl border-2 font-semibold transition-all duration-300 transform hover:scale-105 ${
                  type === 'entree'
                    ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-green-100 text-emerald-700 shadow-lg shadow-emerald-200'
                    : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-gray-600'
                }`}
              >
                Entrée d'argent
              </button>
              <button
                type="button"
                onClick={() => {
                  setType('sortie');
                  setCategorie('');
                }}
                className={`p-5 rounded-xl border-2 font-semibold transition-all duration-300 transform hover:scale-105 ${
                  type === 'sortie'
                    ? 'border-red-500 bg-gradient-to-br from-red-50 to-pink-100 text-red-700 shadow-lg shadow-red-200'
                    : 'border-gray-200 hover:border-red-300 hover:bg-red-50/50 text-gray-600'
                }`}
              >
                Sortie d'argent
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Montant (FCFA) *
            </label>
            <input
              type="number"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
              placeholder="Ex: 5000"
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg font-medium transition-all duration-200 bg-white/80 backdrop-blur-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Catégorie *
            </label>
            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg font-medium transition-all duration-200 bg-white/80 backdrop-blur-sm"
              required
              disabled={loadingCategories}
            >
              <option value="">
                {loadingCategories ? 'Chargement...' : 'Sélectionnez une catégorie'}
              </option>
              {filteredCategories.map((cat) => (
                <option key={cat.id} value={cat.nom}>
                  {cat.nom}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ajoutez des détails (optionnel)"
              rows={3}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-lg transition-all duration-200 bg-white/80 backdrop-blur-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Date *
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg font-medium transition-all duration-200 bg-white/80 backdrop-blur-sm"
              required
            />
          </div>

          {error && (
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 text-red-700 px-5 py-4 rounded-xl font-medium shadow-sm">
              {error}
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 hover:scale-105 bg-white/80 backdrop-blur-sm"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:via-indigo-700 hover:to-purple-800 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-blue-500/25"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
