import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getMonthlyData, formatCurrency } from '../../utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip space-y-1">
      <p style={{ color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', fontSize: '0.65rem' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.fill, fontFamily: 'IBM Plex Mono', fontSize: '0.8rem', fontWeight: 600 }}>
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function MonthlyBarChart() {
  const { transactions } = useApp();
  const data = useMemo(() => getMonthlyData(transactions, 6), [transactions]);

  return (
    <div className="card p-5 anim-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="section-label mb-0.5">Monthly Overview</p>
          <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
            Income vs Expenses
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm inline-block" style={{ background: 'var(--positive)' }} />
            Income
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm inline-block" style={{ background: 'var(--negative)' }} />
            Expenses
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={190}>
        <BarChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false}
                 tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} width={48} />
          <Tooltip content={<Tip />} cursor={{ fill: 'var(--bg-surface)', opacity: 0.6 }} />
          <Bar dataKey="income"   name="Income"   fill="var(--positive)" radius={[4,4,0,0]} maxBarSize={28} />
          <Bar dataKey="expenses" name="Expenses" fill="var(--negative)" radius={[4,4,0,0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
