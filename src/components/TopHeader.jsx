import { useApp } from '../context/AppContext';
import { Moon, Sun, Bell, Shield, Eye, Menu } from 'lucide-react';

const PAGE_META = {
  dashboard:    { label: 'Overview',      crumb: 'Dashboard / Overview' },
  transactions: { label: 'Transactions',  crumb: 'Dashboard / Transactions' },
  insights:     { label: 'Insights',      crumb: 'Dashboard / Insights' },
};

export default function TopHeader({ onMobileMenu }) {
  const { activePage, darkMode, setDarkMode, role } = useApp();
  const meta = PAGE_META[activePage] || PAGE_META.dashboard;

  return (
    <header className="top-header">

      {/* Mobile hamburger */}
      <button
        className="btn-ghost lg:hidden"
        onClick={onMobileMenu}
        style={{ padding: 6 }}
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumb */}
      <div className="flex flex-col leading-tight">
        <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {meta.crumb}
        </span>
        <span className="font-display font-bold" style={{ fontSize: '1.05rem', color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
          {meta.label}
        </span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right side controls */}
      <div className="flex items-center gap-2">

        {/* Live status dot */}
        <div className="hidden sm:flex items-center gap-1.5 mr-1">
          <div className="live-dot" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>LIVE</span>
        </div>

        {/* Role badge */}
        <span className={`badge hidden sm:inline-flex ${role === 'admin' ? 'badge-accent' : 'badge-neutral'}`}>
          {role === 'admin'
            ? <><Shield size={10} /> ADMIN</>
            : <><Eye    size={10} /> VIEWER</>
          }
        </span>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(d => !d)}
          className="btn-ghost"
          style={{ padding: 7 }}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode
            ? <Sun  size={16} style={{ color: 'var(--warning)' }} />
            : <Moon size={16} style={{ color: 'var(--text-secondary)' }} />
          }
        </button>

        {/* Notifications (decorative) */}
        <button className="btn-ghost relative" style={{ padding: 7 }} title="Notifications">
          <Bell size={16} style={{ color: 'var(--text-secondary)' }} />
          <span
            className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
            style={{ background: 'var(--negative)' }}
          />
        </button>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-xs flex-shrink-0 cursor-pointer"
          style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)' }}
          title="Account"
        >
          {role === 'admin' ? 'A' : 'V'}
        </div>
      </div>
    </header>
  );
}
