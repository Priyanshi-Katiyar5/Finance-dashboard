import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';
import { appReducer, initialFilters, ACTION } from './reducer';

// APP CONTEXT


const AppContext = createContext(null);

function loadInitialState() {
  try {
    const savedTheme = localStorage.getItem('ft_theme') || 'dark';
    const savedRole = localStorage.getItem('ft_role') || 'viewer';
    const savedTxRaw = localStorage.getItem('ft_transactions');
    const transactions = savedTxRaw ? JSON.parse(savedTxRaw) : INITIAL_TRANSACTIONS;
    return { transactions, role: savedRole, theme: savedTheme, filters: initialFilters };
  } catch {
    return { transactions: INITIAL_TRANSACTIONS, role: 'viewer', theme: 'dark', filters: initialFilters };
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, undefined, loadInitialState);

  // Apply theme to <html> on mount and changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  // Derived actions
  const actions = {
    addTransaction: (tx) => dispatch({ type: ACTION.ADD_TRANSACTION, payload: tx }),
    editTransaction: (tx) => dispatch({ type: ACTION.EDIT_TRANSACTION, payload: tx }),
    deleteTransaction: (id) => dispatch({ type: ACTION.DELETE_TRANSACTION, payload: id }),
    setRole: (r) => dispatch({ type: ACTION.SET_ROLE, payload: r }),
    toggleTheme: () => dispatch({ type: ACTION.SET_THEME, payload: state.theme === 'dark' ? 'light' : 'dark' }),
    setFilter: (f) => dispatch({ type: ACTION.SET_FILTER, payload: f }),
    clearFilters: () => dispatch({ type: ACTION.CLEAR_FILTERS }),
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
