import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, CreditCard, Lightbulb,
  ChevronLeft, ChevronRight, Shield, Eye,
  TrendingUp,
} from 'lucide-react';

const NAV = [
  { id: 'dashboard',    label: 'Overview',      icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions',  icon: CreditCard },
  { id: 'insights',    label: 'Insights',       icon: Lightbulb },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { activePage, setActivePage, role, setRole } = useApp();

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* ── Logo + collapse toggle ── */}
      <div
        className="flex items-center px-3 py-3 border-b"
        style={{ borderColor: 'var(--border)', minHeight: 56, gap: collapsed ? 0 : 8 }}
      >
        {/* Icon mark */}
        <div
          className="flex-shrink-0 flex items-center justify-center rounded-lg font-display font-bold text-sm"
          style={{
            width: 36, height: 36,
            background: 'var(--accent)',
            color: 'var(--bg-base)',
          }}
        >
          <TrendingUp size={16} />
        </div>

        {/* Brand name */}
        <div className="sidebar-label flex flex-col leading-tight overflow-hidden">
          <span className="font-display font-bold text-base" style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            Ledger
          </span>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>
            Finance OS
          </span>
        </div>

        {/* Collapse toggle — only on desktop */}
        <button
          onClick={onToggle}
          className="btn-ghost ml-auto flex-shrink-0"
          style={{ marginLeft: collapsed ? 0 : 'auto', padding: 6 }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed
            ? <ChevronRight size={15} style={{ color: 'var(--text-muted)' }} />
            : <ChevronLeft  size={15} style={{ color: 'var(--text-muted)' }} />
          }
        </button>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {!collapsed && (
          <p className="section-label px-2 mb-2">Navigation</p>
        )}
        {NAV.map(({ id, label, icon: Icon }) => (
          <div key={id} className="relative group/nav">
            <button
              onClick={() => setActivePage(id)}
              className={`nav-item ${activePage === id ? 'active' : ''}`}
              title={collapsed ? label : ''}
            >
              <Icon size={16} className="flex-shrink-0" />
              <span className="sidebar-label">{label}</span>
            </button>

            {/* Tooltip when collapsed */}
            {collapsed && (
              <div
                className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded-md text-xs font-medium pointer-events-none
                           opacity-0 group-hover/nav:opacity-100 transition-opacity z-50 whitespace-nowrap"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
              >
                {label}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* ── Role switcher ── */}
      <div className="px-2 py-3 border-t" style={{ borderColor: 'var(--border)' }}>
        {!collapsed && (
          <p className="section-label px-2 mb-2">Role</p>
        )}

        <div className="relative group/role">
          {collapsed ? (
            <button
              className="nav-item w-full justify-center"
              title={`Role: ${role}`}
            >
              {role === 'admin'
                ? <Shield size={15} style={{ color: 'var(--accent)' }} />
                : <Eye    size={15} style={{ color: 'var(--text-secondary)' }} />
              }
            </button>
          ) : (
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="input text-sm appearance-none cursor-pointer pr-8"
              style={{ paddingTop: 6, paddingBottom: 6 }}
            >
              <option value="viewer">👁  Viewer</option>
              <option value="admin">🛡  Admin</option>
            </select>
          )}

          {/* Collapsed tooltip */}
          {collapsed && (
            <div
              className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded-md text-xs font-medium pointer-events-none
                         opacity-0 group-hover/role:opacity-100 transition-opacity z-50 whitespace-nowrap"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
            >
              Role: {role}
            </div>
          )}
        </div>

        {!collapsed && (
          <p className="text-xs mt-2 px-2" style={{ color: 'var(--text-muted)' }}>
            {role === 'admin'
              ? '🛡 Can add, edit & delete'
              : '👁 Read-only access'}
          </p>
        )}
      </div>
    </aside>
  );
}
