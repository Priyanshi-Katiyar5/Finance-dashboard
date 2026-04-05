// APP REDUCER — All state actions

export const ACTION = {
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  EDIT_TRANSACTION: 'EDIT_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  SET_ROLE: 'SET_ROLE',
  SET_THEME: 'SET_THEME',
  SET_FILTER: 'SET_FILTER',
  CLEAR_FILTERS: 'CLEAR_FILTERS',
};

export const initialFilters = {
  search: '',
  type: 'all',       // 'all' | 'income' | 'expense'
  category: 'all',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',      // 'date' | 'amount'
  sortOrder: 'desc',      // 'asc' | 'desc'
};

export function appReducer(state, action) {
  switch (action.type) {

    case ACTION.ADD_TRANSACTION: {
      const newTxs = [action.payload, ...state.transactions];
      saveTxToStorage(newTxs);
      return { ...state, transactions: newTxs };
    }

    case ACTION.EDIT_TRANSACTION: {
      const updated = state.transactions.map(tx =>
        tx.id === action.payload.id ? action.payload : tx
      );
      saveTxToStorage(updated);
      return { ...state, transactions: updated };
    }

    case ACTION.DELETE_TRANSACTION: {
      const filtered = state.transactions.filter(tx => tx.id !== action.payload);
      saveTxToStorage(filtered);
      return { ...state, transactions: filtered };
    }

    case ACTION.SET_ROLE:
      localStorage.setItem('ft_role', action.payload);
      return { ...state, role: action.payload };

    case ACTION.SET_THEME:
      localStorage.setItem('ft_theme', action.payload);
      document.documentElement.setAttribute('data-theme', action.payload);
      return { ...state, theme: action.payload };

    case ACTION.SET_FILTER:
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case ACTION.CLEAR_FILTERS:
      return { ...state, filters: initialFilters };

    default:
      return state;
  }
}

function saveTxToStorage(transactions) {
  try {
    localStorage.setItem('ft_transactions', JSON.stringify(transactions));
  } catch (e) {
    console.warn('localStorage not available:', e);
  }
}
