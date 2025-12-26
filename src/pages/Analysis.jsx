import { useState } from 'react';
import { getCurrentMonth } from '../utils/dateHelpers';
import MonthSelector from '../components/analysis/MonthSelector';
import CategoryChart from '../components/analysis/CategoryChart';
import SpendingSummary from '../components/analysis/SpendingSummary';

const Analysis = () => {
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

  return (
    <div className="p-4 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Análisis</h1>
        <MonthSelector
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
        />
      </div>

      <SpendingSummary selectedMonth={selectedMonth} />
      <CategoryChart selectedMonth={selectedMonth} />
    </div>
  );
};

export default Analysis;
