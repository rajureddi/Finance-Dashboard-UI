import { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Target,
  AlertTriangle,
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import { formatCurrency, getCategoryLabel } from '@/lib/mockData';

interface InsightCardProps {
  title: string;
  icon: React.ElementType;
  iconColor: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function InsightCard({ title, icon: Icon, iconColor, children, delay = 0, className }: InsightCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { isDarkMode } = useFinanceStore();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={cn(
        'rounded-3xl p-6 border transition-all duration-700',
        isDarkMode 
          ? 'bg-slate-800/50 border-slate-700/50' 
          : 'bg-white border-slate-200/50',
        'shadow-lg hover:shadow-xl',
        isVisible 
          ? 'opacity-100 translate-y-0 rotate-0' 
          : 'opacity-0 translate-y-8 rotate-2',
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${iconColor}20` }}
        >
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>
        <h3 className={cn(
          'font-semibold',
          isDarkMode ? 'text-white' : 'text-slate-900'
        )}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

export function InsightsSection() {
  const { getInsights, getBalanceSummary, isDarkMode } = useFinanceStore();
  const [savingsGoal] = useState(50000);
  const insights = getInsights();
  const summary = getBalanceSummary();
  
  const currentSavings = summary.totalBalance;
  const savingsProgress = Math.min((currentSavings / savingsGoal) * 100, 100);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Highest Spending Category */}
      <InsightCard
        title="Highest Spending"
        icon={TrendingUp}
        iconColor="#f43f5e"
        delay={0}
      >
        {insights.highestSpending ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={cn(
                'text-2xl font-bold',
                isDarkMode ? 'text-white' : 'text-slate-900'
              )}>
                {getCategoryLabel(insights.highestSpending.category)}
              </span>
              <span className="text-rose-500 font-semibold">
                {insights.highestSpending.percentage}%
              </span>
            </div>
            <p className={cn(
              'text-sm',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            )}>
              You spent {formatCurrency(insights.highestSpending.amount)} on {' '}
              {getCategoryLabel(insights.highestSpending.category).toLowerCase()} this month.
            </p>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-1000"
                style={{ width: `${insights.highestSpending.percentage}%` }}
              />
            </div>
          </div>
        ) : (
          <p className={cn(
            'text-sm',
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          )}>
            No spending data available yet.
          </p>
        )}
      </InsightCard>

      {/* Monthly Comparison */}
      <InsightCard
        title="Monthly Comparison"
        icon={insights.monthlyComparison > 0 ? TrendingUp : TrendingDown}
        iconColor={insights.monthlyComparison > 0 ? '#f43f5e' : '#10b981'}
        delay={100}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className={cn(
              'text-3xl font-bold',
              insights.monthlyComparison > 0 ? 'text-rose-500' : 'text-emerald-500'
            )}>
              {insights.monthlyComparison > 0 ? '+' : ''}
              {insights.monthlyComparison.toFixed(1)}%
            </span>
            <span className={cn(
              'text-sm',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            )}>
              vs last month
            </span>
          </div>
          <p className={cn(
            'text-sm',
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          )}>
            {insights.monthlyComparison > 0 
              ? 'Your spending has increased. Consider reviewing your budget.'
              : 'Great job! Your spending has decreased compared to last month.'
            }
          </p>
          {insights.monthlyComparison > 10 && (
            <div className={cn(
              'flex items-center gap-2 p-3 rounded-xl',
              isDarkMode ? 'bg-amber-500/10' : 'bg-amber-50'
            )}>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="text-xs text-amber-600 dark:text-amber-400">
                Spending alert: Consider cutting back
              </span>
            </div>
          )}
        </div>
      </InsightCard>

      {/* Savings Goal */}
      <InsightCard
        title="Savings Goal"
        icon={Target}
        iconColor="#6366f1"
        delay={200}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className={cn(
                'text-2xl font-bold',
                isDarkMode ? 'text-white' : 'text-slate-900'
              )}>
                {formatCurrency(currentSavings)}
              </p>
              <p className={cn(
                'text-xs',
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              )}>
                of {formatCurrency(savingsGoal)} goal
              </p>
            </div>
            <div className={cn(
              'w-14 h-14 rounded-full flex items-center justify-center',
              savingsProgress >= 100 
                ? 'bg-emerald-100 dark:bg-emerald-500/20' 
                : 'bg-indigo-100 dark:bg-indigo-500/20'
            )}>
              {savingsProgress >= 100 ? (
                <Award className="w-6 h-6 text-emerald-500" />
              ) : (
                <PiggyBank className="w-6 h-6 text-indigo-500" />
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>
                Progress
              </span>
              <span className={cn(
                'font-medium',
                savingsProgress >= 100 ? 'text-emerald-500' : 'text-indigo-500'
              )}>
                {savingsProgress.toFixed(0)}%
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div 
                className={cn(
                  'h-full rounded-full transition-all duration-1000',
                  savingsProgress >= 100 
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                    : 'bg-gradient-to-r from-indigo-500 to-pink-500'
                )}
                style={{ width: `${savingsProgress}%` }}
              />
            </div>
          </div>

          {savingsProgress >= 100 && (
            <div className={cn(
              'p-3 rounded-xl text-center',
              isDarkMode ? 'bg-emerald-500/10' : 'bg-emerald-50'
            )}>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                🎉 Congratulations! Goal achieved!
              </p>
            </div>
          )}
        </div>
      </InsightCard>

      {/* Savings Rate */}
      <InsightCard
        title="Savings Rate"
        icon={PiggyBank}
        iconColor="#14b8a6"
        delay={300}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className={cn(
              'text-4xl font-bold',
              insights.savingsRate > 20 ? 'text-emerald-500' : 'text-amber-500'
            )}>
              {insights.savingsRate.toFixed(1)}%
            </span>
            <div className={cn(
              'px-2 py-1 rounded-lg text-xs font-medium',
              insights.savingsRate > 20 
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
            )}>
              {insights.savingsRate > 20 ? 'Excellent' : 'Good'}
            </div>
          </div>
          <p className={cn(
            'text-sm',
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          )}>
            You're saving {insights.savingsRate.toFixed(1)}% of your income. 
            {insights.savingsRate > 20 
              ? ' Keep up the great work!' 
              : ' Aim for at least 20% for healthy savings.'
            }
          </p>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className={cn(
              'p-2 rounded-xl',
              isDarkMode ? 'bg-slate-700/50' : 'bg-slate-100'
            )}>
              <p className={cn(
                'text-xs',
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              )}>
                Income
              </p>
              <p className={cn(
                'font-semibold text-sm',
                isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
              )}>
                +{formatCurrency(summary.totalIncome)}
              </p>
            </div>
            <div className={cn(
              'p-2 rounded-xl',
              isDarkMode ? 'bg-slate-700/50' : 'bg-slate-100'
            )}>
              <p className={cn(
                'text-xs',
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              )}>
                Expenses
              </p>
              <p className={cn(
                'font-semibold text-sm',
                isDarkMode ? 'text-rose-400' : 'text-rose-600'
              )}>
                -{formatCurrency(summary.totalExpense)}
              </p>
            </div>
            <div className={cn(
              'p-2 rounded-xl',
              isDarkMode ? 'bg-slate-700/50' : 'bg-slate-100'
            )}>
              <p className={cn(
                'text-xs',
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              )}>
                Saved
              </p>
              <p className={cn(
                'font-semibold text-sm',
                isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
              )}>
                {formatCurrency(summary.totalIncome - summary.totalExpense)}
              </p>
            </div>
          </div>
        </div>
      </InsightCard>

      {/* Quick Tips */}
      <InsightCard
        title="Smart Tips"
        icon={Award}
        iconColor="#f59e0b"
        delay={400}
        className="md:col-span-2 lg:col-span-2"
      >
        <div className="space-y-3">
          <div className={cn(
            'flex items-start gap-3 p-3 rounded-xl',
            isDarkMode ? 'bg-slate-700/30' : 'bg-slate-50'
          )}>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-emerald-600 dark:text-emerald-400 text-sm">1</span>
            </div>
            <div>
              <p className={cn(
                'font-medium text-sm',
                isDarkMode ? 'text-slate-200' : 'text-slate-700'
              )}>
                Follow the 50/30/20 Rule
              </p>
              <p className={cn(
                'text-xs mt-1',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              )}>
                Allocate 50% to needs, 30% to wants, and 20% to savings for balanced finances.
              </p>
            </div>
          </div>
          
          <div className={cn(
            'flex items-start gap-3 p-3 rounded-xl',
            isDarkMode ? 'bg-slate-700/30' : 'bg-slate-50'
          )}>
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-indigo-600 dark:text-indigo-400 text-sm">2</span>
            </div>
            <div>
              <p className={cn(
                'font-medium text-sm',
                isDarkMode ? 'text-slate-200' : 'text-slate-700'
              )}>
                Track Every Expense
              </p>
              <p className={cn(
                'text-xs mt-1',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              )}>
                Small purchases add up quickly. Regular tracking helps identify spending patterns.
              </p>
            </div>
          </div>
          
          <div className={cn(
            'flex items-start gap-3 p-3 rounded-xl',
            isDarkMode ? 'bg-slate-700/30' : 'bg-slate-50'
          )}>
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-amber-600 dark:text-amber-400 text-sm">3</span>
            </div>
            <div>
              <p className={cn(
                'font-medium text-sm',
                isDarkMode ? 'text-slate-200' : 'text-slate-700'
              )}>
                Build an Emergency Fund
              </p>
              <p className={cn(
                'text-xs mt-1',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              )}>
                Aim for 3-6 months of expenses in a readily accessible savings account.
              </p>
            </div>
          </div>
        </div>
      </InsightCard>
    </div>
  );
}
