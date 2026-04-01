import { 
  LayoutDashboard, 
  Receipt, 
  CreditCard, 
  Wallet, 
  FileText, 
  BarChart3, 
  Settings, 
  HelpCircle,
  User,
  ChevronRight
} from 'lucide-react';
import { useFinanceStore } from '@/store/useFinanceStore';

interface NavItem {
  icon: React.ElementType;
  label: string;
  id: string;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: Receipt, label: 'Transactions', id: 'transactions' },
  { icon: CreditCard, label: 'Cards', id: 'cards' },
  { icon: Wallet, label: 'Payments', id: 'payments' },
  { icon: FileText, label: 'Invoices', id: 'invoices' },
  { icon: BarChart3, label: 'Insights', id: 'insights' },
  { icon: Settings, label: 'Settings', id: 'settings' },
  { icon: HelpCircle, label: 'Help', id: 'help' },
];

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const { currentRole } = useFinanceStore();

  return (
    <aside
      className="fixed left-0 top-0 h-screen z-50 w-[180px] flex flex-col"
      style={{
        background: '#D4D0C8',
        borderRight: '2px solid #808080',
        borderRightColor: '#808080',
        boxShadow: '2px 0 0 0 #404040',
      }}
    >
      {/* App Title Bar */}
      <div className="win-titlebar" style={{ minHeight: 22 }}>
        <div
          style={{
            width: 16,
            height: 16,
            background: 'linear-gradient(135deg, #7EC8E3 0%, #0070C0 50%, #003380 100%)',
            border: '1px solid #000080',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Wallet style={{ width: 10, height: 10, color: '#FFFFFF' }} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 'bold', letterSpacing: 0 }}>Finance Manager</span>
      </div>

      {/* Navigation panel */}
      <div className="flex-1 overflow-y-auto" style={{ background: '#D4D0C8' }}>
        {/* Nav header */}
        <div
          style={{
            background: '#000080',
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: 'bold',
            padding: '2px 8px',
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          Navigation
        </div>

        {/* Nav items */}
        <nav style={{ padding: '2px 0' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className="win-nav-item w-full"
                style={{
                  background: isActive ? '#0A246A' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#000000',
                  borderLeft: isActive ? '3px solid #FFFFFF' : '3px solid transparent',
                  textAlign: 'left',
                  fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
                  fontSize: 11,
                }}
              >
                <Icon style={{ width: 14, height: 14, flexShrink: 0 }} />
                <span>{item.label}</span>
                {isActive && (
                  <ChevronRight style={{ width: 10, height: 10, marginLeft: 'auto' }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Separator */}
        <div className="win-separator" style={{ margin: '4px 4px' }} />

        {/* Drives / Quick Links section */}
        <div
          style={{
            background: '#000080',
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: 'bold',
            padding: '2px 8px',
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          Quick Access
        </div>
        <div style={{ padding: '4px 8px' }}>
          {['My Documents', 'My Computer', 'Recycle Bin'].map((item) => (
            <div
              key={item}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: '2px 0',
                fontSize: 11,
                color: '#000080',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              <span style={{ fontSize: 12 }}>&#128196;</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* User panel at bottom */}
      <div
        style={{
          borderTop: '2px solid #808080',
          background: '#D4D0C8',
          padding: '4px',
        }}
      >
        <div
          className="win-raised"
          style={{ padding: '4px', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              background: '#000080',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User style={{ width: 14, height: 14, color: '#FFFFFF' }} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 'bold', color: '#000000' }}>Alex Morgan</div>
            <div style={{ fontSize: 10, color: '#444444', textTransform: 'capitalize' }}>
              {currentRole}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
