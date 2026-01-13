import { Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import type { Transaction } from '../lib/database.types';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onDelete }: TransactionListProps) {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  if (transactions.length === 0) {
    return (
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 rounded-xl shadow-lg p-8 text-center backdrop-blur-sm">
        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <p className="text-gray-600 text-lg font-medium">Aucune transaction pour cette période.</p>
          <p className="text-sm text-gray-500 mt-2">Cliquez sur le bouton + pour ajouter une transaction</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 rounded-xl shadow-lg backdrop-blur-sm">
      <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
      <div className="relative z-10">
        <div className="p-6 border-b border-white/30">
          <h2 className="text-xl font-bold text-gray-800">Historique des transactions</h2>
        </div>
        <div className="divide-y divide-white/30">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="p-6 hover:bg-white/10 transition-all duration-200 transform hover:scale-[1.02]"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded-xl shadow-md ${
                    transaction.type === 'entree' 
                      ? 'bg-gradient-to-br from-emerald-400 to-green-500 shadow-emerald-200' 
                      : 'bg-gradient-to-br from-red-400 to-pink-500 shadow-red-200'
                  }`}>
                    {transaction.type === 'entree' ? (
                      <ArrowUpCircle className="w-6 h-6 text-white" />
                    ) : (
                      <ArrowDownCircle className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-lg">{transaction.categorie}</p>
                        {transaction.description && (
                          <p className="text-sm text-gray-600 mt-1">{transaction.description}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-2 font-medium">{formatDate(transaction.date)}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold text-xl ${
                          transaction.type === 'entree' ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'entree' ? '+' : '-'}{formatMoney(Number(transaction.montant))}
                        </p>
                        <p className="text-xs text-gray-500 font-medium">FCFA</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) {
                      onDelete(transaction.id);
                    }
                  }}
                  className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50/50 rounded-lg transition-all duration-200 hover:scale-110"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
