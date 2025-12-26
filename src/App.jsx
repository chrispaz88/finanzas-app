import { useAuth } from './context/AuthContext';
import { FinanceProvider } from './context/FinanceContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login';

function App() {
  const { user, loading } = useAuth();

  // Mostrar spinner mientras se verifica el estado de autenticación
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario autenticado, mostrar página de login
  if (!user) {
    return <Login />;
  }

  // Si hay usuario autenticado, mostrar la aplicación
  return (
    <FinanceProvider>
      <Layout />
    </FinanceProvider>
  );
}

export default App;
