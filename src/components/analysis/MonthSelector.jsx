import { getPreviousMonth, getNextMonth, getMonthName } from '../../utils/dateHelpers';

const MonthSelector = ({ selectedMonth, onMonthChange }) => {
  const handlePrevious = () => {
    onMonthChange(getPreviousMonth(selectedMonth));
  };

  const handleNext = () => {
    const nextMonth = getNextMonth(selectedMonth);
    const currentMonth = new Date().toISOString().slice(0, 7);

    // No permitir avanzar más allá del mes actual
    if (nextMonth <= currentMonth) {
      onMonthChange(nextMonth);
    }
  };

  const isCurrentMonth = () => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    return selectedMonth === currentMonth;
  };

  return (
    <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm">
      <button
        onClick={handlePrevious}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Mes anterior"
      >
        <span className="text-2xl">←</span>
      </button>

      <h2 className="text-lg font-semibold text-gray-900 capitalize">
        {getMonthName(selectedMonth)}
      </h2>

      <button
        onClick={handleNext}
        disabled={isCurrentMonth()}
        className={`p-2 rounded-lg transition-colors ${
          isCurrentMonth()
            ? 'text-gray-300 cursor-not-allowed'
            : 'hover:bg-gray-100'
        }`}
        aria-label="Mes siguiente"
      >
        <span className="text-2xl">→</span>
      </button>
    </div>
  );
};

export default MonthSelector;
