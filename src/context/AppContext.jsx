import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialTransactions, CATEGORY_MAP } from '../data/transactions';

const STORAGE_KEY = 'ledger_transactions';
const ROLE_KEY = 'ledger_role';
const THEME_KEY = 'ledger_theme';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : initialTransactions;
    } catch {
      return initialTransactions;
    }
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem(ROLE_KEY) || 'viewer';
  });

  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem(THEME_KEY);
    return stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    dateRange: '6m',
    sortBy: 'date',
    sortDir: 'desc',
  });

  const [activePage, setActivePage] = useState('dashboard');

  // Persist transactions
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Persist role
  useEffect(() => {
    localStorage.setItem(ROLE_KEY, role);
  }, [role]);

  // Persist & apply dark mode
  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTransaction = useCallback((txn) => {
    setTransactions(prev => [
      { ...txn, id: `txn_${Date.now()}` },
      ...prev,
    ]);
  }, []);

  const updateTransaction = useCallback((id, updates) => {
    setTransactions(prev =>
      prev.map(t => t.id === id ? { ...t, ...updates } : t)
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const resetData = useCallback(() => {
    setTransactions(initialTransactions);
  }, []);

  // Computed summary
  const summary = {
    totalIncome: transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0),
    totalExpenses: transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    get balance() { return this.totalIncome - this.totalExpenses; },
    count: transactions.length,
  };

  const isAdmin = role === 'admin';

  return (
    <AppContext.Provider value={{
      transactions,
      filters,
      setFilters,
      role,
      setRole,
      darkMode,
      setDarkMode,
      activePage,
      setActivePage,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      resetData,
      summary,
      isAdmin,
      CATEGORY_MAP,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
