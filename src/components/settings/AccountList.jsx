import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const AccountList = ({ accounts, onEdit }) => {
  const { deleteAccount } = useFinance();

  const accountTypeLabels = {
    cash: 'Efectivo',
    checking: 'Corriente',
    savings: 'Ahorros',
    credit: 'Crédito'
  };

  const handleDelete = async (account) => {
    if (!confirm(`¿Estás seguro de que quieres eliminar la cuenta "${account.name}"?`)) {
      return;
    }

    try {
      await deleteAccount(account.id);
    } catch (error) {
      if (error.message.includes('tiene transacciones asociadas')) {
        alert(`No puedes eliminar "${account.name}" porque tiene transacciones asociadas.\n\nElimina primero las transacciones de esta cuenta.`);
      } else {
        alert('Error al eliminar cuenta. Por favor intenta de nuevo.');
      }
    }
  };

  if (accounts.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay cuentas creadas
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {accounts.map(account => (
        <div
          key={account.id}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-3 flex-1">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              style={{ backgroundColor: account.color + '20' }}
            >
              {account.icon}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{account.name}</p>
              <p className="text-xs text-gray-500">{accountTypeLabels[account.type]}</p>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${account.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(account.balance)}
              </p>
            </div>
          </div>
          <div className="flex gap-2 ml-4">
            <button
              onClick={() => onEdit(account)}
              className="px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              ✏️
            </button>
            <button
              onClick={() => handleDelete(account)}
              className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccountList;
