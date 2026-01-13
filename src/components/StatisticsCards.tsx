import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import type { Transaction } from '../lib/database.types';

interface StatisticsCardsProps {
  transactions: Transaction[];
}

export default function StatisticsCards({ transactions }: StatisticsCardsProps) {
  const totalEntrees = transactions
    .filter(t => t.type === 'entree')
    .reduce((sum, t) => sum + Number(t.montant), 0);

  const totalSorties = transactions
    .filter(t => t.type === 'sortie')
    .reduce((sum, t) => sum + Number(t.montant), 0);

  const solde = totalEntrees - totalSorties;

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 rounded-xl shadow-lg p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white/90 text-sm font-semibold uppercase tracking-wide">Solde</h3>
            <Wallet className="w-6 h-6 text-white/80" />
          </div>
          <p className={`text-4xl font-bold mb-2 ${solde >= 0 ? 'text-white' : 'text-red-300'}`}>
            {formatMoney(solde)} FCFA
          </p>
          <p className="text-xs text-white/70 font-medium">
            {solde >= 0 ? 'Bénéfice' : 'Perte'}
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 rounded-xl shadow-lg p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white/90 text-sm font-semibold uppercase tracking-wide">Entrées</h3>
            <TrendingUp className="w-6 h-6 text-white/80" />
          </div>
          <p className="text-4xl font-bold text-white mb-2">
            {formatMoney(totalEntrees)} FCFA
          </p>
          <p className="text-xs text-white/70 font-medium">
            {transactions.filter(t => t.type === 'entree').length} transaction(s)
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-br from-red-500 via-orange-600 to-pink-700 rounded-xl shadow-lg p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white/90 text-sm font-semibold uppercase tracking-wide">Sorties</h3>
            <TrendingDown className="w-6 h-6 text-white/80" />
          </div>
          <p className="text-4xl font-bold text-white mb-2">
            {formatMoney(totalSorties)} FCFA
          </p>
          <p className="text-xs text-white/70 font-medium">
            {transactions.filter(t => t.type === 'sortie').length} transaction(s)
          </p>
        </div>
      </div>
    </div>
  );
}
