import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const AccountsOverview = () => {
  const { accounts, loading } = useFinance();

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="space-y-3">
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (accounts.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 text-center">
        <p className="text-gray-500 text-sm">
          No tienes cuentas configuradas
        </p>
      </div>
    );
  }

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="space-y-4">
      {/* Total Patrimony Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
        <p className="text-sm opacity-90 mb-1">Patrimonio Total</p>
        <p className="text-3xl font-bold">{formatCurrency(totalBalance)}</p>
        <p className="text-xs opacity-75 mt-2">
          {accounts.length} {accounts.length === 1 ? 'cuenta' : 'cuentas'}
        </p>
      </div>

      {/* Accounts List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Mis Cuentas</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {accounts.map(account => (
            <div
              key={account.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                  style={{ backgroundColor: account.color + '20' }}
                >
                  {account.icon}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{account.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{getAccountTypeLabel(account.type)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${account.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(account.balance)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const getAccountTypeLabel = (type) => {
  const labels = {
    cash: 'Efectivo',
    checking: 'Corriente',
    savings: 'Ahorros',
    credit: 'Crédito'
  };
  return labels[type] || type;
};

export default AccountsOverview;
