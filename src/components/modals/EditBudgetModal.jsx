import { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';

const EditBudgetModal = ({ isOpen, onClose, budget }) => {
  const { updateBudget, getCategoryById } = useFinance();
  const [limit, setLimit] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const category = budget ? getCategoryById(budget.category) : null;

  useEffect(() => {
    if (budget) {
      setLimit(budget.limit.toString());
    }
  }, [budget]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!limit || parseFloat(limit) <= 0) {
      alert('Por favor ingresa un límite válido');
      return;
    }

    setSubmitting(true);

    try {
      await updateBudget(budget.id, {
        limit: parseFloat(limit)
      });

      onClose();
    } catch (error) {
      console.error('Error al actualizar presupuesto:', error);
      alert('Error al actualizar presupuesto. Por favor intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen || !budget) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end md:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl md:rounded-3xl w-full md:max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Editar Presupuesto
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Categoría (solo lectura) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría
              </label>
              <div className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg text-gray-600 flex items-center gap-2">
                <span className="text-xl">{category?.icon}</span>
                <span>{category?.name}</span>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                La categoría no se puede cambiar
              </p>
            </div>

            {/* Límite */}
            <div>
              <label htmlFor="limit" className="block text-sm font-medium text-gray-700 mb-2">
                Límite Mensual
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  id="limit"
                  name="limit"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Define cuánto quieres gastar como máximo en esta categoría este mes
              </p>
            </div>

            {/* Botones */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBudgetModal;
