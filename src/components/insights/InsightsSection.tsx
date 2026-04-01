import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Target,
  AlertTriangle,
  Award
} from 'lucide-react';
import { useFinanceStore } from '@/store/useFinanceStore';
import { formatCurrency, getCategoryLabel } from '@/lib/mockData';

interface InsightCardProps {
  title: string;
  icon: React.ElementType;
  iconBg: string;
  children: React.ReactNode;
}

function InsightCard({ title, icon: Icon, iconBg, children }: InsightCardProps) {
  return (
    <div className="win-window" style={{ padding: 0 }}>
      {/* Title bar */}
      <div className="win-titlebar" style={{ background: iconBg }}>
        <Icon style={{ width: 12, height: 12, color: '#FFFFFF' }} />
        <span>{title}</span>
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
      <div style={{ padding: '8px', background: '#D4D0C8' }}>{children}</div>
    </div>
  );
}

export function InsightsSection() {
  const { getInsights, getBalanceSummary } = useFinanceStore();
  const [savingsGoal] = useState(50000);
  const insights = getInsights();
  const summary = getBalanceSummary();
  
  const currentSavings = summary.totalBalance;
  const savingsProgress = Math.min((currentSavings / savingsGoal) * 100, 100);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
      {/* Highest Spending Category */}
      <InsightCard title="Highest Spending" icon={TrendingUp} iconBg="linear-gradient(to right, #8B0000, #C00000)">
        {insights.highestSpending ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <div
                className="win-sunken"
                style={{ padding: '4px 8px', flex: 1, marginRight: 8 }}
              >
                <span style={{ fontWeight: 'bold', fontSize: 13, color: '#C00000' }}>
                  {getCategoryLabel(insights.highestSpending.category)}
                </span>
              </div>
              <span
                className="win-badge-red"
                style={{ fontSize: 12, padding: '3px 6px' }}
              >
                {insights.highestSpending.percentage}%
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#444444', marginBottom: 6 }}>
              Spent {formatCurrency(insights.highestSpending.amount)} this month.
            </div>
            <div className="win-progress">
              <div
                className="win-progress-fill"
                style={{ width: `${insights.highestSpending.percentage}%`, background: '#C00000' }}
              />
            </div>
          </div>
        ) : (
          <div style={{ fontSize: 11, color: '#444444' }}>No spending data available.</div>
        )}
      </InsightCard>

      {/* Monthly Comparison */}
      <InsightCard
        title="Monthly Comparison"
        icon={insights.monthlyComparison > 0 ? TrendingUp : TrendingDown}
        iconBg={insights.monthlyComparison > 0 ? 'linear-gradient(to right, #8B0000, #C00000)' : 'linear-gradient(to right, #006400, #2E8B57)'}
      >
        <div>
          <div
            className="win-sunken"
            style={{ padding: '4px 8px', marginBottom: 6, textAlign: 'center' }}
          >
            <span
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: insights.monthlyComparison > 0 ? '#C00000' : '#008000',
              }}
            >
              {insights.monthlyComparison > 0 ? '+' : ''}
              {insights.monthlyComparison.toFixed(1)}%
            </span>
            <span style={{ fontSize: 10, color: '#666666', marginLeft: 4 }}>vs last month</span>
          </div>
          <div style={{ fontSize: 11, color: '#000000', marginBottom: 6 }}>
            {insights.monthlyComparison > 0 
              ? 'Your spending has increased. Consider reviewing your budget.'
              : 'Great job! Spending decreased vs. last month.'
            }
          </div>
          {insights.monthlyComparison > 10 && (
            <div
              className="win-raised"
              style={{ padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 4 }}
            >
              <AlertTriangle style={{ width: 12, height: 12, color: '#808000' }} />
              <span style={{ fontSize: 10, color: '#808000', fontWeight: 'bold' }}>
                WARNING: Spending exceeds budget threshold!
              </span>
            </div>
          )}
        </div>
      </InsightCard>

      {/* Savings Goal */}
      <InsightCard title="Savings Goal" icon={Target} iconBg="linear-gradient(to right, #000080, #1084D0)">
        <div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
            <div className="win-sunken" style={{ flex: 1, padding: '4px 8px' }}>
              <div style={{ fontSize: 10, color: '#666666' }}>Current</div>
              <div style={{ fontSize: 14, fontWeight: 'bold', color: '#000080' }}>{formatCurrency(currentSavings)}</div>
            </div>
            <div className="win-sunken" style={{ flex: 1, padding: '4px 8px' }}>
              <div style={{ fontSize: 10, color: '#666666' }}>Goal</div>
              <div style={{ fontSize: 14, fontWeight: 'bold', color: '#444444' }}>{formatCurrency(savingsGoal)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
            <span style={{ fontSize: 10, fontWeight: 'bold' }}>Progress:</span>
            <span style={{ fontSize: 10, fontWeight: 'bold', color: savingsProgress >= 100 ? '#008000' : '#000080' }}>
              {savingsProgress.toFixed(0)}%
            </span>
          </div>
          <div className="win-progress" style={{ height: 18 }}>
            <div
              className="win-progress-fill"
              style={{
                width: `${savingsProgress}%`,
                background: savingsProgress >= 100 ? '#008000' : '#000080',
              }}
            />
          </div>
          {savingsProgress >= 100 && (
            <div
              className="win-raised"
              style={{ marginTop: 6, padding: '4px 8px', textAlign: 'center', background: '#D4FFD4' }}
            >
              <Award style={{ width: 12, height: 12, color: '#008000', display: 'inline-block', marginRight: 4 }} />
              <span style={{ fontSize: 11, fontWeight: 'bold', color: '#006000' }}>GOAL ACHIEVED!</span>
            </div>
          )}
        </div>
      </InsightCard>

      {/* Savings Rate */}
      <InsightCard title="Savings Rate" icon={PiggyBank} iconBg="linear-gradient(to right, #006060, #008080)">
        <div>
          <div
            className="win-sunken"
            style={{ padding: '6px 8px', textAlign: 'center', marginBottom: 8 }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 'bold',
                color: insights.savingsRate > 20 ? '#008000' : '#808000',
              }}
            >
              {insights.savingsRate.toFixed(1)}%
            </div>
            <div
              className={insights.savingsRate > 20 ? 'win-badge-green' : 'win-badge-yellow'}
              style={{ display: 'inline-block', marginTop: 2 }}
            >
              {insights.savingsRate > 20 ? 'EXCELLENT' : 'GOOD'}
            </div>
          </div>
          <table style={{ width: '100%', fontSize: 11, borderCollapse: 'collapse' }}>
            <tbody>
              {[
                { label: 'Income', value: `+${formatCurrency(summary.totalIncome)}`, color: '#008000' },
                { label: 'Expenses', value: `-${formatCurrency(summary.totalExpense)}`, color: '#C00000' },
                { label: 'Saved', value: formatCurrency(summary.totalIncome - summary.totalExpense), color: '#000080' },
              ].map((row) => (
                <tr key={row.label} style={{ borderBottom: '1px solid #C0C0C0' }}>
                  <td style={{ padding: '2px 4px', fontWeight: 'bold' }}>{row.label}</td>
                  <td style={{ padding: '2px 4px', textAlign: 'right', color: row.color, fontWeight: 'bold' }}>
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </InsightCard>

      {/* Smart Tips */}
      <InsightCard title="Smart Tips - Financial Advisor" icon={Award} iconBg="linear-gradient(to right, #805000, #C07800)">
        <div>
          {[
            {
              num: '1',
              title: 'Follow the 50/30/20 Rule',
              text: 'Allocate 50% to needs, 30% to wants, 20% to savings.',
            },
            {
              num: '2',
              title: 'Track Every Expense',
              text: 'Small purchases add up. Regular tracking reveals spending patterns.',
            },
            {
              num: '3',
              title: 'Build an Emergency Fund',
              text: 'Aim for 3-6 months expenses in a savings account.',
            },
          ].map((tip) => (
            <div
              key={tip.num}
              className="win-panel"
              style={{ padding: '4px 8px', marginBottom: 4, display: 'flex', gap: 6 }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  background: '#000080',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  fontWeight: 'bold',
                  flexShrink: 0,
                }}
              >
                {tip.num}
              </div>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: 11 }}>{tip.title}</div>
                <div style={{ fontSize: 10, color: '#444444' }}>{tip.text}</div>
              </div>
            </div>
          ))}
        </div>
      </InsightCard>
    </div>
  );
}
