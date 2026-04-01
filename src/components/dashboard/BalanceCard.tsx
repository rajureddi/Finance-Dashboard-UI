import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';

interface BalanceCardProps {
  type: 'balance' | 'income' | 'expense';
  amount: number;
  change?: number;
}

export function BalanceCard({ type, amount, change = 0 }: BalanceCardProps) {
  const [displayAmount, setDisplayAmount] = useState(0);

  // Count up animation
  useEffect(() => {
    const duration = 1000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayAmount(amount * easeOut);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [amount]);

  const isPositive = change >= 0;
  const isBalance = type === 'balance';
  const isIncome = type === 'income';

  const labels = {
    balance: 'Total Balance',
    income: 'Total Income',
    expense: 'Total Expenses',
  };

  const icons = {
    balance: Wallet,
    income: TrendingUp,
    expense: TrendingDown,
  };

  const iconColors = {
    balance: '#000080',
    income: '#008000',
    expense: '#C00000',
  };

  const Icon = icons[type];

  return (
    <div
      className="win-window"
      style={{ padding: 0, overflow: 'hidden' }}
    >
      {/* Title bar */}
      <div
        className="win-titlebar"
        style={{
          background: type === 'balance'
            ? 'linear-gradient(to right, #000080, #1084D0)'
            : type === 'income'
            ? 'linear-gradient(to right, #006400, #2E8B57)'
            : 'linear-gradient(to right, #8B0000, #C00000)',
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            background: 'rgba(255,255,255,0.3)',
            border: '1px solid rgba(255,255,255,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon style={{ width: 9, height: 9, color: '#FFFFFF' }} />
        </div>
        <span>{labels[type]}</span>
        {/* Win2k window buttons */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 2 }}>
          {['_', '□', '×'].map((ch) => (
            <button
              key={ch}
              style={{
                width: 16,
                height: 14,
                background: '#D4D0C8',
                border: '1px solid #808080',
                borderTopColor: '#FFFFFF',
                borderLeftColor: '#FFFFFF',
                fontSize: 9,
                lineHeight: 1,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: '#000000',
                padding: 0,
              }}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '8px', background: '#D4D0C8' }}>
        {/* Amount - main display */}
        <div
          className="win-sunken"
          style={{
            padding: '6px 8px',
            marginBottom: 6,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Icon style={{ width: 16, height: 16, color: iconColors[type], flexShrink: 0 }} />
          <span
            style={{
              fontSize: isBalance ? 20 : 16,
              fontWeight: 'bold',
              color: type === 'income' ? '#008000' : type === 'expense' ? '#C00000' : '#000080',
              fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
            }}
          >
            {formatCurrency(displayAmount)}
          </span>
        </div>

        {/* Change indicator */}
        {!isBalance && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              className={isPositive ? 'win-badge-green' : 'win-badge-red'}
              style={{ display: 'flex', alignItems: 'center', gap: 2 }}
            >
              {isPositive ? (
                <TrendingUp style={{ width: 10, height: 10 }} />
              ) : (
                <TrendingDown style={{ width: 10, height: 10 }} />
              )}
              {isPositive ? '+' : ''}{change}%
            </div>
            <span style={{ fontSize: 10, color: '#444444' }}>vs last month</span>
          </div>
        )}

        {/* Balance-specific breakdown */}
        {isBalance && (
          <div>
            <div className="win-separator" />
            <div style={{ display: 'flex', gap: 8 }}>
              <div
                className="win-sunken"
                style={{ flex: 1, padding: '3px 6px' }}
              >
                <div style={{ fontSize: 10, color: '#444444' }}>Income</div>
                <div style={{ fontSize: 12, fontWeight: 'bold', color: '#008000' }}>+$15,200</div>
              </div>
              <div
                className="win-sunken"
                style={{ flex: 1, padding: '3px 6px' }}
              >
                <div style={{ fontSize: 10, color: '#444444' }}>Expenses</div>
                <div style={{ fontSize: 12, fontWeight: 'bold', color: '#C00000' }}>-$8,450</div>
              </div>
            </div>
          </div>
        )}

        {/* Win2k progress bar */}
        <div style={{ marginTop: 6 }}>
          <div className="win-progress">
            <div
              className="win-progress-fill"
              style={{
                width: `${Math.min((displayAmount / 20000) * 100, 100)}%`,
                background: type === 'income' ? '#008000' : type === 'expense' ? '#C00000' : '#000080',
              }}
            />
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="win-statusbar">
        <div className="win-statusbar-pane" style={{ flex: 1, fontSize: 10, color: '#000000' }}>
          Updated: {new Date().toLocaleTimeString()}
        </div>
        <div className="win-statusbar-pane" style={{ fontSize: 10, color: '#000000' }}>
          {type.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
