import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { formatDateRelative } from '../../utils/dateHelpers';

const TransactionItem = ({ transaction }) => {
  const { getCategoryById } = useFinance();
  const category = getCategoryById(transaction.category);

  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? 'text-income' : 'text-expense';
  const sign = isIncome ? '+' : '-';

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 flex-1">
        <div className="text-3xl">
          {category?.icon || '💵'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-gray-900 truncate">
            {transaction.description}
          </p>
          <p className="text-sm text-gray-500">
            {category?.name || 'Sin categoría'} • {formatDateRelative(transaction.date)}
          </p>
        </div>
      </div>
      <div className={`font-bold text-lg ${amountColor}`}>
        {sign}{formatCurrency(transaction.amount)}
      </div>
    </div>
  );
};

export default TransactionItem;
