import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils';

export default function RecentTransactions() {
  const { transactions, CATEGORY_MAP, setActivePage } = useApp();
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);

  return (
    <div className="card flex flex-col anim-6" style={{ overflow: 'hidden' }}>
      <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="section-label mb-0.5">Latest Activity</p>
          <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
            Recent Transactions
          </p>
        </div>
        <button
          onClick={() => setActivePage('transactions')}
          className="btn btn-outline text-xs"
          style={{ padding: '5px 10px' }}
        >
          View all →
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <p style={{ color: 'var(--text-muted)' }}>No transactions yet</p>
        </div>
      ) : (
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {recent.map((t, i) => {
            const cat = CATEGORY_MAP[t.category];
            return (
              <div
                key={t.id}
                className="flex items-center gap-3 px-5 py-3 border-b"
                style={{
                  borderColor: 'var(--border)',
                  transition: 'background 0.12s ease',
                  animation: `fadeSlideUp 0.3s ease both ${0.24 + i * 0.03}s`,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-surface)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Icon */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                  style={{ background: 'var(--bg-surface)', fontSize: '1rem' }}
                >
                  {cat?.icon || '💰'}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {t.description}
                  </p>
                  <p className="font-mono truncate" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                    {formatDate(t.date, 'dd MMM')} · {cat?.label || t.category}
                  </p>
                </div>

                {/* Amount */}
                <span
                  className="amount text-sm font-semibold flex-shrink-0"
                  style={{ color: t.type === 'income' ? 'var(--positive)' : 'var(--negative)' }}
                >
                  {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
