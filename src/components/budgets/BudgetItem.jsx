import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import BudgetProgressBar from './BudgetProgressBar';

const BudgetItem = ({ budget, onEdit, onDelete }) => {
  const { getCategoryById, getSpentInCategory, deleteBudget } = useFinance();
  const category = getCategoryById(budget.category);
  const spent = getSpentInCategory(budget.category, budget.month);

  const percentage = (spent / budget.limit) * 100;
  const remaining = budget.limit - spent;

  const handleDelete = async () => {
    if (!confirm(`¿Estás seguro de que quieres eliminar el presupuesto de "${category?.name || 'Sin categoría'}"?`)) {
      return;
    }

    try {
      await deleteBudget(budget.id);
    } catch (error) {
      console.error('Error al eliminar presupuesto:', error);
      alert('Error al eliminar el presupuesto. Por favor intenta de nuevo.');
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{category?.icon || '💵'}</span>
          <div>
            <h3 className="font-semibold text-gray-900">
              {category?.name || 'Sin categoría'}
            </h3>
            <p className="text-sm text-gray-500">
              Límite: {formatCurrency(budget.limit)}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(budget)}
            className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Editar presupuesto"
          >
            ✏️
          </button>
          <button
            onClick={handleDelete}
            className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Eliminar presupuesto"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="mb-3">
        {remaining > 0 ? (
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">Disponible</p>
            <p className="text-sm font-semibold text-green-600">
              {formatCurrency(remaining)}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">Excedido</p>
            <p className="text-sm font-semibold text-red-600">
              {formatCurrency(Math.abs(remaining))}
            </p>
          </div>
        )}
      </div>

      <BudgetProgressBar spent={spent} limit={budget.limit} />

      {percentage >= 90 && (
        <div className="mt-3 p-2 bg-red-50 rounded-lg">
          <p className="text-xs text-red-700">
            {percentage >= 100
              ? '⚠️ Has excedido tu presupuesto'
              : '⚠️ Estás cerca del límite'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default BudgetItem;
