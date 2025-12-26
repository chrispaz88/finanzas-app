import { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
  runTransaction,
  increment
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';
import { defaultCategories } from '../utils/sampleData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { user } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [accountsLoading, setAccountsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Listener en tiempo real para transacciones
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setBudgets([]);
      setCategories([]);
      setAccounts([]);
      setLoading(false);
      setCategoriesLoading(false);
      setAccountsLoading(false);
      return;
    }

    setLoading(true);
    const transactionsRef = collection(db, 'users', user.uid, 'transactions');
    const q = query(transactionsRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const transactionsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          // Convertir Firestore Timestamp a milisegundos para compatibilidad
          createdAt: doc.data().createdAt?.toMillis() || Date.now()
        }));
        setTransactions(transactionsData);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching transactions:', err);
        setError(err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  // Listener en tiempo real para presupuestos
  useEffect(() => {
    if (!user) return;

    const budgetsRef = collection(db, 'users', user.uid, 'budgets');

    const unsubscribe = onSnapshot(
      budgetsRef,
      (snapshot) => {
        const budgetsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setBudgets(budgetsData);
      },
      (err) => {
        console.error('Error fetching budgets:', err);
        setError(err);
      }
    );

    return unsubscribe;
  }, [user]);

  // Función para inicializar categorías predeterminadas
  const initializeDefaultCategories = async () => {
    try {
      const categoriesRef = collection(db, 'users', user.uid, 'categories');

      // Crear todas las categorías predeterminadas
      const promises = defaultCategories.map(category =>
        addDoc(categoriesRef, {
          name: category.name,
          type: category.type,
          icon: category.icon,
          color: category.color,
          isDefault: true,
          createdAt: Timestamp.now()
        })
      );

      await Promise.all(promises);
      // Las categorías se cargarán automáticamente vía el listener
    } catch (err) {
      console.error('Error initializing default categories:', err);
      throw err;
    }
  };

  // Listener en tiempo real para categorías
  useEffect(() => {
    if (!user) return;

    setCategoriesLoading(true);
    const categoriesRef = collection(db, 'users', user.uid, 'categories');
    const q = query(categoriesRef, orderBy('name', 'asc'));

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        const categoriesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toMillis() || Date.now()
        }));

        // Si el usuario no tiene categorías, crear las predeterminadas
        if (categoriesData.length === 0) {
          await initializeDefaultCategories();
        } else {
          setCategories(categoriesData);
          setCategoriesLoading(false);
        }
      },
      (err) => {
        console.error('Error fetching categories:', err);
        setError(err);
        setCategoriesLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  // Función para inicializar cuenta predeterminada
  const initializeDefaultAccount = async () => {
    try {
      const accountsRef = collection(db, 'users', user.uid, 'accounts');

      await addDoc(accountsRef, {
        name: 'General',
        balance: 0,
        type: 'cash',
        color: '#10b981',
        icon: '💵',
        createdAt: Timestamp.now()
      });
    } catch (err) {
      console.error('Error initializing default account:', err);
      throw err;
    }
  };

  // Listener en tiempo real para cuentas
  useEffect(() => {
    if (!user) return;

    setAccountsLoading(true);
    const accountsRef = collection(db, 'users', user.uid, 'accounts');
    const q = query(accountsRef, orderBy('name', 'asc'));

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        const accountsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toMillis() || Date.now()
        }));

        // Si el usuario no tiene cuentas, crear la cuenta general
        if (accountsData.length === 0) {
          await initializeDefaultAccount();
        } else {
          setAccounts(accountsData);
          setAccountsLoading(false);
        }
      },
      (err) => {
        console.error('Error fetching accounts:', err);
        setError(err);
        setAccountsLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  // ========== OPERACIONES DE TRANSACCIONES ==========

  const addTransaction = async (transaction) => {
    try {
      // Usar runTransaction para actualizar balance de cuenta atomicamente
      await runTransaction(db, async (firestoreTransaction) => {
        const accountRef = doc(db, 'users', user.uid, 'accounts', transaction.accountId);
        const accountDoc = await firestoreTransaction.get(accountRef);

        if (!accountDoc.exists()) {
          throw new Error('La cuenta no existe');
        }

        // Calcular cambio en balance
        const balanceChange = transaction.type === 'income' ? transaction.amount : -transaction.amount;

        // Actualizar balance de cuenta
        firestoreTransaction.update(accountRef, {
          balance: increment(balanceChange)
        });

        // Crear transacción
        const transactionsRef = collection(db, 'users', user.uid, 'transactions');
        firestoreTransaction.set(doc(transactionsRef), {
          ...transaction,
          createdAt: Timestamp.now()
        });
      });
    } catch (err) {
      console.error('Error adding transaction:', err);
      throw err;
    }
  };

  const updateTransaction = async (id, updates) => {
    try {
      // Si se está actualizando el monto, necesitamos ajustar el balance
      const originalTransaction = transactions.find(t => t.id === id);
      if (!originalTransaction) {
        throw new Error('Transacción no encontrada');
      }

      // Si cambia el monto o el tipo, actualizar balance
      const amountChanged = updates.amount && updates.amount !== originalTransaction.amount;
      const typeChanged = updates.type && updates.type !== originalTransaction.type;

      if (amountChanged || typeChanged) {
        await runTransaction(db, async (firestoreTransaction) => {
          const accountRef = doc(db, 'users', user.uid, 'accounts', originalTransaction.accountId);
          const accountDoc = await firestoreTransaction.get(accountRef);

          if (!accountDoc.exists()) {
            throw new Error('La cuenta no existe');
          }

          // Revertir transacción original
          const originalChange = originalTransaction.type === 'income' ?
            originalTransaction.amount : -originalTransaction.amount;

          // Aplicar nueva transacción
          const newType = updates.type || originalTransaction.type;
          const newAmount = updates.amount || originalTransaction.amount;
          const newChange = newType === 'income' ? newAmount : -newAmount;

          // Calcular diferencia
          const balanceDiff = newChange - originalChange;

          firestoreTransaction.update(accountRef, {
            balance: increment(balanceDiff)
          });

          // Actualizar transacción
          const transactionRef = doc(db, 'users', user.uid, 'transactions', id);
          firestoreTransaction.update(transactionRef, updates);
        });
      } else {
        // Si solo se actualizan otros campos, no afecta el balance
        const transactionRef = doc(db, 'users', user.uid, 'transactions', id);
        await updateDoc(transactionRef, updates);
      }
    } catch (err) {
      console.error('Error updating transaction:', err);
      throw err;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const originalTransaction = transactions.find(t => t.id === id);
      if (!originalTransaction) {
        throw new Error('Transacción no encontrada');
      }

      // Si es una transferencia, revertir ambos balances
      if (originalTransaction.type === 'transfer') {
        await runTransaction(db, async (firestoreTransaction) => {
          const fromAccountRef = doc(db, 'users', user.uid, 'accounts', originalTransaction.fromAccount);
          const toAccountRef = doc(db, 'users', user.uid, 'accounts', originalTransaction.toAccount);

          // Revertir: sumar a la cuenta origen, restar a la cuenta destino
          firestoreTransaction.update(fromAccountRef, {
            balance: increment(originalTransaction.amount)
          });

          firestoreTransaction.update(toAccountRef, {
            balance: increment(-originalTransaction.amount)
          });

          // Eliminar transacción
          const transactionRef = doc(db, 'users', user.uid, 'transactions', id);
          firestoreTransaction.delete(transactionRef);
        });
      } else {
        // Transacción normal (income/expense)
        await runTransaction(db, async (firestoreTransaction) => {
          const accountRef = doc(db, 'users', user.uid, 'accounts', originalTransaction.accountId);
          const accountDoc = await firestoreTransaction.get(accountRef);

          if (!accountDoc.exists()) {
            throw new Error('La cuenta no existe');
          }

          // Revertir cambio en balance
          const balanceChange = originalTransaction.type === 'income' ?
            -originalTransaction.amount : originalTransaction.amount;

          firestoreTransaction.update(accountRef, {
            balance: increment(balanceChange)
          });

          // Eliminar transacción
          const transactionRef = doc(db, 'users', user.uid, 'transactions', id);
          firestoreTransaction.delete(transactionRef);
        });
      }
    } catch (err) {
      console.error('Error deleting transaction:', err);
      throw err;
    }
  };

  // ========== OPERACIONES DE PRESUPUESTOS ==========

  const addBudget = async (budget) => {
    try {
      const budgetsRef = collection(db, 'users', user.uid, 'budgets');
      await addDoc(budgetsRef, budget);
    } catch (err) {
      console.error('Error adding budget:', err);
      throw err;
    }
  };

  const updateBudget = async (id, updates) => {
    try {
      const budgetRef = doc(db, 'users', user.uid, 'budgets', id);
      await updateDoc(budgetRef, updates);
    } catch (err) {
      console.error('Error updating budget:', err);
      throw err;
    }
  };

  const deleteBudget = async (id) => {
    try {
      const budgetRef = doc(db, 'users', user.uid, 'budgets', id);
      await deleteDoc(budgetRef);
    } catch (err) {
      console.error('Error deleting budget:', err);
      throw err;
    }
  };

  // ========== OPERACIONES DE CATEGORÍAS ==========

  const addCategory = async (category) => {
    try {
      const categoriesRef = collection(db, 'users', user.uid, 'categories');
      await addDoc(categoriesRef, {
        ...category,
        isDefault: false,
        createdAt: Timestamp.now()
      });
    } catch (err) {
      console.error('Error adding category:', err);
      throw err;
    }
  };

  const updateCategory = async (id, updates) => {
    try {
      const categoryRef = doc(db, 'users', user.uid, 'categories', id);
      await updateDoc(categoryRef, updates);
    } catch (err) {
      console.error('Error updating category:', err);
      throw err;
    }
  };

  const deleteCategory = async (id) => {
    try {
      // Verificar si la categoría está en uso
      const isInUse = await isCategoryInUse(id);
      if (isInUse) {
        throw new Error('No se puede eliminar una categoría que está en uso');
      }

      const categoryRef = doc(db, 'users', user.uid, 'categories', id);
      await deleteDoc(categoryRef);
    } catch (err) {
      console.error('Error deleting category:', err);
      throw err;
    }
  };

  const isCategoryInUse = async (categoryId) => {
    // Verificar transacciones
    const hasTransactions = transactions.some(t => t.category === categoryId);
    if (hasTransactions) return true;

    // Verificar presupuestos
    const hasBudgets = budgets.some(b => b.category === categoryId);
    if (hasBudgets) return true;

    return false;
  };

  // ========== OPERACIONES DE CUENTAS ==========

  const addAccount = async (account) => {
    try {
      const accountsRef = collection(db, 'users', user.uid, 'accounts');
      await addDoc(accountsRef, {
        ...account,
        createdAt: Timestamp.now()
      });
    } catch (err) {
      console.error('Error adding account:', err);
      throw err;
    }
  };

  const updateAccount = async (id, updates) => {
    try {
      const accountRef = doc(db, 'users', user.uid, 'accounts', id);
      await updateDoc(accountRef, updates);
    } catch (err) {
      console.error('Error updating account:', err);
      throw err;
    }
  };

  const deleteAccount = async (id) => {
    try {
      // Verificar si la cuenta está en uso
      const isInUse = await isAccountInUse(id);
      if (isInUse) {
        throw new Error('No se puede eliminar una cuenta que tiene transacciones asociadas');
      }

      const accountRef = doc(db, 'users', user.uid, 'accounts', id);
      await deleteDoc(accountRef);
    } catch (err) {
      console.error('Error deleting account:', err);
      throw err;
    }
  };

  const isAccountInUse = async (accountId) => {
    // Verificar si hay transacciones asociadas
    const hasTransactions = transactions.some(
      t => t.accountId === accountId || t.fromAccount === accountId || t.toAccount === accountId
    );
    return hasTransactions;
  };

  const getAccountById = (accountId) => {
    return accounts.find(a => a.id === accountId);
  };

  // Crear transferencia entre cuentas
  const createTransfer = async ({ fromAccountId, toAccountId, amount, description, date }) => {
    try {
      // Usar runTransaction para garantizar atomicidad
      await runTransaction(db, async (transaction) => {
        const fromAccountRef = doc(db, 'users', user.uid, 'accounts', fromAccountId);
        const toAccountRef = doc(db, 'users', user.uid, 'accounts', toAccountId);

        const fromAccountDoc = await transaction.get(fromAccountRef);
        const toAccountDoc = await transaction.get(toAccountRef);

        if (!fromAccountDoc.exists() || !toAccountDoc.exists()) {
          throw new Error('Una o ambas cuentas no existen');
        }

        const fromBalance = fromAccountDoc.data().balance;
        if (fromBalance < amount) {
          throw new Error('Saldo insuficiente en la cuenta de origen');
        }

        // Actualizar balances
        transaction.update(fromAccountRef, {
          balance: fromBalance - amount
        });

        transaction.update(toAccountRef, {
          balance: increment(amount)
        });

        // Crear registro de transferencia
        const transferRef = collection(db, 'users', user.uid, 'transactions');
        transaction.set(doc(transferRef), {
          type: 'transfer',
          amount,
          description: description || `Transferencia de ${fromAccountDoc.data().name} a ${toAccountDoc.data().name}`,
          date,
          fromAccount: fromAccountId,
          toAccount: toAccountId,
          createdAt: Timestamp.now()
        });
      });
    } catch (err) {
      console.error('Error creating transfer:', err);
      throw err;
    }
  };

  // ========== FUNCIONES DE CÁLCULO (sin cambios) ==========

  const getTotalBalance = () => {
    return transactions.reduce((total, transaction) => {
      if (transaction.type === 'income') {
        return total + transaction.amount;
      } else {
        return total - transaction.amount;
      }
    }, 0);
  };

  const getTotalIncome = (monthFilter = null) => {
    return transactions
      .filter(t => t.type === 'income' && (!monthFilter || t.date.startsWith(monthFilter)))
      .reduce((total, t) => total + t.amount, 0);
  };

  const getTotalExpenses = (monthFilter = null) => {
    return transactions
      .filter(t => t.type === 'expense' && (!monthFilter || t.date.startsWith(monthFilter)))
      .reduce((total, t) => total + t.amount, 0);
  };

  const getCategoryById = (categoryId) => {
    return categories.find(c => c.id === categoryId);
  };

  const getSpentInCategory = (categoryId, month) => {
    return transactions
      .filter(
        t =>
          t.type === 'expense' &&
          t.category === categoryId &&
          t.date.startsWith(month)
      )
      .reduce((total, t) => total + t.amount, 0);
  };

  const value = {
    // Estado
    transactions,
    budgets,
    categories,
    accounts,
    loading: loading || categoriesLoading || accountsLoading, // Combinar loading states
    error,

    // Acciones de transacciones
    addTransaction,
    updateTransaction,
    deleteTransaction,

    // Acciones de presupuestos
    addBudget,
    updateBudget,
    deleteBudget,

    // Acciones de categorías
    addCategory,
    updateCategory,
    deleteCategory,
    isCategoryInUse,

    // Acciones de cuentas
    addAccount,
    updateAccount,
    deleteAccount,
    isAccountInUse,
    getAccountById,
    createTransfer,

    // Funciones de cálculo
    getTotalBalance,
    getTotalIncome,
    getTotalExpenses,
    getCategoryById,
    getSpentInCategory,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};

export default FinanceContext;
