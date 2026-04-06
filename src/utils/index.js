import { format, parseISO, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export function formatCurrency(amount, compact = false) {
  if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr, fmt = 'dd MMM yyyy') {
  try {
    return format(parseISO(dateStr), fmt);
  } catch {
    return dateStr;
  }
}

export function getDateRangeFilter(range) {
  const now = new Date();
  switch (range) {
    case '1m': return subMonths(now, 1);
    case '3m': return subMonths(now, 3);
    case '6m': return subMonths(now, 6);
    case '1y': return subMonths(now, 12);
    case 'all': return new Date(0);
    default: return subMonths(now, 6);
  }
}

export function filterTransactions(transactions, filters) {
  const cutoff = getDateRangeFilter(filters.dateRange);
  const now = new Date();

  return transactions.filter(t => {
    const date = parseISO(t.date);

    if (date < cutoff || date > now) return false;

    if (filters.type !== 'all' && t.type !== filters.type) return false;

    if (filters.category !== 'all' && t.category !== filters.category) return false;

    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!t.description.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    const dir = filters.sortDir === 'desc' ? -1 : 1;
    if (filters.sortBy === 'date') return dir * (a.date.localeCompare(b.date));
    if (filters.sortBy === 'amount') return dir * (a.amount - b.amount);
    if (filters.sortBy === 'description') return dir * a.description.localeCompare(b.description);
    return 0;
  });
}

export function getMonthlyData(transactions, months = 6) {
  const result = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const start = startOfMonth(monthDate);
    const end = endOfMonth(monthDate);

    const monthTxns = transactions.filter(t => {
      const d = parseISO(t.date);
      return isWithinInterval(d, { start, end });
    });

    const income = monthTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    result.push({
      month: format(monthDate, 'MMM'),
      monthFull: format(monthDate, 'MMMM yyyy'),
      income,
      expenses,
      net: income - expenses,
    });
  }

  return result;
}

export function getCategoryBreakdown(transactions) {
  const map = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map)
    .map(([cat, amount]) => ({ category: cat, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function getBalanceTrend(transactions, days = 30) {
  const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
  const now = new Date();
  const result = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = format(date, 'yyyy-MM-dd');

    const dayTxns = sorted.filter(t => t.date <= dateStr);
    const balance = dayTxns.reduce((s, t) => t.type === 'income' ? s + t.amount : s - t.amount, 0);

    result.push({
      date: format(date, 'dd MMM'),
      balance,
    });
  }

  return result;
}

export function downloadCSV(transactions, CATEGORY_MAP) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [
    t.date,
    `"${t.description}"`,
    CATEGORY_MAP[t.category]?.label || t.category,
    t.type,
    t.amount,
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ledger_transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
