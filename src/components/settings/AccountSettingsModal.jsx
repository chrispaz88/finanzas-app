import { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import AccountList from './AccountList';
import AccountForm from './AccountForm';
import { formatCurrency } from '../../utils/formatters';

const AccountSettingsModal = ({ isOpen, onClose }) => {
  const { accounts, loading } = useFinance();
  const [editingAccount, setEditingAccount] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (!isOpen) return null;

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const savingsBalance = accounts
    .filter(acc => acc.type === 'savings')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const handleEdit = (account) => {
    setEditingAccount(account);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingAccount(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingAccount(null);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Gestión de Cuentas</h1>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-3xl"
          >
            ×
          </button>
        </div>

        {/* Resumen */}
        {!loading && accounts.length > 0 && (
          <div className="max-w-2xl mx-auto px-4 pb-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs text-blue-600 font-medium">Patrimonio Total</p>
                <p className="text-xl font-bold text-blue-900">{formatCurrency(totalBalance)}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <p className="text-xs text-green-600 font-medium">En Ahorros</p>
                <p className="text-xl font-bold text-green-900">{formatCurrency(savingsBalance)}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Cargando cuentas...</p>
          </div>
        ) : (
          <>
            <AccountList
              accounts={accounts}
              onEdit={handleEdit}
            />

            <button
              onClick={handleAdd}
              className="w-full mt-6 py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors font-medium"
            >
              + Agregar Cuenta
            </button>
          </>
        )}
      </div>

      {/* Form Modal */}
      <AccountForm
        isOpen={showForm}
        onClose={handleCloseForm}
        account={editingAccount}
      />
    </div>
  );
};

export default AccountSettingsModal;
