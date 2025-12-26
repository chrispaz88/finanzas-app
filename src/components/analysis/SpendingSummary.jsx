import { useFinance } from '../../context/FinanceContext';
import { filterByMonth, getPreviousMonth } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/formatters';

const SpendingSummary = ({ selectedMonth }) => {
  const { transactions, getCategoryById } = useFinance();

  // Filtrar transacciones del mes seleccionado
  const monthTransactions = filterByMonth(transactions, selectedMonth);
  const expenses = monthTransactions.filter(t => t.type === 'expense');

  // Calcular total gastado
  const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);

  // Calcular categoría con mayor gasto
  const categoryTotals = expenses.reduce((acc, t) => {
    if (!acc[t.category]) {
      acc[t.category] = 0;
    }
    acc[t.category] += t.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(categoryTotals).sort(
    ([, a], [, b]) => b - a
  )[0];

  const topCategoryData = topCategory
    ? {
        category: getCategoryById(topCategory[0]),
        amount: topCategory[1],
      }
    : null;

  // Calcular promedio diario
  const [year, month] = selectedMonth.split('-');
  const daysInMonth = new Date(year, parseInt(month), 0).getDate();
  const currentDay = new Date().getDate();
  const isCurrentMonth = selectedMonth === new Date().toISOString().slice(0, 7);
  const daysToConsider = isCurrentMonth ? currentDay : daysInMonth;
  const dailyAverage = totalSpent / daysToConsider;

  // Comparación con mes anterior
  const previousMonth = getPreviousMonth(selectedMonth);
  const previousMonthExpenses = filterByMonth(transactions, previousMonth).filter(
    t => t.type === 'expense'
  );
  const previousTotal = previousMonthExpenses.reduce((sum, t) => sum + t.amount, 0);
  const difference = totalSpent - previousTotal;
  const percentageChange = previousTotal > 0 ? (difference / previousTotal) * 100 : 0;

  return (
    <div className="bg-white rounded-xl p-6 space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Resumen del Mes</h3>

      {/* Total gastado */}
      <div>
        <p className="text-sm text-gray-500 mb-1">Total Gastado</p>
        <p className="text-3xl font-bold text-expense">
          {formatCurrency(totalSpent)}
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 gap-4">
        {/* Categoría principal */}
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-2">Mayor Gasto</p>
          {topCategoryData ? (
            <>
              <p className="text-sm font-medium text-gray-900 mb-1">
                {topCategoryData.category?.icon} {topCategoryData.category?.name}
              </p>
              <p className="text-lg font-bold text-expense">
                {formatCurrency(topCategoryData.amount)}
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-400">Sin datos</p>
          )}
        </div>

        {/* Promedio diario */}
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-2">Promedio Diario</p>
          <p className="text-lg font-bold text-gray-900">
            {formatCurrency(dailyAverage)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {daysToConsider} días
          </p>
        </div>
      </div>

      {/* Comparación con mes anterior */}
      {previousTotal > 0 && (
        <div className="border-t pt-4">
          <p className="text-sm text-gray-500 mb-2">vs. Mes Anterior</p>
          <div className="flex items-center gap-2">
            <span className={`text-2xl ${difference > 0 ? 'text-red-500' : 'text-green-500'}`}>
              {difference > 0 ? '↑' : '↓'}
            </span>
            <div>
              <p className={`font-semibold ${difference > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {formatCurrency(Math.abs(difference))} ({Math.abs(percentageChange).toFixed(1)}%)
              </p>
              <p className="text-xs text-gray-500">
                {difference > 0 ? 'Más gasto' : 'Menos gasto'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpendingSummary;
