import { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';
import CategoryIconPicker from './CategoryIconPicker';
import CategoryColorPicker from './CategoryColorPicker';

const CategoryForm = ({ isOpen, onClose, category, type }) => {
  const { addCategory, updateCategory } = useFinance();
  const [formData, setFormData] = useState({
    name: '',
    icon: type === 'expense' ? '🍔' : '💼',
    color: '#ef4444',
    type: type
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        icon: category.icon,
        color: category.color,
        type: category.type
      });
    } else {
      setFormData({
        name: '',
        icon: type === 'expense' ? '🍔' : '💼',
        color: '#ef4444',
        type: type
      });
    }
  }, [category, type]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Por favor ingresa un nombre para la categoría');
      return;
    }

    setSubmitting(true);
    try {
      if (category) {
        await updateCategory(category.id, {
          name: formData.name,
          icon: formData.icon,
          color: formData.color
        });
      } else {
        await addCategory(formData);
      }
      onClose();
    } catch (error) {
      alert('Error al guardar categoría. Por favor intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            {category ? 'Editar Categoría' : 'Nueva Categoría'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: Comida, Transporte..."
              maxLength={30}
            />
          </div>

          {/* Icono */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Icono
            </label>
            <CategoryIconPicker
              value={formData.icon}
              onChange={(icon) => setFormData({ ...formData, icon })}
              type={type}
            />
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color
            </label>
            <CategoryColorPicker
              value={formData.color}
              onChange={(color) => setFormData({ ...formData, color })}
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              {submitting ? 'Guardando...' : (category ? 'Actualizar' : 'Crear')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryForm;
