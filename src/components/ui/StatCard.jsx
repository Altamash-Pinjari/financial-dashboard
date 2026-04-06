import { formatCurrency } from '../../utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({ label, value, sub, icon: Icon, trend, accentColor, delay = 0 }) {
  const trendUp   = trend > 0;
  const trendDown = trend < 0;

  return (
    <div
      className="card card-interactive p-5 flex flex-col gap-4"
      style={{ animation: `fadeSlideUp 0.32s ease both ${delay}s` }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: `color-mix(in srgb, ${accentColor} 12%, transparent)` }}
        >
          {Icon && <Icon size={16} style={{ color: accentColor }} />}
        </div>

        {trend !== undefined && (
          <div
            className="flex items-center gap-1 rounded-full px-2 py-0.5"
            style={{
              background: trendDown ? 'var(--negative-dim)' : trendUp ? 'var(--positive-dim)' : 'var(--bg-surface)',
              color:      trendDown ? 'var(--negative)'     : trendUp ? 'var(--positive)'     : 'var(--text-muted)',
            }}
          >
            {trendDown ? <TrendingDown size={11} /> : trendUp ? <TrendingUp size={11} /> : <Minus size={11} />}
            <span className="font-mono text-xs font-semibold">
              {trend === 0 ? '—' : `${Math.abs(trend)}%`}
            </span>
          </div>
        )}
      </div>

      {/* Value */}
      <div>
        <p className="section-label mb-1">{label}</p>
        <p className="stat-num" style={{ fontSize: '1.6rem', color: 'var(--text-primary)' }}>
          {formatCurrency(value)}
        </p>
        {sub && (
          <p className="font-mono mt-1" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            {sub}
          </p>
        )}
      </div>

      {/* Accent bottom line */}
      <div
        className="h-px w-full rounded-full"
        style={{ background: `linear-gradient(to right, ${accentColor}50, transparent)` }}
      />
    </div>
  );
}
