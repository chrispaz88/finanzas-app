const BottomNavigation = ({ activePage, onPageChange }) => {
  const navItems = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'search', label: 'Buscar', icon: '🔍' },
    { id: 'analysis', label: 'Análisis', icon: '📊' },
    { id: 'budgets', label: 'Presupuestos', icon: '💰' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-md mx-auto px-4">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-2 transition-colors ${
                activePage === item.id
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className={`text-xs font-medium ${
                activePage === item.id ? 'font-semibold' : ''
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavigation;
