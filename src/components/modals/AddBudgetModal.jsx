import { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { getCurrentMonth } from '../../utils/dateHelpers';

const AddBudgetModal = ({ isOpen, onClose }) => {
  const { addBudget, budgets, categories } = useFinance();
  const currentMonth = getCurrentMonth();

  const [formData, setFormData] = useState({
    category: '',
    limit: '',
  });

  const [submitting, setSubmitting] = useState(false);

  // Obtener categorías de gastos que aún no tienen presupuesto
  const expenseCategories = categories.filter(cat =>
    cat.type === 'expense' || cat.type === 'both'
  );

  const categoriesWithBudget = budgets
    .filter(b => b.month === currentMonth)
    .map(b => b.category);

  const availableCategories = expenseCategories.filter(
    cat => !categoriesWithBudget.includes(cat.id)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.category || !formData.limit) {
      alert('Por favor completa todos los campos');
      return;
    }

    setSubmitting(true);

    try {
      const selectedCategory = categories.find(c => c.id === formData.category);

      await addBudget({
        category: formData.category,
        limit: parseFloat(formData.limit),
        month: currentMonth,
        color: selectedCategory?.color || '#64748b',
      });

      // Reset form
      setFormData({
        category: '',
        limit: '',
      });

      onClose();
    } catch (error) {
      console.error('Error al crear presupuesto:', error);
      alert('Error al crear presupuesto. Por favor intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end md:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl md:rounded-3xl w-full md:max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Nuevo Presupuesto
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
            >
              ×
            </button>
          </div>

          {availableCategories.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">
                Ya has creado presupuestos para todas las categorías de gastos
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Categoría */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Selecciona una categoría</option>
                  {availableCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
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
                    value={formData.limit}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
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
                  {submitting ? 'Creando...' : 'Crear'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddBudgetModal;
