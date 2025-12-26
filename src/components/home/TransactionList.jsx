import { useFinance } from '../../context/FinanceContext';
import { sortByDateDesc } from '../../utils/dateHelpers';
import TransactionItem from './TransactionItem';

const TransactionList = () => {
  const { transactions, loading } = useFinance();

  // Mostrar spinner mientras carga
  if (loading) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-gray-500 mt-4">Cargando transacciones...</p>
      </div>
    );
  }

  // Obtener las últimas 5 transacciones
  const recentTransactions = sortByDateDesc(transactions).slice(0, 5);

  if (recentTransactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <p className="text-gray-500">No hay transacciones aún</p>
        <p className="text-sm text-gray-400 mt-2">
          Agrega tu primera transacción usando el botón +
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {recentTransactions.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
};

export default TransactionList;
