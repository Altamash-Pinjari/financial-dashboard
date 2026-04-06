import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getCategoryBreakdown, formatCurrency } from '../../utils';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const PALETTE = ['#0077ee','#00a86b','#e02d4a','#e07a00','#8855dd','#00b8d4','#d4a000','#d44a00'];

const Tip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{payload[0].name}</p>
      <p style={{ color: payload[0].fill, fontFamily: 'IBM Plex Mono', fontSize: '0.8rem' }}>
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
};

export default function SpendingDonutChart() {
  const { transactions, CATEGORY_MAP } = useApp();

  const data = useMemo(() =>
    getCategoryBreakdown(transactions).slice(0, 8).map(({ category, amount }) => ({
      name: CATEGORY_MAP[category]?.label || category,
      value: amount,
      icon: CATEGORY_MAP[category]?.icon || '💰',
    })),
    [transactions, CATEGORY_MAP]
  );

  const total = data.reduce((s, d) => s + d.value, 0);

  if (!data.length) return (
    <div className="card p-5 flex items-center justify-center" style={{ minHeight: 220 }}>
      <p style={{ color: 'var(--text-muted)' }}>No expense data</p>
    </div>
  );

  return (
    <div className="card p-5 anim-5">
      <div className="mb-4">
        <p className="section-label mb-0.5">Spending by Category</p>
        <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
          All-Time Breakdown
        </p>
      </div>

      <div className="flex gap-5 items-center">
        {/* Donut */}
        <div className="relative flex-shrink-0" style={{ width: 130, height: 130 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={38} outerRadius={58}
                   paddingAngle={2} dataKey="value" strokeWidth={0}>
                {data.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
              </Pie>
              <Tooltip content={<Tip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p style={{ color: 'var(--text-muted)', fontSize: '0.6rem', fontFamily: 'IBM Plex Mono', textTransform: 'uppercase' }}>Total</p>
            <p style={{ color: 'var(--text-primary)', fontSize: '0.78rem', fontFamily: 'IBM Plex Mono', fontWeight: 600 }}>
              {formatCurrency(total, true)}
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2 overflow-hidden">
          {data.slice(0, 6).map((d, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PALETTE[i % PALETTE.length] }} />
              <span className="text-xs flex-1 truncate" style={{ color: 'var(--text-secondary)', fontFamily: 'Figtree' }}>{d.name}</span>
              <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>
                {total > 0 ? Math.round((d.value / total) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
