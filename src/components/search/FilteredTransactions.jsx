import { useFinance } from '../../context/FinanceContext';
import { sortByDateDesc } from '../../utils/dateHelpers';
import TransactionItem from '../home/TransactionItem';

const FilteredTransactions = ({ searchTerm }) => {
  const { transactions, getCategoryById } = useFinance();

  // Filtrar transacciones
  const filteredTransactions = transactions.filter((transaction) => {
    if (!searchTerm) return true;

    const searchLower = searchTerm.toLowerCase();
    const category = getCategoryById(transaction.category);

    // Buscar en descripción
    if (transaction.description.toLowerCase().includes(searchLower)) {
      return true;
    }

    // Buscar en nombre de categoría
    if (category?.name.toLowerCase().includes(searchLower)) {
      return true;
    }

    // Buscar en monto
    if (transaction.amount.toString().includes(searchTerm)) {
      return true;
    }

    return false;
  });

  // Ordenar por fecha
  const sortedTransactions = sortByDateDesc(filteredTransactions);

  if (!searchTerm) {
    return (
      <div className="text-center py-12">
        <p className="text-6xl mb-4">🔍</p>
        <p className="text-gray-500">Busca transacciones por nombre, categoría o monto</p>
      </div>
    );
  }

  if (sortedTransactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-6xl mb-4">😔</p>
        <p className="text-gray-900 font-medium mb-2">No se encontraron resultados</p>
        <p className="text-gray-500">Intenta con otra búsqueda</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-600 mb-4">
        {sortedTransactions.length} {sortedTransactions.length === 1 ? 'resultado' : 'resultados'} encontrado{sortedTransactions.length === 1 ? '' : 's'}
      </p>
      <div className="space-y-3">
        {sortedTransactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </div>
  );
};

export default FilteredTransactions;
