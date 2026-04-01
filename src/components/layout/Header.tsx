import { useState } from 'react';
import { 
  Search, 
  Bell, 
  Shield, 
  Eye,
  ChevronDown,
  Menu,
  Sun,
  Moon
} from 'lucide-react';
import { useFinanceStore } from '@/store/useFinanceStore';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { 
    currentRole, 
    setRole, 
    isDarkMode,
    toggleDarkMode,
    filters, 
    setFilter 
  } = useFinanceStore();
  
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const notifications = [
    { id: 1, title: 'New transaction added', time: '2 min ago', unread: true },
    { id: 2, title: 'Monthly report ready', time: '1 hour ago', unread: true },
    { id: 3, title: 'Budget alert: Food category', time: '3 hours ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header
      className="fixed top-0 right-0 z-40"
      style={{ left: 180, top: 0 }}
    >
      {/* Menu bar */}
      <div className="win-menubar" style={{ borderBottom: '1px solid #808080' }}>
        {/* Mobile menu */}
        <button
          className="win-btn lg:hidden"
          style={{ minWidth: 'auto', padding: '1px 6px' }}
          onClick={onMenuClick}
        >
          <Menu style={{ width: 12, height: 12 }} />
        </button>

        {/* File / Edit / View menus */}
        {['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Window', 'Help'].map((menu) => (
          <button
            key={menu}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '2px 6px',
              fontSize: 11,
              cursor: 'pointer',
              fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
              color: '#000000',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.background = '#000080';
              (e.target as HTMLElement).style.color = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.background = 'transparent';
              (e.target as HTMLElement).style.color = '#000000';
            }}
          >
            {menu}
          </button>
        ))}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Time display */}
        <div
          className="win-statusbar-pane"
          style={{ fontSize: 11, padding: '1px 8px' }}
        >
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* Toolbar */}
      <div
        style={{
          background: '#D4D0C8',
          borderBottom: '2px solid #808080',
          padding: '2px 4px',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          flexWrap: 'wrap',
        }}
      >
        {/* Address bar label */}
        <span style={{ fontSize: 11, fontWeight: 'bold', marginRight: 2 }}>Address:</span>

        {/* Search / address bar */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2, minWidth: 200 }}>
          {showSearch ? (
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: 2 }}>
              <input
                className="win-input"
                style={{ flex: 1, height: 22 }}
                type="text"
                placeholder="Search transactions..."
                value={filters.search}
                onChange={(e) => setFilter('search', e.target.value)}
                autoFocus
                onBlur={() => !filters.search && setShowSearch(false)}
              />
              <button
                className="win-btn"
                style={{ minWidth: 'auto', padding: '2px 8px', height: 22 }}
                onClick={() => { setShowSearch(false); setFilter('search', ''); }}
              >
                X
              </button>
            </div>
          ) : (
            <div
              className="win-sunken"
              style={{
                flex: 1,
                height: 22,
                padding: '2px 6px',
                fontSize: 11,
                color: '#000080',
                cursor: 'text',
              }}
              onClick={() => setShowSearch(true)}
            >
              finance://dashboard/overview
            </div>
          )}
          <button
            className="win-btn"
            style={{ minWidth: 'auto', padding: '2px 8px', height: 22 }}
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search style={{ width: 11, height: 11 }} />
          </button>
        </div>

        {/* Toolbar divider */}
        <div style={{ width: 2, height: 20, borderLeft: '1px solid #808080', borderRight: '1px solid #FFFFFF', margin: '0 4px' }} />

        {/* Dark mode toggle */}
        <button
          className="win-btn"
          style={{ minWidth: 'auto', padding: '2px 8px', height: 22, display: 'flex', alignItems: 'center', gap: 4 }}
          onClick={toggleDarkMode}
          title="Toggle Theme"
        >
          {isDarkMode ? (
            <Sun style={{ width: 11, height: 11 }} />
          ) : (
            <Moon style={{ width: 11, height: 11 }} />
          )}
          <span>{isDarkMode ? 'Light' : 'Dark'}</span>
        </button>

        {/* Role switcher */}
        <div style={{ position: 'relative' }}>
          <button
            className="win-btn"
            style={{ minWidth: 'auto', padding: '2px 8px', height: 22, display: 'flex', alignItems: 'center', gap: 4 }}
            onClick={() => setShowRoleMenu(!showRoleMenu)}
          >
            {currentRole === 'admin' ? (
              <Shield style={{ width: 11, height: 11, color: '#000080' }} />
            ) : (
              <Eye style={{ width: 11, height: 11, color: '#008000' }} />
            )}
            <span style={{ textTransform: 'capitalize' }}>{currentRole}</span>
            <ChevronDown style={{ width: 10, height: 10 }} />
          </button>

          {showRoleMenu && (
            <div
              className="win-raised"
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                zIndex: 9999,
                minWidth: 120,
                padding: 2,
              }}
            >
              {['viewer', 'admin'].map((role) => (
                <button
                  key={role}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    width: '100%',
                    padding: '3px 8px',
                    background: currentRole === role ? '#0A246A' : 'transparent',
                    color: currentRole === role ? '#FFFFFF' : '#000000',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
                    fontSize: 11,
                    textAlign: 'left',
                    textTransform: 'capitalize',
                  }}
                  onClick={() => { setRole(role as 'admin' | 'viewer'); setShowRoleMenu(false); }}
                  onMouseEnter={(e) => {
                    if (currentRole !== role) {
                      (e.currentTarget as HTMLElement).style.background = '#0A246A';
                      (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentRole !== role) {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                      (e.currentTarget as HTMLElement).style.color = '#000000';
                    }
                  }}
                >
                  {role === 'admin' ? (
                    <Shield style={{ width: 11, height: 11 }} />
                  ) : (
                    <Eye style={{ width: 11, height: 11 }} />
                  )}
                  {role}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            className="win-btn"
            style={{ minWidth: 'auto', padding: '2px 8px', height: 22, display: 'flex', alignItems: 'center', gap: 4 }}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell style={{ width: 11, height: 11 }} />
            {unreadCount > 0 && (
              <span
                style={{
                  background: '#C00000',
                  color: '#FFFFFF',
                  fontSize: 9,
                  padding: '0 3px',
                  fontWeight: 'bold',
                  minWidth: 14,
                  textAlign: 'center',
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className="win-raised"
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                zIndex: 9999,
                width: 280,
              }}
            >
              <div
                style={{
                  background: '#000080',
                  color: '#FFFFFF',
                  padding: '2px 8px',
                  fontSize: 11,
                  fontWeight: 'bold',
                }}
              >
                Notifications ({unreadCount} unread)
              </div>
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  style={{
                    padding: '4px 8px',
                    borderBottom: '1px solid #C0C0C0',
                    background: notification.unread ? '#EEF3FF' : '#FFFFFF',
                    fontSize: 11,
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#0A246A'; (e.currentTarget as HTMLElement).style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = notification.unread ? '#EEF3FF' : '#FFFFFF'; (e.currentTarget as HTMLElement).style.color = '#000000'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {notification.unread && (
                      <span style={{ width: 6, height: 6, background: '#000080', borderRadius: '50%', flexShrink: 0 }} />
                    )}
                    <span style={{ fontWeight: notification.unread ? 'bold' : 'normal' }}>
                      {notification.title}
                    </span>
                  </div>
                  <div style={{ color: '#666666', fontSize: 10, paddingLeft: notification.unread ? 10 : 0 }}>
                    {notification.time}
                  </div>
                </div>
              ))}
              <button
                className="win-btn"
                style={{ width: '100%', textAlign: 'center', margin: 4 }}
                onClick={() => setShowNotifications(false)}
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Welcome text */}
        <div
          className="win-statusbar-pane hidden sm:block"
          style={{ fontSize: 11 }}
        >
          Welcome, Alex
        </div>
      </div>
    </header>
  );
}
