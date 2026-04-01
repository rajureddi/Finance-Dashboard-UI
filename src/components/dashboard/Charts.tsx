import { useEffect, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { useFinanceStore } from '@/store/useFinanceStore';
import { formatCurrency, getCategoryLabel } from '@/lib/mockData';

const WIN2K_COLORS = {
  income: '#008000',
  expense: '#C00000',
  balance: '#000080',
  grid: '#C0C0C0',
  axis: '#000000',
  tooltipBg: '#D4D0C8',
  tooltipBorder: '#808080',
};

function Win2kTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      style={{
        background: '#FFFFE1',
        border: '1px solid #000000',
        padding: '4px 8px',
        fontSize: 11,
        fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
        color: '#000000',
        boxShadow: '2px 2px 0 #808080',
      }}
    >
      {label && <div style={{ fontWeight: 'bold', marginBottom: 2 }}>{label}</div>}
      {payload.map((entry: any, i: number) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 8, height: 8, background: entry.color, display: 'inline-block' }} />
          <span>{entry.name}: {formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

function Win2kPieTooltip({ active, payload }: any) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div
      style={{
        background: '#FFFFE1',
        border: '1px solid #000000',
        padding: '4px 8px',
        fontSize: 11,
        fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
        color: '#000000',
        boxShadow: '2px 2px 0 #808080',
      }}
    >
      <div style={{ fontWeight: 'bold' }}>{getCategoryLabel(item.category)}</div>
      <div>{formatCurrency(item.amount)} ({item.percentage}%)</div>
    </div>
  );
}

export function BalanceTrendChart() {
  const { getMonthlyData } = useFinanceStore();
  const [data, setData] = useState(getMonthlyData());

  useEffect(() => {
    setData(getMonthlyData());
  }, [getMonthlyData]);

  return (
    <div style={{ height: 280, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="2 2" stroke={WIN2K_COLORS.grid} />
          <XAxis
            dataKey="month"
            stroke={WIN2K_COLORS.axis}
            fontSize={10}
            tick={{ fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif', fontSize: 10 }}
          />
          <YAxis
            stroke={WIN2K_COLORS.axis}
            fontSize={10}
            tickFormatter={(v) => `$${v / 1000}k`}
            tick={{ fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif', fontSize: 10 }}
          />
          <Tooltip content={<Win2kTooltip />} />
          <Area type="monotone" dataKey="income" stroke={WIN2K_COLORS.income} strokeWidth={1.5} fill={WIN2K_COLORS.income} fillOpacity={0.12} name="Income" />
          <Area type="monotone" dataKey="expense" stroke={WIN2K_COLORS.expense} strokeWidth={1.5} fill={WIN2K_COLORS.expense} fillOpacity={0.12} name="Expenses" />
          <Area type="monotone" dataKey="balance" stroke={WIN2K_COLORS.balance} strokeWidth={1.5} fill={WIN2K_COLORS.balance} fillOpacity={0.12} name="Balance" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExpenseStructureChart() {
  const { getCategoryData } = useFinanceStore();
  const [data, setData] = useState(getCategoryData());

  useEffect(() => {
    setData(getCategoryData());
  }, [getCategoryData]);

  // Win2k-style flat colors
  const WIN2K_PIE_COLORS = ['#000080', '#008080', '#800000', '#008000', '#800080', '#808000', '#C00000'];

  return (
    <div style={{ height: 280, width: '100%', display: 'flex', alignItems: 'center' }}>
      <div style={{ flex: 1, height: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={2}
              dataKey="amount"
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={WIN2K_PIE_COLORS[index % WIN2K_PIE_COLORS.length]}
                  stroke="#FFFFFF"
                  strokeWidth={1}
                />
              ))}
            </Pie>
            <Tooltip content={<Win2kPieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Win2k flat legend */}
      <div style={{ width: 140, padding: '0 8px' }}>
        {data.slice(0, 7).map((item, index) => (
          <div
            key={item.category}
            style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                background: WIN2K_PIE_COLORS[index % WIN2K_PIE_COLORS.length],
                flexShrink: 0,
                border: '1px solid #000000',
              }}
            />
            <span style={{ fontSize: 10, fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif', color: '#000000' }}>
              {getCategoryLabel(item.category)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CashFlowChart() {
  const { getMonthlyData } = useFinanceStore();
  const [data, setData] = useState(getMonthlyData());

  useEffect(() => {
    setData(getMonthlyData());
  }, [getMonthlyData]);

  return (
    <div style={{ height: 280, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="2 2" stroke={WIN2K_COLORS.grid} />
          <XAxis
            dataKey="month"
            stroke={WIN2K_COLORS.axis}
            fontSize={10}
            tick={{ fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif', fontSize: 10 }}
          />
          <YAxis
            stroke={WIN2K_COLORS.axis}
            fontSize={10}
            tickFormatter={(v) => `$${v / 1000}k`}
            tick={{ fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif', fontSize: 10 }}
          />
          <Tooltip content={<Win2kTooltip />} />
          <Bar dataKey="income" fill={WIN2K_COLORS.income} name="Income" radius={[0, 0, 0, 0]} />
          <Bar dataKey="expense" fill={WIN2K_COLORS.expense} name="Expenses" radius={[0, 0, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AnalyticsSection() {
  const [activeTab, setActiveTab] = useState<'trend' | 'structure' | 'cashflow'>('trend');

  const tabs: { id: 'trend' | 'structure' | 'cashflow'; label: string }[] = [
    { id: 'trend', label: 'Balance Trend' },
    { id: 'structure', label: 'Expense Structure' },
    { id: 'cashflow', label: 'Cash Flow' },
  ];

  return (
    <div className="win-window" style={{ padding: 0 }}>
      {/* Title bar */}
      <div className="win-titlebar">
        <span style={{ fontSize: 10 }}>&#128200;</span>
        <span>Analytics Overview - Microsoft Finance</span>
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

      {/* Tab strip */}
      <div className="win-tabs" style={{ padding: '0 8px', background: '#D4D0C8' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`win-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Chart content */}
      <div
        style={{
          background: '#FFFFFF',
          border: '2px solid #808080',
          borderTop: 'none',
          margin: '0 8px',
          padding: '8px',
        }}
      >
        {/* Legend */}
        {activeTab !== 'structure' && (
          <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
            {[
              { color: WIN2K_COLORS.income, label: 'Income' },
              { color: WIN2K_COLORS.expense, label: 'Expenses' },
              ...(activeTab === 'trend' ? [{ color: WIN2K_COLORS.balance, label: 'Balance' }] : []),
            ].map((l) => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10 }}>
                <span style={{ width: 14, height: 3, background: l.color, display: 'inline-block' }} />
                <span style={{ fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif' }}>{l.label}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'trend' && <BalanceTrendChart />}
        {activeTab === 'structure' && <ExpenseStructureChart />}
        {activeTab === 'cashflow' && <CashFlowChart />}
      </div>

      {/* Status bar */}
      <div className="win-statusbar" style={{ marginTop: 2 }}>
        <div className="win-statusbar-pane" style={{ flex: 1, fontSize: 10 }}>
          Chart data updated in real-time
        </div>
        <div className="win-statusbar-pane" style={{ fontSize: 10 }}>
          {activeTab.toUpperCase()} VIEW
        </div>
      </div>
    </div>
  );
}
