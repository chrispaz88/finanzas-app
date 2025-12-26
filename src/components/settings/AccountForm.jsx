import { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';
import CategoryIconPicker from './CategoryIconPicker';
import CategoryColorPicker from './CategoryColorPicker';

const AccountForm = ({ isOpen, onClose, account }) => {
  const { addAccount, updateAccount } = useFinance();
  const [formData, setFormData] = useState({
    name: '',
    balance: '',
    type: 'cash',
    icon: '💵',
    color: '#10b981'
  });
  const [submitting, setSubmitting] = useState(false);

  const accountTypes = [
    { value: 'cash', label: 'Efectivo', icon: '💵' },
    { value: 'checking', label: 'Cuenta Corriente', icon: '🏦' },
    { value: 'savings', label: 'Ahorros', icon: '🐖' },
    { value: 'credit', label: 'Tarjeta de Crédito', icon: '💳' }
  ];

  useEffect(() => {
    if (account) {
      setFormData({
        name: account.name,
        balance: account.balance.toString(),
        type: account.type,
        icon: account.icon,
        color: account.color
      });
    } else {
      setFormData({
        name: '',
        balance: '0',
        type: 'cash',
        icon: '💵',
        color: '#10b981'
      });
    }
  }, [account, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Por favor ingresa un nombre para la cuenta');
      return;
    }

    setSubmitting(true);
    try {
      if (account) {
        // Al editar, no se puede cambiar el balance directamente
        await updateAccount(account.id, {
          name: formData.name,
          type: formData.type,
          icon: formData.icon,
          color: formData.color
        });
      } else {
        await addAccount({
          ...formData,
          balance: parseFloat(formData.balance) || 0
        });
      }
      onClose();
    } catch (error) {
      alert('Error al guardar cuenta. Por favor intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            {account ? 'Editar Cuenta' : 'Nueva Cuenta'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la Cuenta
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: Banco Pichincha, Efectivo..."
              maxLength={30}
            />
          </div>

          {/* Tipo de Cuenta */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Cuenta
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {accountTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Saldo Inicial - solo al crear */}
          {!account && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Saldo Inicial
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  value={formData.balance}
                  onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
                  step="0.01"
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                El saldo se actualizará automáticamente con tus transacciones
              </p>
            </div>
          )}

          {/* Icono */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Icono
            </label>
            <CategoryIconPicker
              value={formData.icon}
              onChange={(icon) => setFormData({ ...formData, icon })}
              type="expense"
            />
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color
            </label>
            <CategoryColorPicker
              value={formData.color}
              onChange={(color) => setFormData({ ...formData, color })}
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              {submitting ? 'Guardando...' : (account ? 'Actualizar' : 'Crear')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountForm;
