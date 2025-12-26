const CategoryIconPicker = ({ value, onChange, type }) => {
  const expenseIcons = ['🍔', '🚗', '🛍️', '🎮', '📄', '⚕️', '📚', '💸', '🏠', '✈️'];
  const incomeIcons = ['💼', '💻', '📈', '🎁', '💰', '🏆', '💵', '🤝'];

  const icons = type === 'expense' ? expenseIcons : incomeIcons;

  return (
    <div className="flex flex-wrap gap-2">
      {icons.map(icon => (
        <button
          key={icon}
          type="button"
          onClick={() => onChange(icon)}
          className={`text-3xl p-2 rounded-lg border-2 transition-all ${
            value === icon ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          }`}
        >
          {icon}
        </button>
      ))}
    </div>
  );
};

export default CategoryIconPicker;
