import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { filterTransactions, formatCurrency, formatDate, downloadCSV } from '../../utils';
import { CATEGORIES } from '../../data/transactions';
import TransactionModal from './TransactionModal';
import { Search, Plus, Download, ChevronUp, ChevronDown, ArrowUpDown, Trash2, Edit2 } from 'lucide-react';

const DATE_TABS = [
  { value: '1m', label: '1M' },
  { value: '3m', label: '3M' },
  { value: '6m', label: '6M' },
  { value: '1y', label: '1Y' },
  { value: 'all', label: 'All' },
];

export default function TransactionsPage() {
  const { transactions, filters, setFilters, isAdmin, deleteTransaction, CATEGORY_MAP } = useApp();
  const [showModal,      setShowModal]      = useState(false);
  const [editTxn,        setEditTxn]        = useState(null);
  const [deleteConfirm,  setDeleteConfirm]  = useState(null);

  const filtered = useMemo(() => filterTransactions(transactions, filters), [transactions, filters]);

  const totalIncome   = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const toggleSort = (field) => {
    setFilters(f => ({
      ...f,
      sortBy:  field,
      sortDir: f.sortBy === field && f.sortDir === 'desc' ? 'asc' : 'desc',
    }));
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ArrowUpDown size={12} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />;
    return filters.sortDir === 'desc'
      ? <ChevronDown size={12} style={{ color: 'var(--accent)' }} />
      : <ChevronUp   size={12} style={{ color: 'var(--accent)' }} />;
  };

  const handleDelete = (id) => {
    if (deleteConfirm === id) { deleteTransaction(id); setDeleteConfirm(null); }
    else { setDeleteConfirm(id); setTimeout(() => setDeleteConfirm(null), 2500); }
  };

  const openAdd = () => { setEditTxn(null); setShowModal(true); };
  const openEdit = (t) => { setEditTxn(t); setShowModal(true); };

  return (
    <div className="space-y-4">

      {/* ── Header bar ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 anim-1">
        <div>
          <p className="section-label mb-0.5">Finance / Records</p>
          <div className="flex items-baseline gap-3 flex-wrap">
            <span style={{ color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', fontSize: '0.78rem' }}>
              {filtered.length} records
            </span>
            <span className="font-mono text-sm" style={{ color: 'var(--positive)' }}>
              +{formatCurrency(totalIncome, true)}
            </span>
            <span className="font-mono text-sm" style={{ color: 'var(--negative)' }}>
              −{formatCurrency(totalExpenses, true)}
            </span>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button onClick={() => downloadCSV(filtered, CATEGORY_MAP)} className="btn btn-outline text-xs">
            <Download size={13} /> Export CSV
          </button>
          {isAdmin && (
            <button onClick={openAdd} className="btn btn-primary text-xs">
              <Plus size={13} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div className="card p-4 anim-2">
        <div className="flex flex-wrap gap-2 items-center">

          {/* Search */}
          <div className="relative flex-1 min-w-44">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
            <input
              className="input pl-8"
              placeholder="Search transactions…"
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            />
          </div>

          {/* Type */}
          <select
            className="input"
            style={{ width: 'auto', minWidth: 110 }}
            value={filters.type}
            onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category */}
          <select
            className="input"
            style={{ width: 'auto', minWidth: 130 }}
            value={filters.category}
            onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
            ))}
          </select>

          {/* Date range tabs */}
          <div className="tab-strip">
            {DATE_TABS.map(r => (
              <button
                key={r.value}
                onClick={() => setFilters(f => ({ ...f, dateRange: r.value }))}
                className={`tab-item ${filters.dateRange === r.value ? 'active' : ''}`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Clear */}
          {(filters.search || filters.type !== 'all' || filters.category !== 'all') && (
            <button
              className="btn btn-outline text-xs"
              onClick={() => setFilters(f => ({ ...f, search: '', type: 'all', category: 'all' }))}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* ── Table ── */}
      <div className="card overflow-hidden anim-3">

        {/* Table header */}
        <div
          className="hidden sm:grid px-5 py-3 border-b"
          style={{
            gridTemplateColumns: isAdmin ? '100px 1fr 130px 80px 120px 70px' : '100px 1fr 130px 80px 120px',
            borderColor: 'var(--border)',
            background: 'var(--bg-surface)',
          }}
        >
          {[
            { label: 'Date',        field: 'date' },
            { label: 'Description', field: 'description' },
            { label: 'Category',    field: null },
            { label: 'Type',        field: null },
            { label: 'Amount',      field: 'amount', right: true },
          ].map(({ label, field, right }) => (
            <button
              key={label}
              onClick={() => field && toggleSort(field)}
              className="flex items-center gap-1 section-label"
              style={{ cursor: field ? 'pointer' : 'default', justifyContent: right ? 'flex-end' : 'flex-start' }}
            >
              {label} {field && <SortIcon field={field} />}
            </button>
          ))}
          {isAdmin && <div />}
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span style={{ fontSize: '2.5rem' }}>🔍</span>
            <p className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>No transactions found</p>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div>
            {filtered.map((t, i) => {
              const cat = CATEGORY_MAP[t.category];
              return (
                <div
                  key={t.id}
                  className="group"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isAdmin ? '100px 1fr 130px 80px 120px 70px' : '100px 1fr 130px 80px 120px',
                    alignItems: 'center',
                    padding: '10px 20px',
                    borderBottom: '1px solid var(--border)',
                    transition: 'background 0.12s ease',
                    animation: `fadeSlideUp 0.28s ease both ${Math.min(i * 0.025, 0.3)}s`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-surface)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Date */}
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {formatDate(t.date, 'dd MMM yy')}
                  </span>

                  {/* Description */}
                  <div className="flex items-center gap-2.5 min-w-0 pr-3">
                    <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{cat?.icon || '💰'}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                        {t.description}
                      </p>
                      {t.note && (
                        <p className="font-mono truncate" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                          {t.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Category — hidden on mobile */}
                  <span className="hidden sm:block text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
                    {cat?.label || t.category}
                  </span>

                  {/* Type badge */}
                  <div className="hidden sm:block">
                    <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                      {t.type === 'income' ? '↑ IN' : '↓ OUT'}
                    </span>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <span
                      className="amount text-sm font-semibold"
                      style={{ color: t.type === 'income' ? 'var(--positive)' : 'var(--negative)' }}
                    >
                      {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
                    </span>
                  </div>

                  {/* Admin actions */}
                  {isAdmin && (
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEdit(t)}
                        className="btn-ghost"
                        style={{ padding: 5, color: 'var(--text-secondary)' }}
                        title="Edit"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="btn-ghost"
                        style={{
                          padding: 5,
                          color: deleteConfirm === t.id ? 'var(--negative)' : 'var(--text-secondary)',
                        }}
                        title={deleteConfirm === t.id ? 'Click again to confirm delete' : 'Delete'}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Footer row */}
        {filtered.length > 0 && (
          <div
            className="flex items-center justify-between px-5 py-3"
            style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}
          >
            <span className="section-label">{filtered.length} records shown</span>
            <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
              Net: <span style={{ color: totalIncome - totalExpenses >= 0 ? 'var(--positive)' : 'var(--negative)' }}>
                {formatCurrency(totalIncome - totalExpenses)}
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <TransactionModal
          txn={editTxn}
          onClose={() => { setShowModal(false); setEditTxn(null); }}
        />
      )}
    </div>
  );
}
