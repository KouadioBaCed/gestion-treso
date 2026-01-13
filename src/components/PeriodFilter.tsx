import type { PeriodType } from '../lib/types';

interface PeriodFilterProps {
  period: PeriodType;
  onPeriodChange: (period: PeriodType) => void;
}

export default function PeriodFilter({ period, onPeriodChange }: PeriodFilterProps) {
  const periods: { value: PeriodType; label: string; icon: string }[] = [
    { value: 'jour', label: "Aujourd'hui", icon: '📅' },
    { value: 'semaine', label: '7 jours', icon: '📊' },
    { value: 'mois', label: 'Ce mois', icon: '📈' },
    { value: 'tout', label: 'Tout', icon: '📚' },
  ];

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrer par période</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {periods.map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => onPeriodChange(value)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
              period === value
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
            }`}
          >
            <span className="text-lg">{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
