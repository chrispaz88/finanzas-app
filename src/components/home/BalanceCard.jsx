import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const BalanceCard = () => {
  const { getTotalBalance, getTotalIncome, getTotalExpenses } = useFinance();

  const balance = getTotalBalance();
  const income = getTotalIncome();
  const expenses = getTotalExpenses();

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
      <p className="text-sm opacity-90 mb-2">Balance Total</p>
      <h2 className="text-4xl font-bold mb-6">{formatCurrency(balance)}</h2>

      <div className="flex justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">↓</span>
            <p className="text-xs opacity-90">Ingresos</p>
          </div>
          <p className="text-lg font-semibold">{formatCurrency(income)}</p>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">↑</span>
            <p className="text-xs opacity-90">Gastos</p>
          </div>
          <p className="text-lg font-semibold">{formatCurrency(expenses)}</p>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
