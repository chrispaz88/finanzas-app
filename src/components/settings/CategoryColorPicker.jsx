const CategoryColorPicker = ({ value, onChange }) => {
  const colors = [
    '#ef4444', '#f59e0b', '#ec4899', '#8b5cf6',
    '#6366f1', '#14b8a6', '#06b6d4', '#10b981',
    '#059669', '#84cc16', '#22c55e', '#4ade80',
    '#64748b'
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {colors.map(color => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={`w-10 h-10 rounded-full border-2 transition-all ${
            value === color ? 'border-gray-900 scale-110' : 'border-gray-300'
          }`}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

export default CategoryColorPicker;
