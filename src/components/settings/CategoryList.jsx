import { useFinance } from '../../context/FinanceContext';

const CategoryList = ({ categories, onEdit }) => {
  const { deleteCategory } = useFinance();

  const handleDelete = async (category) => {
    if (!confirm(`¿Estás seguro de que quieres eliminar "${category.name}"?`)) {
      return;
    }

    try {
      await deleteCategory(category.id);
    } catch (error) {
      if (error.message.includes('está en uso')) {
        alert(`No puedes eliminar "${category.name}" porque tiene transacciones o presupuestos asociados.\n\nElimina o reasigna primero esas transacciones/presupuestos.`);
      } else {
        alert('Error al eliminar categoría. Por favor intenta de nuevo.');
      }
    }
  };

  if (categories.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay categorías en esta sección
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {categories.map(category => (
        <div
          key={category.id}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
              style={{ backgroundColor: category.color + '20' }}
            >
              {category.icon}
            </div>
            <div>
              <p className="font-medium text-gray-900">{category.name}</p>
              {category.isDefault && (
                <p className="text-xs text-gray-500">Categoría predeterminada</p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(category)}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Editar
            </button>
            <button
              onClick={() => handleDelete(category)}
              className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;
