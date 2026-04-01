import { useState, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  Shield, 
  Eye,
  ChevronDown,
  Menu
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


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
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const notifications = [
    { id: 1, title: 'New transaction added', time: '2 min ago', unread: true },
    { id: 2, title: 'Monthly report ready', time: '1 hour ago', unread: true },
    { id: 3, title: 'Budget alert: Food category', time: '3 hours ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        'left-0 lg:left-64',
        isScrolled 
          ? 'py-2' 
          : 'py-4'
      )}
    >
      <div
        className={cn(
          'mx-4 transition-all duration-500',
          isScrolled 
            ? cn(
                'rounded-2xl backdrop-blur-xl border px-6 py-3',
                isDarkMode 
                  ? 'bg-slate-900/80 border-slate-700/50 shadow-lg shadow-indigo-500/5' 
                  : 'bg-white/80 border-slate-200/50 shadow-lg shadow-slate-500/5'
              )
            : 'px-6'
        )}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={onMenuClick}
            >
              <Menu className="w-5 h-5" />
            </Button>

            {/* Breadcrumb / Title */}
            <div className="hidden sm:block">
              <h1 className={cn(
                'font-semibold text-lg transition-colors',
                isDarkMode ? 'text-white' : 'text-slate-900'
              )}>
                Dashboard
              </h1>
              <p className={cn(
                'text-xs',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              )}>
                Welcome back, Alex
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search */}
            <div className={cn(
              'relative transition-all duration-300',
              showSearch ? 'w-64' : 'w-auto'
            )}>
              {showSearch ? (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Search transactions..."
                    value={filters.search}
                    onChange={(e) => setFilter('search', e.target.value)}
                    className={cn(
                      'pl-10 pr-10 h-10 rounded-xl transition-all',
                      isDarkMode 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500' 
                        : 'bg-slate-100 border-transparent text-slate-900 placeholder:text-slate-400'
                    )}
                    autoFocus
                    onBlur={() => !filters.search && setShowSearch(false)}
                  />
                  <button
                    onClick={() => {
                      setShowSearch(false);
                      setFilter('search', '');
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowSearch(true)}
                  className={cn(
                    'rounded-xl transition-colors',
                    isDarkMode 
                      ? 'hover:bg-slate-800 text-slate-400' 
                      : 'hover:bg-slate-100 text-slate-500'
                  )}
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className={cn(
                'rounded-xl transition-colors',
                isDarkMode 
                  ? 'hover:bg-slate-800 text-slate-400' 
                  : 'hover:bg-slate-100 text-slate-500'
              )}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            {/* Role Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className={cn(
                    'rounded-xl gap-2 px-3 transition-colors',
                    isDarkMode 
                      ? 'hover:bg-slate-800 text-slate-300' 
                      : 'hover:bg-slate-100 text-slate-700'
                  )}
                >
                  {currentRole === 'admin' ? (
                    <Shield className="w-4 h-4 text-indigo-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-teal-500" />
                  )}
                  <span className="capitalize hidden sm:inline">{currentRole}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="end" 
                className={cn(
                  'w-40 rounded-xl border',
                  isDarkMode 
                    ? 'bg-slate-900 border-slate-700' 
                    : 'bg-white border-slate-200'
                )}
              >
                <DropdownMenuItem 
                  onClick={() => setRole('viewer')}
                  className={cn(
                    'rounded-lg cursor-pointer gap-2',
                    currentRole === 'viewer' && 'bg-indigo-500/10 text-indigo-500'
                  )}
                >
                  <Eye className="w-4 h-4" />
                  Viewer
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setRole('admin')}
                  className={cn(
                    'rounded-lg cursor-pointer gap-2',
                    currentRole === 'admin' && 'bg-indigo-500/10 text-indigo-500'
                  )}
                >
                  <Shield className="w-4 h-4" />
                  Admin
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'rounded-xl relative transition-colors',
                    isDarkMode 
                      ? 'hover:bg-slate-800 text-slate-400' 
                      : 'hover:bg-slate-100 text-slate-500'
                  )}
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full animate-pulse" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align="end" 
                className={cn(
                  'w-80 rounded-xl border',
                  isDarkMode 
                    ? 'bg-slate-900 border-slate-700' 
                    : 'bg-white border-slate-200'
                )}
              >
                <div className={cn(
                  'px-4 py-3 border-b',
                  isDarkMode ? 'border-slate-700' : 'border-slate-200'
                )}>
                  <p className={cn(
                    'font-semibold',
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  )}>
                    Notifications
                  </p>
                </div>
                <div className="max-h-64 overflow-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        'px-4 py-3 border-b last:border-b-0 cursor-pointer transition-colors',
                        isDarkMode 
                          ? 'border-slate-700 hover:bg-slate-800' 
                          : 'border-slate-100 hover:bg-slate-50',
                        notification.unread && (isDarkMode ? 'bg-indigo-500/5' : 'bg-indigo-50/50')
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          'w-2 h-2 rounded-full mt-2',
                          notification.unread ? 'bg-indigo-500' : 'bg-transparent'
                        )} />
                        <div className="flex-1">
                          <p className={cn(
                            'text-sm font-medium',
                            isDarkMode ? 'text-slate-200' : 'text-slate-800'
                          )}>
                            {notification.title}
                          </p>
                          <p className={cn(
                            'text-xs mt-1',
                            isDarkMode ? 'text-slate-500' : 'text-slate-400'
                          )}>
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
