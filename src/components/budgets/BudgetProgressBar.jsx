import { formatPercentage } from '../../utils/formatters';

const BudgetProgressBar = ({ spent, limit }) => {
  const percentage = Math.min((spent / limit) * 100, 100);

  // Determinar color basado en el porcentaje
  let colorClass = 'bg-budget-safe';
  if (percentage >= 90) {
    colorClass = 'bg-budget-danger';
  } else if (percentage >= 70) {
    colorClass = 'bg-budget-warning';
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">
          {formatPercentage(spent, limit)}
        </span>
        <span className={`font-medium ${
          percentage >= 90 ? 'text-red-600' :
          percentage >= 70 ? 'text-yellow-600' :
          'text-green-600'
        }`}>
          {spent.toFixed(2)} / {limit.toFixed(2)}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default BudgetProgressBar;
