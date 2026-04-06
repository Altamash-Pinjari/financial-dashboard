import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';
import { X } from 'lucide-react';
import { format } from 'date-fns';

const EMPTY = {
  description: '',
  amount: '',
  category: 'food',
  type: 'expense',
  date: format(new Date(), 'yyyy-MM-dd'),
  note: '',
};

export default function TransactionModal({ txn, onClose }) {
  const { addTransaction, updateTransaction } = useApp();
  const [form, setForm]     = useState(txn ? { ...txn, amount: String(txn.amount) } : { ...EMPTY });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const isEdit = !!txn;

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.description.trim())                              e.description = 'Required';
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0) e.amount = 'Enter a valid amount';
    if (!form.date)                                            e.date = 'Required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSaving(true);
    const data = { ...form, amount: Number(form.amount) };
    if (isEdit) updateTransaction(txn.id, data);
    else        addTransaction(data);
    setTimeout(() => { setSaving(false); onClose(); }, 180);
  };

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="section-label mb-0.5">{isEdit ? 'Editing' : 'New Entry'}</p>
            <h2 className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              {isEdit ? 'Edit Transaction' : 'Add Transaction'}
            </h2>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: 6 }}>
            <X size={16} />
          </button>
        </div>

        {/* Type toggle */}
        <div className="flex gap-2 mb-4">
          {['expense', 'income'].map(t => (
            <button
              key={t}
              onClick={() => set('type', t)}
              className="btn flex-1 text-sm capitalize"
              style={{
                background:   form.type === t ? (t === 'expense' ? 'var(--negative-dim)' : 'var(--positive-dim)') : 'var(--bg-surface)',
                color:        form.type === t ? (t === 'expense' ? 'var(--negative)'     : 'var(--positive)')     : 'var(--text-secondary)',
                borderColor:  form.type === t ? (t === 'expense' ? 'color-mix(in srgb, var(--negative) 30%, transparent)' : 'color-mix(in srgb, var(--positive) 30%, transparent)') : 'var(--border)',
              }}
            >
              {t === 'expense' ? '↓ Expense' : '↑ Income'}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {/* Description */}
          <div>
            <label className="section-label block mb-1.5">Description</label>
            <input
              className="input"
              placeholder="e.g. Swiggy Order"
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
            {errors.description && (
              <p className="font-mono mt-1" style={{ fontSize: '0.68rem', color: 'var(--negative)' }}>{errors.description}</p>
            )}
          </div>

          {/* Amount + Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="section-label block mb-1.5">Amount (₹)</label>
              <input
                className="input font-mono"
                type="number" min="0" placeholder="0"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
              />
              {errors.amount && (
                <p className="font-mono mt-1" style={{ fontSize: '0.68rem', color: 'var(--negative)' }}>{errors.amount}</p>
              )}
            </div>
            <div>
              <label className="section-label block mb-1.5">Date</label>
              <input
                className="input"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
            </div>
          </div>

          {/* Category grid */}
          <div>
            <label className="section-label block mb-1.5">Category</label>
            <div className="grid grid-cols-3 gap-1.5 max-h-44 overflow-y-auto pr-0.5">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => set('category', cat.id)}
                  className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs text-left transition-all"
                  style={{
                    background:  form.category === cat.id ? `${cat.color}18` : 'var(--bg-surface)',
                    color:       form.category === cat.id ? cat.color : 'var(--text-secondary)',
                    border:      `1px solid ${form.category === cat.id ? `${cat.color}40` : 'transparent'}`,
                    fontFamily:  'Figtree, sans-serif',
                    fontWeight:  form.category === cat.id ? 600 : 400,
                  }}
                >
                  <span style={{ fontSize: '0.95rem' }}>{cat.icon}</span>
                  <span className="truncate">{cat.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="section-label block mb-1.5">Note <span style={{ color: 'var(--text-muted)' }}>(optional)</span></label>
            <textarea
              className="input resize-none"
              rows={2}
              placeholder="Add a note..."
              value={form.note}
              onChange={e => set('note', e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="btn btn-outline flex-1">Cancel</button>
          <button onClick={handleSubmit} disabled={saving} className="btn btn-primary flex-1">
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
