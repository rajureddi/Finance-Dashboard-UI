import { useState, useEffect } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { AnalyticsSection } from '@/components/dashboard/Charts';
import { TransactionTable } from '@/components/transactions/TransactionTable';
import { InsightsSection } from '@/components/insights/InsightsSection';
import { Download, FileSpreadsheet } from 'lucide-react';

function DashboardOverview() {
  const { getBalanceSummary } = useFinanceStore();
  const summary = getBalanceSummary();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Balance Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 8 }}>
        <BalanceCard type="balance" amount={summary.totalBalance} />
        <BalanceCard type="income" amount={summary.totalIncome} change={summary.incomeChange} />
        <BalanceCard type="expense" amount={summary.totalExpense} change={summary.expenseChange} />
      </div>
      {/* Analytics */}
      <AnalyticsSection />
    </div>
  );
}

function ExportButton() {
  const { getFilteredTransactions } = useFinanceStore();
  
  const exportToCSV = () => {
    const transactions = getFilteredTransactions();
    const headers = ['Date', 'Title', 'Category', 'Type', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => [
        t.date, `"${t.title}"`, t.category, t.type, t.amount, t.status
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
    <button className="win-btn" style={{ display: 'flex', alignItems: 'center', gap: 6 }} onClick={exportToCSV}>
      <Download style={{ width: 12, height: 12 }} />
      Export CSV
    </button>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div
      style={{
        background: '#000080',
        color: '#FFFFFF',
        padding: '4px 8px',
        marginBottom: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ fontWeight: 'bold', fontSize: 13 }}>{title}</div>
        <div style={{ fontSize: 10, color: '#AAAAFF' }}>{subtitle}</div>
      </div>
      <ExportButton />
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Header is ~58px (menubar ~22 + toolbar ~36)
  const HEADER_HEIGHT = 60;
  const SIDEBAR_WIDTH = 180;

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div>
            <SectionHeader
              title="Dashboard Overview"
              subtitle="Track your financial health at a glance"
            />
            <DashboardOverview />
          </div>
        );
      case 'transactions':
        return (
          <div>
            <SectionHeader
              title="Transactions"
              subtitle="Manage and track all your financial activities"
            />
            <TransactionTable />
          </div>
        );
      case 'insights':
        return (
          <div>
            <SectionHeader
              title="Financial Insights"
              subtitle="Smart analytics to help you make better decisions"
            />
            <InsightsSection />
          </div>
        );
      default:
        return (
          <div
            className="win-window"
            style={{
              padding: 0,
              margin: '24px auto',
              maxWidth: 400,
            }}
          >
            <div className="win-titlebar">
              <FileSpreadsheet style={{ width: 12, height: 12 }} />
              <span>Coming Soon</span>
            </div>
            <div
              style={{
                padding: 24,
                background: '#D4D0C8',
                textAlign: 'center',
              }}
            >
              <FileSpreadsheet style={{ width: 32, height: 32, color: '#808080', margin: '0 auto 12px' }} />
              <div style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 6 }}>This section is under development.</div>
              <div style={{ fontSize: 11, color: '#444444', marginBottom: 16 }}>
                Check back later for updates!
              </div>
              <button
                className="win-btn win-btn-primary"
                onClick={() => setActiveSection('dashboard')}
              >
                Go to Dashboard
              </button>
            </div>
            <div className="win-statusbar">
              <div className="win-statusbar-pane" style={{ flex: 1, fontSize: 10 }}>Ready</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#008080',
        fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
        fontSize: 11,
      }}
    >
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      </div>

      {/* Mobile Sidebar overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden" style={{ position: 'fixed', inset: 0, zIndex: 50 }}>
          <div
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: SIDEBAR_WIDTH }}>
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

      {/* Main window - like a MDI child window on the desktop */}
      <main
        style={{
          paddingTop: HEADER_HEIGHT + 8,
          paddingLeft: `calc(${SIDEBAR_WIDTH}px + 12px)`,
          paddingRight: 12,
          paddingBottom: 12,
        }}
      >
        {/* Main content window */}
        <div className="win-window" style={{ padding: 0, minHeight: 'calc(100vh - 80px)' }}>
          {/* Window title bar */}
          <div className="win-titlebar">
            <span style={{ fontSize: 10 }}>&#128200;</span>
            <span>
              Finance Manager - Microsoft Windows 2000
            </span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 2 }}>
              {['_', '□', '×'].map((ch) => (
                <button
                  key={ch}
                  style={{
                    width: 16, height: 14, background: '#D4D0C8',
                    border: '1px solid #808080', borderTopColor: '#FFFFFF', borderLeftColor: '#FFFFFF',
                    fontSize: 9, cursor: 'pointer', fontWeight: 'bold', color: '#000000', padding: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >{ch}</button>
              ))}
            </div>
          </div>

          {/* Content area */}
          <div style={{ padding: 12, background: '#D4D0C8', minHeight: 'calc(100vh - 110px)' }}>
            {renderContent()}
          </div>

          {/* Status bar */}
          <div className="win-statusbar">
            <div className="win-statusbar-pane" style={{ flex: 1, fontSize: 10 }}>Ready</div>
            <div className="win-statusbar-pane" style={{ fontSize: 10 }}>
              {activeSection.toUpperCase()}
            </div>
            <div className="win-statusbar-pane" style={{ fontSize: 10 }}>
              {new Date().toLocaleDateString()}
            </div>
            <div className="win-statusbar-pane" style={{ fontSize: 10 }}>
              Finance Manager v2000
            </div>
          </div>
        </div>

        {/* Taskbar at very bottom */}
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            height: 28,
            background: '#D4D0C8',
            borderTop: '2px solid #FFFFFF',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '2px 4px',
            zIndex: 100,
          }}
        >
          {/* Start button */}
          <button
            className="win-btn win-btn-primary"
            style={{
              padding: '2px 10px',
              height: 22,
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              minWidth: 'auto',
            }}
          >
            <span style={{ fontSize: 13 }}>&#127760;</span>
            <strong>Start</strong>
          </button>

          {/* Separator */}
          <div style={{ width: 2, height: 20, borderLeft: '1px solid #808080', borderRight: '1px solid #FFFFFF' }} />

          {/* Active window button */}
          <button
            className="win-btn"
            style={{
              padding: '2px 10px',
              height: 22,
              borderTop: '2px solid #404040',
              borderLeft: '2px solid #404040',
              borderRight: '2px solid #FFFFFF',
              borderBottom: '2px solid #FFFFFF',
              display: 'flex', alignItems: 'center', gap: 4,
            }}
          >
            <span style={{ fontSize: 10 }}>&#128200;</span>
            Finance Manager
          </button>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* System tray */}
          <div
            className="win-sunken"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '2px 8px',
              height: 22,
              fontSize: 11,
            }}
          >
            <span>&#128276;</span>
            <span>&#128268;</span>
            <span style={{ color: '#000080', fontWeight: 'bold' }}>
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
