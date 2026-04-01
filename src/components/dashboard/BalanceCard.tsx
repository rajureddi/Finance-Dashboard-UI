import { useRef, useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import { formatCurrency } from '@/lib/mockData';

interface BalanceCardProps {
  type: 'balance' | 'income' | 'expense';
  amount: number;
  change?: number;
}

export function BalanceCard({ type, amount, change = 0 }: BalanceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [displayAmount, setDisplayAmount] = useState(0);
  const { isDarkMode } = useFinanceStore();

  // 3D Tilt Effect
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Count up animation
  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutExpo = 1 - Math.pow(2, -10 * progress);
      const currentValue = startValue + (amount - startValue) * easeOutExpo;
      
      setDisplayAmount(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [amount]);

  const isPositive = change >= 0;
  const isBalance = type === 'balance';
  const isIncome = type === 'income';

  const gradients = {
    balance: 'from-indigo-500 via-purple-500 to-pink-500',
    income: 'from-emerald-500 via-teal-500 to-cyan-500',
    expense: 'from-rose-500 via-pink-500 to-orange-500',
  };

  const icons = {
    balance: Wallet,
    income: TrendingUp,
    expense: TrendingDown,
  };

  const Icon = icons[type];

  return (
    <div
      ref={cardRef}
      className={cn(
        'relative rounded-3xl p-6 transition-all duration-300 will-change-transform',
        isDarkMode 
          ? 'bg-slate-800/50 border border-slate-700/50' 
          : 'bg-white border border-slate-200/50',
        'shadow-xl hover:shadow-2xl',
        isBalance && 'lg:col-span-1 lg:row-span-2'
      )}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Background Gradient */}
      <div 
        className={cn(
          'absolute inset-0 rounded-3xl opacity-0 hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br',
          gradients[type]
        )} 
      />

      {/* Glow Effect */}
      <div 
        className={cn(
          'absolute -inset-px rounded-3xl opacity-0 blur-xl transition-opacity duration-500 bg-gradient-to-br',
          gradients[type]
        )} 
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className={cn(
            'flex items-center gap-3',
            isBalance && 'lg:flex-col lg:items-start lg:gap-4'
          )}>
            <div className={cn(
              'w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br shadow-lg',
              gradients[type]
            )}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className={cn(
                'text-sm font-medium',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              )}>
                {isBalance ? 'Total Balance' : isIncome ? 'Total Income' : 'Total Expenses'}
              </p>
              {isBalance && (
                <p className={cn(
                  'text-xs mt-1',
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                )}>
                  Updated just now
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Amount */}
        <div className={cn(
          'mt-2',
          isBalance && 'lg:mt-8'
        )}>
          <h2 className={cn(
            'font-bold tracking-tight',
            isBalance ? 'text-4xl lg:text-5xl' : 'text-3xl',
            isDarkMode ? 'text-white' : 'text-slate-900'
          )}>
            {formatCurrency(displayAmount)}
          </h2>
        </div>

        {/* Change Indicator */}
        {!isBalance && (
          <div className="mt-4 flex items-center gap-2">
            <span className={cn(
              'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium',
              isPositive 
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'
            )}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {isPositive ? '+' : ''}{change}%
            </span>
            <span className={cn(
              'text-xs',
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            )}>
              vs last month
            </span>
          </div>
        )}

        {/* Balance-specific extra content */}
        {isBalance && (
          <div className="mt-8 space-y-4">
            <div className={cn(
              'h-px w-full',
              isDarkMode ? 'bg-slate-700' : 'bg-slate-200'
            )} />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className={cn(
                  'text-xs mb-1',
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                )}>
                  Income
                </p>
                <p className={cn(
                  'font-semibold',
                  isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
                )}>
                  +$15,200
                </p>
              </div>
              <div>
                <p className={cn(
                  'text-xs mb-1',
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                )}>
                  Expenses
                </p>
                <p className={cn(
                  'font-semibold',
                  isDarkMode ? 'text-rose-400' : 'text-rose-600'
                )}>
                  -$8,450
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
