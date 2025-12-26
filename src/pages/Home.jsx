import { useState } from 'react';
import BalanceCard from '../components/home/BalanceCard';
import AccountsOverview from '../components/home/AccountsOverview';
import TransactionList from '../components/home/TransactionList';
import FloatingActionButton from '../components/home/FloatingActionButton';
import AddTransactionModal from '../components/modals/AddTransactionModal';
import TransferModal from '../components/modals/TransferModal';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

  return (
    <div className="p-4 space-y-6">
      {/* Balance Card */}
      <BalanceCard />

      {/* Accounts Overview */}
      <AccountsOverview />

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <span className="text-xl">+</span>
          <span>Nueva Transacción</span>
        </button>
        <button
          onClick={() => setIsTransferModalOpen(true)}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <span className="text-xl">⇄</span>
          <span>Transferir</span>
        </button>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Transacciones Recientes
        </h2>
        <TransactionList />
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton onClick={() => setIsModalOpen(true)} />

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Transfer Modal */}
      <TransferModal
        isOpen={isTransferModalOpen}
        onClose={() => setIsTransferModalOpen(false)}
      />
    </div>
  );
};

export default Home;
