import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getBalanceTrend, formatCurrency } from '../../utils';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p style={{ color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', fontSize: '0.65rem', marginBottom: 2 }}>{label}</p>
      <p style={{ color: 'var(--accent)', fontFamily: 'IBM Plex Mono', fontSize: '0.85rem', fontWeight: 600 }}>
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
};

export default function BalanceTrendChart() {
  const { transactions } = useApp();
  const data = useMemo(() => getBalanceTrend(transactions, 30), [transactions]);
  const rising = data.length > 1 && data[data.length - 1].balance >= data[0].balance;

  return (
    <div className="card p-5 anim-3">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="section-label mb-0.5">Balance Trend</p>
          <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
            30-Day Rolling
          </p>
        </div>
        <span className={`badge ${rising ? 'badge-income' : 'badge-expense'}`}>
          {rising ? '↑ Growing' : '↓ Declining'}
        </span>
      </div>

      <ResponsiveContainer width="100%" height={190}>
        <AreaChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="grad_balance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="var(--accent)" stopOpacity={0.2} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }}
            axisLine={false} tickLine={false}
            tickFormatter={(v, i) => i % 7 === 0 ? v : ''}
          />
          <YAxis
            tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }}
            axisLine={false} tickLine={false}
            tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`}
            width={50}
          />
          <Tooltip content={<Tip />} cursor={{ stroke: 'var(--accent)', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Area
            type="monotone" dataKey="balance"
            stroke="var(--accent)" strokeWidth={2}
            fill="url(#grad_balance)"
            dot={false}
            activeDot={{ r: 4, fill: 'var(--accent)', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
