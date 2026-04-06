import { subDays, subMonths, format } from 'date-fns';

const categories = [
  { id: 'food', label: 'Food & Dining', color: '#e3b144', icon: '🍽️' },
  { id: 'transport', label: 'Transport', color: '#4a9eff', icon: '🚌' },
  { id: 'shopping', label: 'Shopping', color: '#b87cc4', icon: '🛍️' },
  { id: 'health', label: 'Health', color: '#40b88b', icon: '💊' },
  { id: 'entertainment', label: 'Entertainment', color: '#f57474', icon: '🎬' },
  { id: 'utilities', label: 'Utilities', color: '#7a9ed4', icon: '⚡' },
  { id: 'salary', label: 'Salary', color: '#219e74', icon: '💼' },
  { id: 'freelance', label: 'Freelance', color: '#94d46a', icon: '💻' },
  { id: 'investment', label: 'Investment', color: '#d49628', icon: '📈' },
  { id: 'rent', label: 'Rent', color: '#d47a4a', icon: '🏠' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#a47ad4', icon: '📱' },
  { id: 'travel', label: 'Travel', color: '#4ad4c8', icon: '✈️' },
];

export const CATEGORIES = categories;

const CATEGORY_MAP = {};
categories.forEach(c => { CATEGORY_MAP[c.id] = c; });
export { CATEGORY_MAP };

let idCounter = 1;
const makeId = () => `txn_${String(idCounter++).padStart(4, '0')}`;

const raw = [
  // Current month (March/April 2024)
  { daysAgo: 1, desc: 'Monthly Salary', amount: 85000, cat: 'salary', type: 'income' },
  { daysAgo: 2, desc: 'Swiggy — Dinner', amount: 680, cat: 'food', type: 'expense' },
  { daysAgo: 3, desc: 'Mumbai Metro Pass', amount: 1100, cat: 'transport', type: 'expense' },
  { daysAgo: 4, desc: 'Netflix Subscription', amount: 649, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 5, desc: 'Pharmacy — Vitamins', amount: 850, cat: 'health', type: 'expense' },
  { daysAgo: 6, desc: 'D-Mart Groceries', amount: 3200, cat: 'shopping', type: 'expense' },
  { daysAgo: 7, desc: 'Freelance — UI Design', amount: 22000, cat: 'freelance', type: 'income' },
  { daysAgo: 8, desc: 'Electricity Bill', amount: 2400, cat: 'utilities', type: 'expense' },
  { daysAgo: 9, desc: 'BookMyShow — IMAX', amount: 1400, cat: 'entertainment', type: 'expense' },
  { daysAgo: 10, desc: 'Zomato — Lunch', amount: 420, cat: 'food', type: 'expense' },
  { daysAgo: 11, desc: 'Mutual Fund Dividend', amount: 4500, cat: 'investment', type: 'income' },
  { daysAgo: 12, desc: 'Apartment Rent', amount: 28000, cat: 'rent', type: 'expense' },
  { daysAgo: 13, desc: 'Uber — Office Commute', amount: 340, cat: 'transport', type: 'expense' },
  { daysAgo: 14, desc: 'Amazon — Headphones', amount: 4999, cat: 'shopping', type: 'expense' },
  { daysAgo: 15, desc: 'Spotify Premium', amount: 119, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 16, desc: 'Doctor Consultation', amount: 800, cat: 'health', type: 'expense' },
  { daysAgo: 17, desc: 'Barbeque Nation Dinner', amount: 2600, cat: 'food', type: 'expense' },
  { daysAgo: 18, desc: 'Side Project — Website', amount: 15000, cat: 'freelance', type: 'income' },
  { daysAgo: 20, desc: 'Internet Bill (ACT)', amount: 999, cat: 'utilities', type: 'expense' },
  { daysAgo: 22, desc: 'Myntra — Clothing', amount: 3400, cat: 'shopping', type: 'expense' },
  { daysAgo: 25, desc: 'Flight — Goa Trip', amount: 8500, cat: 'travel', type: 'expense' },
  { daysAgo: 28, desc: 'Hotel Stay — Goa', amount: 6200, cat: 'travel', type: 'expense' },
  // Last month
  { daysAgo: 32, desc: 'Monthly Salary', amount: 85000, cat: 'salary', type: 'income' },
  { daysAgo: 33, desc: 'Swiggy — Lunch', amount: 380, cat: 'food', type: 'expense' },
  { daysAgo: 34, desc: 'Rapido — Commute', amount: 180, cat: 'transport', type: 'expense' },
  { daysAgo: 35, desc: 'Apartment Rent', amount: 28000, cat: 'rent', type: 'expense' },
  { daysAgo: 36, desc: 'Freelance — Logo Design', amount: 8000, cat: 'freelance', type: 'income' },
  { daysAgo: 37, desc: 'Netflix', amount: 649, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 38, desc: 'Decathlon — Running Shoes', amount: 5500, cat: 'shopping', type: 'expense' },
  { daysAgo: 40, desc: 'Water Bill (BMC)', amount: 450, cat: 'utilities', type: 'expense' },
  { daysAgo: 42, desc: 'PVR Cinemas', amount: 960, cat: 'entertainment', type: 'expense' },
  { daysAgo: 43, desc: 'D-Mart Groceries', amount: 2800, cat: 'shopping', type: 'expense' },
  { daysAgo: 45, desc: 'Investment Returns', amount: 6200, cat: 'investment', type: 'income' },
  { daysAgo: 46, desc: 'Dentist Visit', amount: 1500, cat: 'health', type: 'expense' },
  { daysAgo: 47, desc: 'Zomato — Family Dinner', amount: 1800, cat: 'food', type: 'expense' },
  { daysAgo: 49, desc: 'Mumbai Local Pass', amount: 1200, cat: 'transport', type: 'expense' },
  { daysAgo: 51, desc: 'Amazon Prime', amount: 299, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 55, desc: 'Electricity Bill', amount: 2100, cat: 'utilities', type: 'expense' },
  { daysAgo: 58, desc: 'Freelance — App Dev', amount: 30000, cat: 'freelance', type: 'income' },
  // 2 months ago
  { daysAgo: 62, desc: 'Monthly Salary', amount: 85000, cat: 'salary', type: 'income' },
  { daysAgo: 63, desc: 'Apartment Rent', amount: 28000, cat: 'rent', type: 'expense' },
  { daysAgo: 64, desc: 'Big Basket Order', amount: 3100, cat: 'shopping', type: 'expense' },
  { daysAgo: 65, desc: 'Ola — Daily Commute', amount: 560, cat: 'transport', type: 'expense' },
  { daysAgo: 67, desc: 'Netflix + Hotstar', amount: 848, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 68, desc: 'Yoga Class (Monthly)', amount: 2500, cat: 'health', type: 'expense' },
  { daysAgo: 69, desc: 'Restaurant — Birthday', amount: 4200, cat: 'food', type: 'expense' },
  { daysAgo: 70, desc: 'Investment Returns', amount: 3800, cat: 'investment', type: 'income' },
  { daysAgo: 72, desc: 'Lenskart — Glasses', amount: 3800, cat: 'health', type: 'expense' },
  { daysAgo: 74, desc: 'Electricity Bill', amount: 2700, cat: 'utilities', type: 'expense' },
  { daysAgo: 76, desc: 'Freelance — Branding', amount: 18000, cat: 'freelance', type: 'income' },
  { daysAgo: 78, desc: 'IndiGo Tickets', amount: 12000, cat: 'travel', type: 'expense' },
  { daysAgo: 80, desc: 'Zomato — Weekly', amount: 2200, cat: 'food', type: 'expense' },
  { daysAgo: 82, desc: 'H&M — Wardrobe', amount: 6800, cat: 'shopping', type: 'expense' },
  { daysAgo: 85, desc: 'BookMyShow Weekend', amount: 1200, cat: 'entertainment', type: 'expense' },
  // 3 months ago
  { daysAgo: 92, desc: 'Monthly Salary', amount: 85000, cat: 'salary', type: 'income' },
  { daysAgo: 93, desc: 'Apartment Rent', amount: 28000, cat: 'rent', type: 'expense' },
  { daysAgo: 94, desc: 'Freelance — Mobile App', amount: 25000, cat: 'freelance', type: 'income' },
  { daysAgo: 95, desc: 'Swiggy — Weekly Orders', amount: 3600, cat: 'food', type: 'expense' },
  { daysAgo: 97, desc: 'Investment Returns', amount: 5100, cat: 'investment', type: 'income' },
  { daysAgo: 99, desc: 'Electricity Bill', amount: 1900, cat: 'utilities', type: 'expense' },
  { daysAgo: 101, desc: 'Gym Membership', amount: 3000, cat: 'health', type: 'expense' },
  { daysAgo: 103, desc: 'Myntra Sale Haul', amount: 8900, cat: 'shopping', type: 'expense' },
  { daysAgo: 105, desc: 'Netflix', amount: 649, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 107, desc: 'Auto — Commute', amount: 890, cat: 'transport', type: 'expense' },
  { daysAgo: 109, desc: 'Weekend Trip — Lonavala', amount: 9500, cat: 'travel', type: 'expense' },
  { daysAgo: 111, desc: 'Zomato Gold Renew', amount: 1800, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 113, desc: 'Concert Tickets', amount: 3500, cat: 'entertainment', type: 'expense' },
  // 4 months ago
  { daysAgo: 122, desc: 'Monthly Salary', amount: 85000, cat: 'salary', type: 'income' },
  { daysAgo: 123, desc: 'Apartment Rent', amount: 28000, cat: 'rent', type: 'expense' },
  { daysAgo: 125, desc: 'Freelance — Dashboard UI', amount: 20000, cat: 'freelance', type: 'income' },
  { daysAgo: 126, desc: 'Investment SIP', amount: 10000, cat: 'investment', type: 'expense' },
  { daysAgo: 127, desc: 'Pharmacy', amount: 600, cat: 'health', type: 'expense' },
  { daysAgo: 129, desc: 'Zomato Weekly', amount: 2400, cat: 'food', type: 'expense' },
  { daysAgo: 131, desc: 'Electricity Bill', amount: 2300, cat: 'utilities', type: 'expense' },
  { daysAgo: 133, desc: 'Amazon — Gadgets', amount: 7200, cat: 'shopping', type: 'expense' },
  { daysAgo: 135, desc: 'Uber Pool Monthly', amount: 1200, cat: 'transport', type: 'expense' },
  { daysAgo: 137, desc: 'Investment Returns', amount: 7300, cat: 'investment', type: 'income' },
  { daysAgo: 139, desc: 'OTT Bundle', amount: 999, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 141, desc: 'Food Court Weekend', amount: 1600, cat: 'food', type: 'expense' },
  // 5 months ago
  { daysAgo: 152, desc: 'Monthly Salary', amount: 85000, cat: 'salary', type: 'income' },
  { daysAgo: 153, desc: 'Apartment Rent', amount: 28000, cat: 'rent', type: 'expense' },
  { daysAgo: 155, desc: 'Investment Returns', amount: 4200, cat: 'investment', type: 'income' },
  { daysAgo: 156, desc: 'Swiggy Monthly Avg', amount: 4800, cat: 'food', type: 'expense' },
  { daysAgo: 158, desc: 'Electricity Bill', amount: 2200, cat: 'utilities', type: 'expense' },
  { daysAgo: 159, desc: 'Freelance — Content', amount: 12000, cat: 'freelance', type: 'income' },
  { daysAgo: 161, desc: 'Clothing — Mall', amount: 5600, cat: 'shopping', type: 'expense' },
  { daysAgo: 163, desc: 'Health Checkup', amount: 2200, cat: 'health', type: 'expense' },
  { daysAgo: 165, desc: 'Netflix + Prime', amount: 948, cat: 'subscriptions', type: 'expense' },
  { daysAgo: 167, desc: 'Cab Monthly', amount: 2100, cat: 'transport', type: 'expense' },
  { daysAgo: 169, desc: 'Comedy Show Tickets', amount: 2800, cat: 'entertainment', type: 'expense' },
];

export const initialTransactions = raw.map(r => ({
  id: makeId(),
  date: format(subDays(new Date(), r.daysAgo), 'yyyy-MM-dd'),
  description: r.desc,
  amount: r.amount,
  category: r.cat,
  type: r.type,
  note: '',
}));

export { categories };
