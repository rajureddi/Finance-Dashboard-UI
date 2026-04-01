import { useState } from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  CreditCard, 
  Wallet, 
  FileText, 
  BarChart3, 
  Settings, 
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { currentRole, isDarkMode } = useFinanceStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isCollapsed ? 'w-20' : 'w-64'
      )}
    >
      <div
        className={cn(
          'h-full m-4 rounded-3xl backdrop-blur-xl border transition-all duration-300',
          isDarkMode 
            ? 'bg-slate-900/90 border-slate-700/50 shadow-2xl shadow-indigo-500/10' 
            : 'bg-white/90 border-slate-200/50 shadow-2xl shadow-slate-500/10'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6">
          <div className={cn('flex items-center gap-3', isCollapsed && 'justify-center w-full')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <span className={cn('font-bold text-lg', isDarkMode ? 'text-white' : 'text-slate-900')}>
                Finance
              </span>
            )}
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            'absolute -right-3 top-20 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg',
            isDarkMode 
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
          )}
        >
          {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>

        {/* Navigation */}
        <nav className="px-3 py-4 space-y-1">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden',
                  isCollapsed && 'justify-center px-2',
                  isActive
                    ? isDarkMode
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'bg-indigo-50 text-indigo-600'
                    : isDarkMode
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Active Indicator */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-indigo-500 to-pink-500 rounded-r-full" />
                )}
                
                <Icon className={cn('w-5 h-5 transition-transform duration-300 group-hover:scale-110', isCollapsed && 'w-6 h-6')} />
                
                {!isCollapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
                
                {/* Hover Glow Effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            );
          })}
        </nav>

        {/* User Card */}
        <div className="absolute bottom-6 left-4 right-4">
          <div
            className={cn(
              'p-4 rounded-2xl transition-all duration-300',
              isDarkMode 
                ? 'bg-slate-800/50 border border-slate-700/50' 
                : 'bg-slate-50/50 border border-slate-200/50'
            )}
          >
            <div className={cn('flex items-center gap-3', isCollapsed && 'justify-center')}>
              <Avatar className="w-10 h-10 ring-2 ring-indigo-500/20">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
                <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
                  <User className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className={cn('font-semibold text-sm truncate', isDarkMode ? 'text-white' : 'text-slate-900')}>
                    Alex Morgan
                  </p>
                  <p className={cn('text-xs capitalize', isDarkMode ? 'text-slate-400' : 'text-slate-500')}>
                    {currentRole} Account
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
