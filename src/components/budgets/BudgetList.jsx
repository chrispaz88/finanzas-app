import { useFinance } from '../../context/FinanceContext';
import { getCurrentMonth } from '../../utils/dateHelpers';
import BudgetItem from './BudgetItem';

const BudgetList = ({ onAddBudget, onEditBudget }) => {
  const { budgets, loading } = useFinance();
  const currentMonth = getCurrentMonth();

  // Mostrar spinner mientras carga
  if (loading) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-gray-500 mt-4">Cargando presupuestos...</p>
      </div>
    );
  }

  // Filtrar presupuestos del mes actual
  const currentMonthBudgets = budgets.filter(b => b.month === currentMonth);

  if (currentMonthBudgets.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <p className="text-6xl mb-4">💰</p>
        <p className="text-gray-900 font-medium mb-2">No hay presupuestos</p>
        <p className="text-gray-500 mb-6">
          Crea tu primer presupuesto para controlar tus gastos
        </p>
        <button
          onClick={onAddBudget}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Crear Presupuesto
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {currentMonthBudgets.map((budget) => (
        <BudgetItem key={budget.id} budget={budget} onEdit={onEditBudget} />
      ))}

      <button
        onClick={onAddBudget}
        className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors font-medium"
      >
        + Agregar Presupuesto
      </button>
    </div>
  );
};

export default BudgetList;
