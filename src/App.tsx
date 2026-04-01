import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { AnalyticsSection } from '@/components/dashboard/Charts';
import { TransactionTable } from '@/components/transactions/TransactionTable';
import { InsightsSection } from '@/components/insights/InsightsSection';
import { Button } from '@/components/ui/button';
import { Download, FileSpreadsheet } from 'lucide-react';

function DashboardOverview() {
  const { getBalanceSummary } = useFinanceStore();
  const summary = getBalanceSummary();

  return (
    <div className="space-y-6">
      {/* Balance Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BalanceCard 
          type="balance" 
          amount={summary.totalBalance} 
        />
        <BalanceCard 
          type="income" 
          amount={summary.totalIncome} 
          change={summary.incomeChange}
        />
        <BalanceCard 
          type="expense" 
          amount={summary.totalExpense} 
          change={summary.expenseChange}
        />
      </div>

      {/* Analytics Section */}
      <AnalyticsSection />
    </div>
  );
}

function ExportButton() {
  const { getFilteredTransactions, isDarkMode } = useFinanceStore();
  
  const exportToCSV = () => {
    const transactions = getFilteredTransactions();
    const headers = ['Date', 'Title', 'Category', 'Type', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => [
        t.date,
        `"${t.title}"`,
        t.category,
        t.type,
        t.amount,
        t.status
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Button
      variant="outline"
      onClick={exportToCSV}
      className={cn(
        'rounded-xl gap-2',
        isDarkMode 
          ? 'border-slate-700 text-slate-300 hover:bg-slate-800' 
          : 'border-slate-200 text-slate-700 hover:bg-slate-100'
      )}
    >
      <Download className="w-4 h-4" />
      Export CSV
    </Button>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkMode } = useFinanceStore();

  // Apply dark mode to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className={cn(
                  'text-2xl font-bold',
                  isDarkMode ? 'text-white' : 'text-slate-900'
                )}>
                  Dashboard Overview
                </h2>
                <p className={cn(
                  'text-sm mt-1',
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                )}>
                  Track your financial health at a glance
                </p>
              </div>
              <ExportButton />
            </div>
            <DashboardOverview />
          </div>
        );
      case 'transactions':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className={cn(
                  'text-2xl font-bold',
                  isDarkMode ? 'text-white' : 'text-slate-900'
                )}>
                  Transactions
                </h2>
                <p className={cn(
                  'text-sm mt-1',
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                )}>
                  Manage and track all your financial activities
                </p>
              </div>
              <ExportButton />
            </div>
            <TransactionTable />
          </div>
        );
      case 'insights':
        return (
          <div className="space-y-6">
            <div>
              <h2 className={cn(
                'text-2xl font-bold',
                isDarkMode ? 'text-white' : 'text-slate-900'
              )}>
                Financial Insights
              </h2>
              <p className={cn(
                'text-sm mt-1',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              )}>
                Smart analytics to help you make better financial decisions
              </p>
            </div>
            <InsightsSection />
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20">
            <div className={cn(
              'w-24 h-24 rounded-full flex items-center justify-center mb-6',
              isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
            )}>
              <FileSpreadsheet className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className={cn(
              'text-xl font-semibold mb-2',
              isDarkMode ? 'text-white' : 'text-slate-900'
            )}>
              Coming Soon
            </h3>
            <p className={cn(
              'text-sm text-center max-w-md',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            )}>
              This section is under development. Check back later for updates!
            </p>
            <Button
              onClick={() => setActiveSection('dashboard')}
              className="mt-6 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white"
            >
              Go to Dashboard
            </Button>
          </div>
        );
    }
  };

  return (
    <div className={cn(
      'min-h-screen transition-colors duration-300',
      isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
    )}>
      {/* Background Pattern */}
      <div 
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: isDarkMode 
            ? 'radial-gradient(circle at 1px 1px, #334155 1px, transparent 0)'
            : 'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64">
            <Sidebar 
              activeSection={activeSection} 
              onSectionChange={(section) => {
                setActiveSection(section);
                setIsMobileMenuOpen(false);
              }} 
            />
          </div>
        </div>
      )}

      {/* Header */}
      <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

      {/* Main Content */}
      <main className="pt-24 pb-8 px-4 lg:pl-72 lg:pr-8">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className={cn(
        'py-6 px-4 lg:pl-72 lg:pr-8 border-t',
        isDarkMode 
          ? 'border-slate-800 bg-slate-950/50' 
          : 'border-slate-200 bg-white/50'
      )}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={cn(
            'text-sm',
            isDarkMode ? 'text-slate-500' : 'text-slate-400'
          )}>
            © 2024 Finance Dashboard. Built for demonstration.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              className={cn(
                'text-sm hover:underline',
                isDarkMode ? 'text-slate-400 hover:text-slate-300' : 'text-slate-500 hover:text-slate-700'
              )}
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className={cn(
                'text-sm hover:underline',
                isDarkMode ? 'text-slate-400 hover:text-slate-300' : 'text-slate-500 hover:text-slate-700'
              )}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
