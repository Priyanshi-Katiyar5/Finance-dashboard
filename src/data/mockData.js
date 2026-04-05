// =============================================
// MOCK TRANSACTION DATA — 50+ transactions
// Covers 6 months of financial activity
// =============================================

export const CATEGORIES = {
  'Food & Dining': { icon: '🍕', color: '#f85149', bg: 'rgba(248,81,73,0.1)' },
  'Transport':     { icon: '🚗', color: '#d29922', bg: 'rgba(210,153,34,0.1)' },
  'Entertainment': { icon: '🎬', color: '#bc8cff', bg: 'rgba(188,140,255,0.1)' },
  'Shopping':      { icon: '🛍️', color: '#f0883e', bg: 'rgba(240,136,62,0.1)' },
  'Healthcare':    { icon: '💊', color: '#3fb950', bg: 'rgba(63,185,80,0.1)' },
  'Utilities':     { icon: '⚡', color: '#79c0ff', bg: 'rgba(121,192,255,0.1)' },
  'Salary':        { icon: '💼', color: '#3fb950', bg: 'rgba(63,185,80,0.1)' },
  'Freelance':     { icon: '💻', color: '#58a6ff', bg: 'rgba(88,166,255,0.1)' },
  'Investment':    { icon: '📈', color: '#39d353', bg: 'rgba(57,211,83,0.1)' },
  'Education':     { icon: '📚', color: '#d2a8ff', bg: 'rgba(210,168,255,0.1)' },
  'Rent':          { icon: '🏠', color: '#ffa657', bg: 'rgba(255,166,87,0.1)' },
  'Subscriptions': { icon: '📱', color: '#79c0ff', bg: 'rgba(121,192,255,0.1)' },
};

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment'];

let idCounter = 1;
const genId = () => `tx_${idCounter++}`;

const tx = (date, description, category, amount, type = null) => ({
  id: genId(),
  date,
  description,
  category,
  amount,
  type: type || (INCOME_CATEGORIES.includes(category) ? 'income' : 'expense'),
});

