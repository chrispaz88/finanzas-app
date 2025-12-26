// Categorías predefinidas
export const defaultCategories = [
  // Categorías de gastos
  { id: 'food', name: 'Comida', type: 'expense', icon: '🍔', color: '#ef4444' },
  { id: 'transport', name: 'Transporte', type: 'expense', icon: '🚗', color: '#f59e0b' },
  { id: 'shopping', name: 'Compras', type: 'expense', icon: '🛍️', color: '#ec4899' },
  { id: 'entertainment', name: 'Entretenimiento', type: 'expense', icon: '🎮', color: '#8b5cf6' },
  { id: 'bills', name: 'Facturas', type: 'expense', icon: '📄', color: '#6366f1' },
  { id: 'health', name: 'Salud', type: 'expense', icon: '⚕️', color: '#14b8a6' },
  { id: 'education', name: 'Educación', type: 'expense', icon: '📚', color: '#06b6d4' },
  { id: 'other-expense', name: 'Otros Gastos', type: 'expense', icon: '💸', color: '#64748b' },

  // Categorías de ingresos
  { id: 'salary', name: 'Salario', type: 'income', icon: '💼', color: '#10b981' },
  { id: 'freelance', name: 'Freelance', type: 'income', icon: '💻', color: '#059669' },
  { id: 'investments', name: 'Inversiones', type: 'income', icon: '📈', color: '#84cc16' },
  { id: 'gifts', name: 'Regalos', type: 'income', icon: '🎁', color: '#22c55e' },
  { id: 'other-income', name: 'Otros Ingresos', type: 'income', icon: '💰', color: '#4ade80' },
];

// Función helper para generar IDs únicos
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Función helper para obtener fechas de los últimos meses
const getDateInPast = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// Transacciones de ejemplo
export const sampleTransactions = [
  // Mes actual
  {
    id: generateId(),
    type: 'income',
    amount: 3500,
    category: 'salary',
    description: 'Salario mensual',
    date: getDateInPast(5),
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 45.50,
    category: 'food',
    description: 'Supermercado',
    date: getDateInPast(2),
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 25,
    category: 'transport',
    description: 'Gasolina',
    date: getDateInPast(1),
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 89.99,
    category: 'shopping',
    description: 'Ropa nueva',
    date: getDateInPast(3),
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'income',
    amount: 500,
    category: 'freelance',
    description: 'Proyecto web',
    date: getDateInPast(7),
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 15.75,
    category: 'food',
    description: 'Almuerzo',
    date: getDateInPast(0),
    createdAt: Date.now(),
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 120,
    category: 'bills',
    description: 'Internet',
    date: getDateInPast(10),
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 50,
    category: 'entertainment',
    description: 'Netflix y Spotify',
    date: getDateInPast(8),
    createdAt: Date.now() - 8 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 35.20,
    category: 'food',
    description: 'Restaurante',
    date: getDateInPast(4),
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 12,
    category: 'transport',
    description: 'Taxi',
    date: getDateInPast(6),
    createdAt: Date.now() - 6 * 24 * 60 * 60 * 1000,
  },

  // Mes pasado
  {
    id: generateId(),
    type: 'income',
    amount: 3500,
    category: 'salary',
    description: 'Salario mensual',
    date: getDateInPast(35),
    createdAt: Date.now() - 35 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 200,
    category: 'shopping',
    description: 'Zapatos',
    date: getDateInPast(32),
    createdAt: Date.now() - 32 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 75,
    category: 'food',
    description: 'Supermercado',
    date: getDateInPast(30),
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 45,
    category: 'transport',
    description: 'Gasolina',
    date: getDateInPast(28),
    createdAt: Date.now() - 28 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 80,
    category: 'health',
    description: 'Farmacia',
    date: getDateInPast(40),
    createdAt: Date.now() - 40 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'income',
    amount: 300,
    category: 'freelance',
    description: 'Diseño logo',
    date: getDateInPast(38),
    createdAt: Date.now() - 38 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 120,
    category: 'bills',
    description: 'Electricidad',
    date: getDateInPast(42),
    createdAt: Date.now() - 42 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 95,
    category: 'entertainment',
    description: 'Cine y cena',
    date: getDateInPast(36),
    createdAt: Date.now() - 36 * 24 * 60 * 60 * 1000,
  },

  // Hace dos meses
  {
    id: generateId(),
    type: 'income',
    amount: 3500,
    category: 'salary',
    description: 'Salario mensual',
    date: getDateInPast(65),
    createdAt: Date.now() - 65 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 150,
    category: 'shopping',
    description: 'Compras varias',
    date: getDateInPast(62),
    createdAt: Date.now() - 62 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 60,
    category: 'food',
    description: 'Supermercado',
    date: getDateInPast(60),
    createdAt: Date.now() - 60 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'income',
    amount: 100,
    category: 'gifts',
    description: 'Regalo cumpleaños',
    date: getDateInPast(68),
    createdAt: Date.now() - 68 * 24 * 60 * 60 * 1000,
  },
  {
    id: generateId(),
    type: 'expense',
    amount: 250,
    category: 'education',
    description: 'Curso online',
    date: getDateInPast(70),
    createdAt: Date.now() - 70 * 24 * 60 * 60 * 1000,
  },
];

// Función helper para obtener el mes actual en formato YYYY-MM
const getCurrentMonth = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

// Presupuestos de ejemplo para el mes actual
export const sampleBudgets = [
  {
    id: generateId(),
    category: 'food',
    limit: 300,
    month: getCurrentMonth(),
    color: '#ef4444',
  },
  {
    id: generateId(),
    category: 'transport',
    limit: 150,
    month: getCurrentMonth(),
    color: '#f59e0b',
  },
  {
    id: generateId(),
    category: 'shopping',
    limit: 200,
    month: getCurrentMonth(),
    color: '#ec4899',
  },
  {
    id: generateId(),
    category: 'entertainment',
    limit: 100,
    month: getCurrentMonth(),
    color: '#8b5cf6',
  },
  {
    id: generateId(),
    category: 'bills',
    limit: 250,
    month: getCurrentMonth(),
    color: '#6366f1',
  },
];
