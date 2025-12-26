import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { filterByMonth } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/formatters';

const CategoryChart = ({ selectedMonth }) => {
  const { transactions, getCategoryById } = useFinance();

  // Filtrar transacciones del mes seleccionado y solo gastos
  const monthTransactions = filterByMonth(transactions, selectedMonth).filter(
    t => t.type === 'expense'
  );

  // Agrupar por categoría
  const categoryTotals = monthTransactions.reduce((acc, transaction) => {
    const categoryId = transaction.category;
    if (!acc[categoryId]) {
      acc[categoryId] = 0;
    }
    acc[categoryId] += transaction.amount;
    return acc;
  }, {});

  // Convertir a formato para Recharts
  const chartData = Object.entries(categoryTotals).map(([categoryId, amount]) => {
    const category = getCategoryById(categoryId);
    return {
      name: category?.name || 'Sin categoría',
      value: amount,
      color: category?.color || '#64748b',
      icon: category?.icon || '💵',
    };
  }).sort((a, b) => b.value - a.value); // Ordenar de mayor a menor

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <p className="text-6xl mb-4">📊</p>
        <p className="text-gray-900 font-medium mb-2">No hay gastos este mes</p>
        <p className="text-gray-500">Agrega transacciones para ver el análisis</p>
      </div>
    );
  }

  const totalExpenses = chartData.reduce((sum, item) => sum + item.value, 0);

  // Custom label para el gráfico
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null; // No mostrar label si es menos del 5%

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="font-bold text-sm"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-medium text-gray-900 mb-1">
            {data.icon} {data.name}
          </p>
          <p className="text-lg font-bold" style={{ color: data.color }}>
            {formatCurrency(data.value)}
          </p>
          <p className="text-sm text-gray-500">
            {((data.value / totalExpenses) * 100).toFixed(1)}% del total
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Gastos por Categoría
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Leyenda personalizada */}
      <div className="mt-6 space-y-2">
        {chartData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-700">
                {item.icon} {item.name}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-900">
              {formatCurrency(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryChart;
