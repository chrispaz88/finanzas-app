import { useState } from 'react';
import { getCurrentMonth, getMonthName } from '../utils/dateHelpers';
import BudgetList from '../components/budgets/BudgetList';
import AddBudgetModal from '../components/modals/AddBudgetModal';
import EditBudgetModal from '../components/modals/EditBudgetModal';

const Budgets = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const currentMonth = getCurrentMonth();

  const handleEditBudget = (budget) => {
    setEditingBudget(budget);
  };

  const handleCloseEditModal = () => {
    setEditingBudget(null);
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Presupuestos</h1>
        <p className="text-gray-500 capitalize">{getMonthName(currentMonth)}</p>
      </div>

      <BudgetList
        onAddBudget={() => setIsAddModalOpen(true)}
        onEditBudget={handleEditBudget}
      />

      <AddBudgetModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <EditBudgetModal
        isOpen={editingBudget !== null}
        onClose={handleCloseEditModal}
        budget={editingBudget}
      />
    </div>
  );
};

export default Budgets;
