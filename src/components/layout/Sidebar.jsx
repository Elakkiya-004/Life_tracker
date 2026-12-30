import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Compass, 
  CheckCircle2, 
  HeartPulse,
  Wallet, 
  BarChart3, 
  Settings, 
  Sparkles,
  Cloud,
  CloudOff,
  Plus,
  Film,
  ShieldCheck,
  LogOut,
  User,
  Download,
  RefreshCw,
  Utensils,
  Dumbbell,
  Moon,
  Droplets,
  FlaskConical
} from 'lucide-react';
import { usePwa } from '../../context/PwaContext';

export const Sidebar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    habits, 
    todayCompletedHabits, 
    todayHabitProgress,
    roadmapCompletionPercent,
    marvelProgressPercent,
    syncStatus,
    setIsQuickAddOpen
  } = useApp();

  const { currentUser, logout, isSuperAdmin, isMenuVisible, setIsProfileModalOpen } = useAuth();
  const { canInstall, isInstalled, updateAvailable, installApp, updateApp } = usePwa();

  const userAvatarIsImg = currentUser?.avatar && (currentUser.avatar.startsWith('data:image') || currentUser.avatar.startsWith('http'));

  const allNavItems = [
    ...(isSuperAdmin ? [
      { id: 'admin', path: '/admin', label: 'Super Admin Console', icon: ShieldCheck, highlightAdmin: true }
    ] : []),
    { id: 'dashboard', path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'habits', path: '/habits', label: 'Habits & Routines', icon: CheckCircle2, badge: `${todayCompletedHabits}/${(Array.isArray(habits) ? habits.length : 0)}` },
    { id: 'protocol', path: '/health', label: 'Health & Diet Protocol', icon: HeartPulse, highlight: true },
    { id: 'exercise', path: '/exercise', label: 'Exercise & Workout', icon: Dumbbell, badge: '6-Day' },
    { id: 'soups', path: '/soups', label: 'Night Diet Soups', icon: Moon, badge: '20' },
    { id: 'juices', path: '/juices', label: 'Fresh Diet Juices', icon: Droplets, badge: '20' },
    { id: 'product-analyser', path: '/product-analyser', label: 'Product Analyser', icon: FlaskConical, badge: 'AI' },
    { id: 'roadmap', path: '/roadmap', label: 'Career Roadmap', icon: Compass, badge: `${roadmapCompletionPercent}%` },
    { id: 'watchlists', path: '/mcu', label: 'MCU Watchlist', icon: Film, badge: `${marvelProgressPercent}%` },
    { id: 'finance', path: '/finance', label: 'Finance & Budget', icon: Wallet },
    { id: 'analytics', path: '/analytics', label: 'Analytics & Score', icon: BarChart3 },
    { id: 'settings', path: '/settings', label: 'Settings & Cloud', icon: Settings },
  ];

  const navItems = allNavItems.filter(item => item.id === 'admin' || isMenuVisible(['soups', 'juices', 'exercise', 'product-analyser'].includes(item.id) ? 'protocol' : item.id));

  const getInitials = (name = '') => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return (name[0] || 'U').toUpperCase();
  };

  return (
    <aside className="app-sidebar">
      {/* Brand Header */}
      <div className="sidebar-brand">
        <div className="brand-logo" title="LifeTracker Holistic Wheel">
          <img src="/app-logo.png" alt="LifeTracker Wheel" className="brand-logo-img" />
        </div>
        <div className="brand-info">
          <h1 className="brand-name">LifeTracker</h1>
          <span className="brand-tag">PRO • HOLISTIC LIFE OS</span>
        </div>
      </div>

      {/* Quick Add CTA */}
      <div className="sidebar-cta">
        <button 
          className="btn btn-primary w-full"
          onClick={() => setIsQuickAddOpen(true)}
        >
          <Plus size={18} />
          <span>Quick Log</span>
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.path}
              className={`nav-link ${isActive ? 'active' : ''} ${item.highlightAdmin ? 'admin-nav-item' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.id);
              }}
            >
              <div className="nav-link-content">
                <Icon size={20} className="nav-icon" />
                <span className="nav-label">{item.label}</span>
              </div>
              {item.highlightAdmin ? (
                <span className="nav-badge badge-admin">Admin</span>
              ) : item.badge ? (
                <span className={`nav-badge ${item.id === 'exercise' ? 'badge-exercise' : item.id === 'soups' ? 'badge-soups' : item.id === 'juices' ? 'badge-juices' : item.id === 'watchlists' ? 'badge-marvel' : item.id === 'roadmap' ? 'badge-roadmap' : item.id === 'protocol' ? 'badge-protocol' : item.id === 'finance' ? 'badge-finance' : (todayHabitProgress === 100 ? 'badge-success' : '')}`}>
                  {item.badge}
                </span>
              ) : null}
            </a>
          );
        })}
      </nav>



      {/* User Session & Sign Out Footer */}
      <div className="sidebar-footer">
        {currentUser && (
          <div className="sidebar-user-card">
            <div 
              className="user-card-info cursor-pointer"
              onClick={() => setIsProfileModalOpen(true)}
              title="Click to edit profile"
            >
              <div 
                className={`user-sidebar-avatar ${isSuperAdmin ? 'avatar-admin' : 'avatar-user'}`}
                style={{ background: currentUser.avatarBg || undefined }}
              >
                {userAvatarIsImg ? (
                  <img src={currentUser.avatar} alt={currentUser.name} className="sidebar-avatar-img" />
                ) : currentUser.avatar ? (
                  <span className="sidebar-avatar-emoji">{currentUser.avatar}</span>
                ) : (
                  getInitials(currentUser.name)
                )}
              </div>
              <div className="user-sidebar-texts">
                <span className="user-sidebar-name">{currentUser.name}</span>
                <span className="user-sidebar-role">
                  {isSuperAdmin ? '👑 Super Admin' : (currentUser.jobTitle || '👤 Member')}
                </span>
              </div>
            </div>

            <button 
              className="btn-icon btn-ghost btn-sm btn-logout" 
              onClick={logout}
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}

        {/* PWA Update Notification Button */}
        {updateAvailable && (
          <button 
            className="sidebar-pwa-btn sidebar-pwa-update"
            onClick={updateApp}
            title="A new version is ready. Click to reload and update."
          >
            <RefreshCw size={15} className="spin-slow" />
            <span>Update Ready (Click)</span>
          </button>
        )}

        {/* PWA Install Button */}
        {canInstall && !isInstalled && (
          <button 
            className="sidebar-pwa-btn sidebar-pwa-install"
            onClick={installApp}
            title="Install LifeTracker as an app on your computer or mobile"
          >
            <Download size={15} />
            <span>Install Web App</span>
          </button>
        )}

        <div 
          className="cloud-status-card clickable"
          onClick={() => setActiveTab('settings')}
          title="Click to view Cloud Database & Sync Settings"
        >
          <div className="cloud-status-left">
            {syncStatus === 'synced' ? (
              <Cloud size={16} className="text-emerald-400" />
            ) : (
              <CloudOff size={16} className="text-slate-400" />
            )}
            <div className="status-texts">
              <span className="status-heading">
                {syncStatus === 'synced' ? 'Firebase Cloud' : 'Local Offline'}
              </span>
              <span className="status-sub">
                {syncStatus === 'synced' ? 'Multi-device synced' : 'Stored locally'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .app-sidebar {
          display: none;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          width: var(--sidebar-width);
          background: var(--bg-secondary);
          border-right: 1px solid var(--border-color);
          padding: 1.5rem 1rem;
          flex-direction: column;
          z-index: 50;
        }

        @media (min-width: 768px) {
          .app-sidebar {
            display: flex;
          }
        }

        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0 0.5rem 1.25rem 0.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .brand-logo {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15), 0 0 16px var(--accent-primary-glow);
          border: 1.5px solid var(--border-color);
          background: #FFFDF7;
          flex-shrink: 0;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
        }

        .brand-logo:hover {
          transform: scale(1.08) rotate(3deg);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22), 0 0 24px var(--accent-primary-glow);
        }

        .brand-logo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .brand-name {
          font-size: 1.15rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }

        .brand-tag {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--accent-primary);
          display: block;
        }

        .sidebar-cta {
          margin: 1.25rem 0 1rem 0;
        }

        .w-full {
          width: 100%;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          flex: 1;
          overflow-y: auto;
        }

        .nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 0.85rem;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-card);
        }

        .nav-link.active {
          color: #ffffff;
          background: var(--accent-primary);
          box-shadow: var(--shadow-glow);
        }

        .admin-nav-item {
          background: rgba(245, 158, 11, 0.1);
          border: 1px dashed rgba(245, 158, 11, 0.3);
          color: #f59e0b;
        }

        .admin-nav-item.active {
          background: #f59e0b;
          color: #000000;
          border-color: #f59e0b;
        }

        .badge-admin {
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
          font-weight: 800;
        }

        .nav-link-content {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .nav-icon {
          flex-shrink: 0;
        }

        .nav-badge {
          font-size: 0.7rem;
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-full);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-weight: 700;
        }

        .nav-link.active .nav-badge {
          background: rgba(255, 255, 255, 0.2);
          color: #ffffff;
        }

        .badge-marvel {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
          font-weight: 800;
        }

        .badge-roadmap {
          background: rgba(14, 165, 233, 0.2);
          color: #0ea5e9;
          font-weight: 800;
        }

        .badge-protocol {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          font-weight: 800;
        }

        .badge-exercise {
          background: rgba(139, 92, 246, 0.2);
          color: #a78bfa;
          font-weight: 800;
        }

        .badge-soups {
          background: rgba(249, 115, 22, 0.2);
          color: #fb923c;
          font-weight: 800;
        }

        .badge-juices {
          background: rgba(245, 158, 11, 0.2);
          color: #fbbf24;
          font-weight: 800;
        }

        .badge-finance {
          background: rgba(236, 72, 153, 0.2);
          color: #ec4899;
          font-weight: 800;
        }

        .badge-success {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .sidebar-progress-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.85rem;
          margin-top: 1rem;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .progress-title {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .progress-percent {
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
        }

        .progress-bar-bg {
          height: 6px;
          background: var(--border-color);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: 0.4rem;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-primary), var(--accent-success));
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }

        .progress-sub {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .sidebar-footer {
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .sidebar-user-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 0.75rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
        }

        .user-card-info {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          min-width: 0;
          cursor: pointer;
          transition: opacity 0.15s ease;
        }

        .user-card-info:hover {
          opacity: 0.85;
        }

        .user-sidebar-avatar {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.75rem;
          flex-shrink: 0;
          overflow: hidden;
        }

        .sidebar-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sidebar-avatar-emoji {
          font-size: 1.15rem;
          line-height: 1;
        }

        .avatar-admin {
          background: linear-gradient(135deg, #6366f1, #f59e0b);
          color: #ffffff;
        }

        .avatar-user {
          background: linear-gradient(135deg, #0ea5e9, #10b981);
          color: #ffffff;
        }

        .user-sidebar-texts {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
          min-width: 0;
        }

        .user-sidebar-name {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-sidebar-role {
          font-size: 0.68rem;
          color: var(--text-muted);
        }

        .btn-logout {
          color: var(--text-muted);
        }

        .btn-logout:hover {
          color: #ef4444;
        }

        .cloud-status-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.65rem 0.75rem;
          transition: all 0.2s ease;
        }

        .cloud-status-card.clickable {
          cursor: pointer;
        }

        .cloud-status-card.clickable:hover {
          border-color: rgba(16, 185, 129, 0.4);
          background: rgba(16, 185, 129, 0.06);
          transform: translateY(-1px);
        }

        .cloud-status-left {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .status-texts {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }

        .status-heading {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .status-sub {
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        .text-emerald-400 { color: #10b981; }
        .text-slate-400 { color: #94a3b8; }

        .sidebar-pwa-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-md);
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: all 0.2s ease;
          margin-bottom: 0.5rem;
        }

        .sidebar-pwa-install {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25);
        }

        .sidebar-pwa-install:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }

        .sidebar-pwa-update {
          background: linear-gradient(135deg, #059669, #10b981);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
        }

        .sidebar-pwa-update:hover {
          opacity: 0.92;
        }

        .spin-slow {
          animation: spin 3s linear infinite;
        }
      `}</style>
    </aside>
  );
};