export const INITIAL_TRANSACTIONS = [
  // ---- November 2024 ----
  tx('2024-11-01', 'November Salary',         'Salary',        5200, 'income'),
  tx('2024-11-03', 'Grocery Store',           'Food & Dining',  145.50),
  tx('2024-11-05', 'Netflix Subscription',    'Subscriptions',   15.99),
  tx('2024-11-06', 'Uber Ride',               'Transport',       18.40),
  tx('2024-11-08', 'Freelance Project A',     'Freelance',      780,   'income'),
  tx('2024-11-10', 'Electric Bill',           'Utilities',       88.00),
  tx('2024-11-12', 'Restaurant Dinner',       'Food & Dining',   65.00),
  tx('2024-11-14', 'Online Course – React',   'Education',       49.00),
  tx('2024-11-16', 'Amazon Shopping',         'Shopping',       124.99),
  tx('2024-11-18', 'Doctor Visit',            'Healthcare',      75.00),
  tx('2024-11-20', 'Monthly Rent',            'Rent',          1200.00),
  tx('2024-11-22', 'Spotify Premium',         'Subscriptions',   10.99),
  tx('2024-11-25', 'Cinema Tickets',          'Entertainment',   32.00),
  tx('2024-11-27', 'Investment Dividend',     'Investment',     180,   'income'),
  tx('2024-11-29', 'Fuel Top-up',             'Transport',       55.00),

  // ---- December 2024 ----
  tx('2024-12-01', 'December Salary',         'Salary',        5200, 'income'),
  tx('2024-12-02', 'Christmas Shopping',      'Shopping',       380.00),
  tx('2024-12-04', 'Grocery Run',             'Food & Dining',  162.00),
  tx('2024-12-06', 'Freelance Project B',     'Freelance',      950,   'income'),
  tx('2024-12-08', 'Electric Bill',           'Utilities',       92.00),
  tx('2024-12-10', 'Holiday Dinner Party',    'Food & Dining',  115.00),
  tx('2024-12-12', 'Monthly Rent',            'Rent',          1200.00),
  tx('2024-12-14', 'Netflix + Disney+ Bundle','Subscriptions',   25.98),
  tx('2024-12-16', 'New Headphones',          'Shopping',       199.00),
  tx('2024-12-18', 'Gym Membership',          'Healthcare',      40.00),
  tx('2024-12-20', 'Stock Dividend',          'Investment',     220,   'income'),
  tx('2024-12-22', 'Game Purchase',           'Entertainment',   59.99),
  tx('2024-12-28', 'Year-end Bonus',          'Salary',        1000,  'income'),
  tx('2024-12-30', 'New Year Eve Party',      'Entertainment',   95.00),

  // ---- January 2025 ----
  tx('2025-01-01', 'January Salary',          'Salary',        5200, 'income'),
  tx('2025-01-03', 'Monthly Rent',            'Rent',          1200.00),
  tx('2025-01-05', 'Groceries',               'Food & Dining',  138.00),
  tx('2025-01-07', 'Uber to Airport',         'Transport',       42.00),
  tx('2025-01-09', 'Online Course – AWS',     'Education',       69.00),
  tx('2025-01-10', 'Electric Bill',           'Utilities',       95.00),
  tx('2025-01-12', 'Freelance Project C',     'Freelance',      600,   'income'),
  tx('2025-01-14', 'Breakfast Cafe',          'Food & Dining',   24.50),
  tx('2025-01-17', 'Netflix',                 'Subscriptions',   15.99),
  tx('2025-01-19', 'Dentist Checkup',         'Healthcare',      90.00),
  tx('2025-01-22', 'Clothing – Winter Sale',  'Shopping',       145.00),
  tx('2025-01-24', 'Investment Return',       'Investment',     310,   'income'),
  tx('2025-01-26', 'Concert Tickets',         'Entertainment',   80.00),
  tx('2025-01-29', 'Fuel',                    'Transport',       48.00),

  // ---- February 2025 ----
  tx('2025-02-01', 'February Salary',         'Salary',        5200, 'income'),
  tx('2025-02-03', 'Monthly Rent',            'Rent',          1200.00),
  tx('2025-02-04', 'Grocery Store',           'Food & Dining',  154.00),
  tx('2025-02-07', 'Valentine Dinner',        'Food & Dining',   95.00),
  tx('2025-02-10', 'Electric Bill',           'Utilities',       89.00),
  tx('2025-02-12', 'Freelance Project D',     'Freelance',      850,   'income'),
  tx('2025-02-14', 'Flower Delivery',         'Shopping',        48.00),
  tx('2025-02-16', 'Netflix',                 'Subscriptions',   15.99),
  tx('2025-02-18', 'Gym Membership',          'Healthcare',      40.00),
  tx('2025-02-20', 'Book Collection',         'Education',       35.00),
  tx('2025-02-22', 'Streaming Bundle',        'Entertainment',   22.00),
  tx('2025-02-24', 'Stock Purchase',          'Investment',     500,   'income'),
  tx('2025-02-26', 'Uber Rides',              'Transport',       36.00),
  tx('2025-02-28', 'Phone Bill',              'Utilities',       65.00),

  // ---- March 2025 ----
  tx('2025-03-01', 'March Salary',            'Salary',        5200, 'income'),
  tx('2025-03-02', 'Monthly Rent',            'Rent',          1200.00),
  tx('2025-03-04', 'Groceries',               'Food & Dining',  171.00),
  tx('2025-03-06', 'Freelance Project E',     'Freelance',     1200,   'income'),
  tx('2025-03-08', 'Electric + Gas Bill',     'Utilities',      102.00),
  tx('2025-03-10', 'New Laptop Bag',          'Shopping',        89.00),
  tx('2025-03-12', 'Restaurant Lunch',        'Food & Dining',   38.00),
  tx('2025-03-14', 'Netflix',                 'Subscriptions',   15.99),
  tx('2025-03-16', 'Blood Test',              'Healthcare',      55.00),
  tx('2025-03-18', 'Online Course – Python',  'Education',       29.00),
  tx('2025-03-20', 'Investment Dividend',     'Investment',     240,   'income'),
  tx('2025-03-22', 'Theme Park Tickets',      'Entertainment',  110.00),
  tx('2025-03-24', 'Fuel',                    'Transport',       52.00),
  tx('2025-03-27', 'Amazon Prime',            'Subscriptions',   14.99),
  tx('2025-03-30', 'Home Decor',              'Shopping',       195.00),

  // ---- April 2025 (partial, current) ----
  tx('2025-04-01', 'April Salary',            'Salary',        5500, 'income'),
  tx('2025-04-02', 'Monthly Rent',            'Rent',          1200.00),
  tx('2025-04-03', 'Groceries',               'Food & Dining',  148.00),
  tx('2025-04-04', 'Freelance Project F',     'Freelance',      900,   'income'),
];

// Utility: format currency
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

// Utility: format date
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const formatDateShort = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

// Utility: get month label
export const getMonthLabel = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
