import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Transaction, Category } from '../lib/database.types';

const Admin = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'transactions' | 'categories'>('transactions');

  // États pour le formulaire de catégorie
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    nom: '',
    type: 'entree' as 'entree' | 'sortie',
    description: ''
  });

  useEffect(() => {
    loadTransactions();
    loadCategories();
  }, []);

  const loadTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des transactions:', error);
    } finally {
      setLoading(false);
    }
  };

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
    }
  };

  const handleDeleteTransaction = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) return;

    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadTransactions();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingCategory) {
        // Mise à jour
        const { error } = await (supabase as any)
          .from('categories')
          .update({
            nom: categoryForm.nom,
            type: categoryForm.type,
            description: categoryForm.description
          })
          .eq('id', editingCategory.id);

        if (error) throw error;
      } else {
        // Création
        const { error } = await (supabase as any)
          .from('categories')
          .insert([{
            nom: categoryForm.nom,
            type: categoryForm.type,
            description: categoryForm.description
          }]);

        if (error) throw error;
      }

      loadCategories();
      setShowCategoryForm(false);
      setEditingCategory(null);
      setCategoryForm({ nom: '', type: 'entree', description: '' });
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de la catégorie:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryForm({
      nom: category.nom,
      type: category.type,
      description: category.description
    });
    setShowCategoryForm(true);
  };

  const handleDeleteCategory = async (id: string, nom: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer la catégorie "${nom}" ?`)) return;

    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadCategories();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex justify-center items-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
          <div className="absolute inset-0 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
        </div>
        <p className="ml-4 text-lg font-medium text-gray-700">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <header className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Administration
            </h1>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <span className="text-white/90 font-medium">Mode démonstration</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        {/* Onglets */}
        <div className="mb-8">
          <nav className="flex space-x-4 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                activeTab === 'transactions'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
              }`}
            >
              📊 Transactions
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                activeTab === 'categories'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
              }`}
            >
              🏷️ Catégories
            </button>
          </nav>
        </div>

        {activeTab === 'transactions' && (
          <div className="px-4 py-6 sm:px-0">
            <div className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50 rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm">
              <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
              <div className="relative px-6 py-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  📊 Toutes les transactions
                </h3>
                <p className="text-gray-600 font-medium">
                  Gestion complète des transactions de l'application
                </p>
              </div>
              <ul className="relative divide-y divide-white/30">
                {transactions.map((transaction) => (
                  <li key={transaction.id} className="px-6 py-5 hover:bg-white/10 transition-all duration-200 transform hover:scale-[1.01]">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-lg font-semibold text-gray-900 truncate">
                            {transaction.description || 'Sans description'}
                          </p>
                          <div className="ml-3 flex-shrink-0">
                            <span className={`px-3 py-1 inline-flex text-sm font-bold rounded-full shadow-sm ${
                              transaction.type === 'entree'
                                ? 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200'
                                : 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border border-red-200'
                            }`}>
                              {transaction.type === 'entree' ? '💰 Revenus' : '💸 Dépenses'}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center text-gray-600">
                            <span className="font-semibold mr-2">💵 Montant:</span>
                            <span className={`font-bold text-lg ${
                              transaction.type === 'entree' ? 'text-emerald-600' : 'text-red-600'
                            }`}>
                              {transaction.montant} FCFA
                            </span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <span className="font-semibold mr-2">🏷️ Catégorie:</span>
                            <span className="font-medium">{transaction.categorie}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <span className="font-semibold mr-2">📅 Date:</span>
                            <span className="font-medium">
                              {new Date(transaction.date).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="ml-6 flex-shrink-0">
                        <button
                          onClick={() => handleDeleteTransaction(transaction.id)}
                          className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-red-500/25"
                        >
                          🗑️ Supprimer
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-8">
            {/* Bouton ajouter catégorie */}
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">
                  🏷️ Gestion des catégories
                </h3>
                <p className="text-gray-600 font-medium">
                  Organisez vos transactions avec des catégories personnalisées
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingCategory(null);
                  setCategoryForm({ nom: '', type: 'entree', description: '' });
                  setShowCategoryForm(true);
                }}
                className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 hover:from-green-600 hover:via-emerald-700 hover:to-teal-700 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-green-500/25"
              >
                ➕ Nouvelle catégorie
              </button>
            </div>

            {/* Formulaire catégorie */}
            {showCategoryForm && (
              <div className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50 rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm p-8">
                <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
                <div className="relative">
                  <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    {editingCategory ? '✏️ Modifier la catégorie' : '🆕 Nouvelle catégorie'}
                  </h4>
                  <form onSubmit={handleCategorySubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="nom" className="block text-sm font-semibold text-gray-800 mb-2">
                          📝 Nom de la catégorie *
                        </label>
                        <input
                          type="text"
                          id="nom"
                          required
                          value={categoryForm.nom}
                          onChange={(e) => setCategoryForm({...categoryForm, nom: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg font-medium transition-all duration-200 bg-white/80 backdrop-blur-sm"
                          placeholder="ex: Nourriture, Transport..."
                        />
                      </div>
                      <div>
                        <label htmlFor="type" className="block text-sm font-semibold text-gray-800 mb-2">
                          🎯 Type de catégorie *
                        </label>
                        <select
                          id="type"
                          value={categoryForm.type}
                          onChange={(e) => setCategoryForm({...categoryForm, type: e.target.value as 'entree' | 'sortie'})}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg font-medium transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        >
                          <option value="entree">💰 Revenus (Entrée)</option>
                          <option value="sortie">💸 Dépenses (Sortie)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="description" className="block text-sm font-semibold text-gray-800 mb-2">
                        📖 Description (optionnel)
                      </label>
                      <textarea
                        id="description"
                        value={categoryForm.description}
                        onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})}
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-lg transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Description de la catégorie..."
                      />
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowCategoryForm(false);
                          setEditingCategory(null);
                          setCategoryForm({ nom: '', type: 'entree', description: '' });
                        }}
                        className="px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 hover:scale-105 bg-white/80 backdrop-blur-sm"
                      >
                        ❌ Annuler
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-800 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25"
                      >
                        {editingCategory ? '💾 Modifier' : '✅ Créer'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Liste des catégories */}
            <div className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50 rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm">
              <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
              <ul className="relative divide-y divide-white/30">
                {categories.map((category) => (
                  <li key={category.id} className="px-6 py-5 hover:bg-white/10 transition-all duration-200 transform hover:scale-[1.01]">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-lg font-semibold text-gray-900">
                            {category.nom}
                          </p>
                          <div className="ml-3 flex-shrink-0">
                            <span className={`px-3 py-1 inline-flex text-sm font-bold rounded-full shadow-sm ${
                              category.type === 'entree'
                                ? 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200'
                                : 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border border-red-200'
                            }`}>
                              {category.type === 'entree' ? '💰 Revenus' : '💸 Dépenses'}
                            </span>
                          </div>
                        </div>
                        {category.description && (
                          <p className="text-gray-600 font-medium bg-white/50 rounded-lg px-3 py-2">
                            {category.description}
                          </p>
                        )}
                      </div>
                      <div className="ml-6 flex-shrink-0 flex space-x-3">
                        <button
                          onClick={() => handleEditCategory(category)}
                          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-yellow-500/25"
                        >
                          ✏️ Modifier
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.id, category.nom)}
                          className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-red-500/25"
                        >
                          🗑️ Supprimer
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;