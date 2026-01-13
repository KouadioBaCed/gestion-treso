import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Transaction } from '../lib/database.types';
import Header from '../components/Header';
import StatisticsCards from '../components/StatisticsCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import PeriodFilter from '../components/PeriodFilter';

import type { PeriodType } from '../lib/types';

function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<PeriodType>('tout');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadTransactions();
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

  const handleTransactionAdded = () => {
    loadTransactions();
    setShowForm(false);
  };

  const handleDeleteTransaction = async (id: string) => {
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

  const filterTransactionsByPeriod = (transactions: Transaction[]): Transaction[] => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    switch (period) {
      case 'jour':
        return transactions.filter(t => {
          const transDate = new Date(t.date);
          return transDate >= today;
        });
      case 'semaine':
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return transactions.filter(t => new Date(t.date) >= weekAgo);
      case 'mois':
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        return transactions.filter(t => new Date(t.date) >= monthStart);
      case 'tout':
      default:
        return transactions;
    }
  };

  const filteredTransactions = filterTransactionsByPeriod(transactions);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-200 border-t-indigo-600 mx-auto"></div>
            <div className="absolute inset-0 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin mx-auto" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
          </div>
          <p className="mt-6 text-gray-600 font-medium">Chargement de vos données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
        <div className="mb-8">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 bg-clip-text text-transparent mb-3">
            📊 Tableau de bord
          </h2>
          <p className="text-gray-600 font-medium text-lg">
            Gérez vos finances avec Yaswa Technologie
          </p>
        </div>

        <PeriodFilter period={period} onPeriodChange={setPeriod} />

        <div className="mt-8">
          <StatisticsCards transactions={filteredTransactions} />
        </div>

        <div className="mt-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50 rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm">
            <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
            <div className="relative px-6 py-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">📈 Transactions récentes</h3>
              <p className="text-gray-600 font-medium">Historique de vos mouvements financiers</p>
            </div>
            <TransactionList
              transactions={filteredTransactions}
              onDelete={handleDeleteTransaction}
            />
          </div>
        </div>
      </main>

      <button
        onClick={() => setShowForm(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full w-16 h-16 shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center text-3xl font-light transform hover:scale-110 hover:rotate-12"
      >
        +
      </button>

      {showForm && (
        <TransactionForm
          onClose={() => setShowForm(false)}
          onSuccess={handleTransactionAdded}
        />
      )}
    </div>
  );
}

export default Home;