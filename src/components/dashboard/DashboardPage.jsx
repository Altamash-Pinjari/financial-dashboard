import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import StatCard from '../ui/StatCard';
import BalanceTrendChart from '../charts/BalanceTrendChart';
import MonthlyBarChart from '../charts/MonthlyBarChart';
import SpendingDonutChart from '../charts/SpendingDonutChart';
import RecentTransactions from './RecentTransactions';
import { getMonthlyData } from '../../utils';
import { Wallet, ArrowDownLeft, ArrowUpRight } from 'lucide-react';

export default function DashboardPage() {
  const { summary, transactions } = useApp();

  const monthly = useMemo(() => getMonthlyData(transactions, 2), [transactions]);
  const cur  = monthly[1] || {};
  const prev = monthly[0] || {};

  const expTrend = prev.expenses > 0 ? Math.round(((cur.expenses - prev.expenses) / prev.expenses) * 100) : 0;
  const incTrend = prev.income  > 0 ? Math.round(((cur.income  - prev.income)  / prev.income)  * 100) : 0;

  return (
    <div className="space-y-5">

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Net Balance"
          value={summary.balance}
          sub={`${summary.count} total transactions`}
          icon={Wallet}
          accentColor="var(--accent)"
          delay={0.04}
        />
        <StatCard
          label="Total Income"
          value={summary.totalIncome}
          sub="All-time earnings"
          icon={ArrowDownLeft}
          accentColor="var(--positive)"
          trend={incTrend}
          delay={0.08}
        />
        <StatCard
          label="Total Expenses"
          value={summary.totalExpenses}
          sub="All-time spending"
          icon={ArrowUpRight}
          accentColor="var(--negative)"
          trend={expTrend * -1}
          delay={0.12}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceTrendChart />
        <MonthlyBarChart />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SpendingDonutChart />
        <RecentTransactions />
      </div>
    </div>
  );
}
