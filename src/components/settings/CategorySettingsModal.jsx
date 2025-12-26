import { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import CategoryList from './CategoryList';
import CategoryForm from './CategoryForm';

const CategorySettingsModal = ({ isOpen, onClose }) => {
  const { categories, loading } = useFinance();
  const [activeTab, setActiveTab] = useState('expense');
  const [editingCategory, setEditingCategory] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (!isOpen) return null;

  const filteredCategories = categories.filter(c => c.type === activeTab);

  const handleEdit = (category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingCategory(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCategory(null);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Gestión de Categorías</h1>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-3xl"
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('expense')}
              className={`flex-1 py-3 text-center font-medium transition-colors ${
                activeTab === 'expense'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              💸 Gastos
            </button>
            <button
              onClick={() => setActiveTab('income')}
              className={`flex-1 py-3 text-center font-medium transition-colors ${
                activeTab === 'income'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              💰 Ingresos
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Cargando categorías...</p>
          </div>
        ) : (
          <>
            <CategoryList
              categories={filteredCategories}
              onEdit={handleEdit}
            />

            <button
              onClick={handleAdd}
              className="w-full mt-6 py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors font-medium"
            >
              + Agregar Categoría
            </button>
          </>
        )}
      </div>

      {/* Form Modal */}
      <CategoryForm
        isOpen={showForm}
        onClose={handleCloseForm}
        category={editingCategory}
        type={activeTab}
      />
    </div>
  );
};

export default CategorySettingsModal;
