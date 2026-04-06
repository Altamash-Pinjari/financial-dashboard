import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getCategoryBreakdown, getMonthlyData, formatCurrency } from '../../utils';
import { parseISO } from 'date-fns';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  ResponsiveContainer, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';

const PALETTE = ['#0077ee','#00a86b','#e02d4a','#e07a00','#8855dd','#00b8d4','#d4a000','#d44a00'];

/* ── Reusable chart tooltip ── */
const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip space-y-1">
      {label && <p style={{ color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', fontSize: '0.65rem' }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.fill || p.stroke || 'var(--accent)', fontFamily: 'IBM Plex Mono', fontSize: '0.82rem', fontWeight: 600 }}>
          {p.name ? `${p.name}: ` : ''}{formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

/* ── Small KPI card ── */
function KpiCard({ icon, label, value, sub, accent, delay }) {
  return (
    <div
      className="card card-interactive p-4 flex gap-3 items-start"
      style={{ animation: `fadeSlideUp 0.32s ease both ${delay}s` }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
        style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)` }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="section-label mb-0.5">{label}</p>
        <p className="font-display font-bold" style={{ fontSize: '1.1rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
          {value}
        </p>
        {sub && <p className="font-mono mt-0.5" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{sub}</p>}
      </div>
    </div>
  );
}

export default function InsightsPage() {
  const { transactions, CATEGORY_MAP } = useApp();

  const expenses      = transactions.filter(t => t.type === 'expense');
  const income        = transactions.filter(t => t.type === 'income');
  const catBreakdown  = useMemo(() => getCategoryBreakdown(transactions), [transactions]);
  const monthly       = useMemo(() => getMonthlyData(transactions, 6), [transactions]);

  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
  const totalIncome   = income.reduce((s, t) => s + t.amount, 0);
  const savingsRate   = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  const oldest       = transactions.reduce((min, t) => t.date < min ? t.date : min, transactions[0]?.date || '');
  const daysDiff     = oldest ? Math.max(1, Math.round((new Date() - parseISO(oldest)) / 86400000)) : 1;
  const avgDaily     = totalExpenses / daysDiff;

  const topCat       = catBreakdown[0];
  const topCatMeta   = topCat ? CATEGORY_MAP[topCat.category] : null;

  const bestMonth    = [...monthly].sort((a, b) => b.net - a.net)[0];
  const curM         = monthly[monthly.length - 1] || {};
  const prevM        = monthly[monthly.length - 2] || {};
  const momChange    = prevM.expenses > 0 ? ((curM.expenses - prevM.expenses) / prevM.expenses * 100).toFixed(1) : '0.0';

  const radarData = catBreakdown.slice(0, 7).map(({ category, amount }) => ({
    subject: CATEGORY_MAP[category]?.label?.split(' ')[0] || category,
    value:   amount,
  }));

  const observations = [
    {
      icon: topCatMeta?.icon || '🏆',
      text: topCat
        ? `Your biggest spend is ${topCatMeta?.label} — ${formatCurrency(topCat.amount)} (${totalExpenses > 0 ? ((topCat.amount / totalExpenses) * 100).toFixed(0) : 0}% of total expenses).`
        : 'No expense data yet.',
    },
    {
      icon: savingsRate >= 20 ? '🌟' : '💡',
      text: savingsRate >= 20
        ? `Excellent! You're saving ${savingsRate}% of your income. Keep this momentum going.`
        : `Your savings rate is ${savingsRate}%. Target at least 20% to build a solid financial buffer.`,
    },
    {
      icon: Number(momChange) <= 0 ? '📉' : '📈',
      text: Number(momChange) <= 0
        ? `Expenses fell ${Math.abs(momChange)}% month-on-month. Great spending discipline!`
        : `Expenses rose ${momChange}% vs last month. Consider reviewing your ${topCatMeta?.label || 'discretionary'} spend.`,
    },
    {
      icon: '🎯',
      text: bestMonth
        ? `Best savings month: ${bestMonth.monthFull || bestMonth.month} — you saved ${formatCurrency(bestMonth.net)}. Use that as your benchmark.`
        : 'Add more transactions to see your best savings month.',
    },
  ];

  return (
    <div className="space-y-5">

      {/* ── KPI cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard icon={topCatMeta?.icon || '🏆'} label="Top Category"    value={topCatMeta?.label || '—'}
                 sub={topCat ? formatCurrency(topCat.amount) : ''}     accent="#0077ee" delay={0.04} />
        <KpiCard icon={savingsRate >= 20 ? '💚' : '⚠️'} label="Savings Rate"
                 value={`${savingsRate}%`} sub={savingsRate >= 20 ? 'On track' : 'Below target'}
                 accent={savingsRate >= 20 ? '#00a86b' : '#e02d4a'} delay={0.08} />
        <KpiCard icon="📅" label="Avg Daily Spend"
                 value={formatCurrency(avgDaily, true)} sub={`Over ${daysDiff} days`}
                 accent="#e07a00" delay={0.12} />
        <KpiCard icon="⭐" label="Best Month"
                 value={bestMonth?.month || '—'}
                 sub={bestMonth ? `Saved ${formatCurrency(bestMonth.net, true)}` : 'No data'}
                 accent="#8855dd" delay={0.16} />
      </div>

      {/* ── Monthly comparison chart ── */}
      <div className="card p-5 anim-3">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="section-label mb-0.5">Monthly Comparison</p>
            <p className="font-display font-bold" style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
              Expense Trend · 6 Months
            </p>
          </div>
          <span
            className={`badge ${Number(momChange) <= 0 ? 'badge-income' : 'badge-expense'}`}
          >
            {Number(momChange) > 0 ? '+' : ''}{momChange}% vs last month
          </span>
        </div>

        <ResponsiveContainer width="100%" height={190}>
          <BarChart data={monthly} margin={{ top: 4, right: 2, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }}
                   axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} width={46} />
            <Tooltip content={<Tip />} cursor={{ fill: 'var(--bg-surface)', opacity: 0.5 }} />
            <Bar dataKey="expenses" name="Expenses" radius={[4, 4, 0, 0]} maxBarSize={40}>
              {monthly.map((_, i) => (
                <Cell
                  key={i}
                  fill={i === monthly.length - 1 ? 'var(--accent)' : 'var(--negative)'}
                  opacity={i === monthly.length - 1 ? 1 : 0.55}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Category breakdown + Radar ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Category bars */}
        <div className="card p-5 anim-4">
          <p className="section-label mb-0.5">By Category</p>
          <p className="font-display font-bold mb-4" style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
            Spending Breakdown
          </p>
          <div className="space-y-3">
            {catBreakdown.slice(0, 7).map(({ category, amount }, i) => {
              const meta = CATEGORY_MAP[category];
              const pct  = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span>{meta?.icon}</span> {meta?.label || category}
                    </span>
                    <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {formatCurrency(amount, true)} · {pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, background: PALETTE[i % PALETTE.length] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Radar chart */}
        <div className="card p-5 anim-5">
          <p className="section-label mb-0.5">Pattern Analysis</p>
          <p className="font-display font-bold mb-2" style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
            Spending Radar
          </p>
          {radarData.length >= 3 ? (
            <ResponsiveContainer width="100%" height={230}>
              <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }}
                />
                <Radar
                  dataKey="value"
                  stroke="var(--accent)"
                  fill="var(--accent)"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center" style={{ height: 230 }}>
              <p style={{ color: 'var(--text-muted)' }}>Not enough data yet</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Smart observations ── */}
      <div className="card p-5 anim-6">
        <p className="section-label mb-0.5">AI Analysis</p>
        <p className="font-display font-bold mb-4" style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
          Smart Observations
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {observations.map((obs, i) => (
            <div
              key={i}
              className="flex gap-3 p-4 rounded-xl"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                animation: `fadeSlideUp 0.32s ease both ${0.28 + i * 0.04}s`,
              }}
            >
              <span style={{ fontSize: '1.4rem', flexShrink: 0, lineHeight: 1 }}>{obs.icon}</span>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{obs.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
