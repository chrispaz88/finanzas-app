import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import BottomNavigation from './BottomNavigation';
import Home from '../../pages/Home';
import Search from '../../pages/Search';
import Analysis from '../../pages/Analysis';
import Budgets from '../../pages/Budgets';
import CategorySettingsModal from '../settings/CategorySettingsModal';
import AccountSettingsModal from '../settings/AccountSettingsModal';

const Layout = () => {
  const { user, signOut } = useAuth();
  const [activePage, setActivePage] = useState('home');
  const [showCategorySettings, setShowCategorySettings] = useState(false);
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  const handleSignOut = async () => {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      try {
        await signOut();
      } catch (error) {
        console.error('Error al cerrar sesión:', error);
        alert('Error al cerrar sesión. Por favor intenta de nuevo.');
      }
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'search':
        return <Search />;
      case 'analysis':
        return <Analysis />;
      case 'budgets':
        return <Budgets />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* User header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Usuario'}
                className="w-10 h-10 rounded-full"
                referrerPolicy="no-referrer"
              />
            )}
            <div>
              <p className="font-medium text-gray-900">{user?.displayName || 'Usuario'}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAccountSettings(true)}
              className="text-gray-600 hover:text-gray-900 transition-colors text-xl"
              title="Gestionar cuentas"
            >
              💳
            </button>
            <button
              onClick={() => setShowCategorySettings(true)}
              className="text-gray-600 hover:text-gray-900 transition-colors text-xl"
              title="Configurar categorías"
            >
              ⚙️
            </button>
            <button
              onClick={handleSignOut}
              className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
            >
              Salir
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        {renderPage()}
      </div>
      <BottomNavigation activePage={activePage} onPageChange={setActivePage} />
      <CategorySettingsModal
        isOpen={showCategorySettings}
        onClose={() => setShowCategorySettings(false)}
      />
      <AccountSettingsModal
        isOpen={showAccountSettings}
        onClose={() => setShowAccountSettings(false)}
      />
    </div>
  );
};

export default Layout;
