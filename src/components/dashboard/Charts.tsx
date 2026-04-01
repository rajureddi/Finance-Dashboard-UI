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
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency, getCategoryLabel } from '@/lib/mockData';

export function BalanceTrendChart() {
  const { getMonthlyData, isDarkMode } = useFinanceStore();
  const [data, setData] = useState(getMonthlyData());

  useEffect(() => {
    setData(getMonthlyData());
  }, [getMonthlyData]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={cn(
          'p-4 rounded-xl border shadow-lg',
          isDarkMode 
            ? 'bg-slate-900 border-slate-700' 
            : 'bg-white border-slate-200'
        )}>
          <p className={cn(
            'font-semibold mb-2',
            isDarkMode ? 'text-white' : 'text-slate-900'
          )}>
            {label}
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm flex items-center gap-2">
              <span 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                {entry.name}: {formatCurrency(entry.value)}
              </span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={isDarkMode ? '#334155' : '#e2e8f0'} 
            vertical={false}
          />
          <XAxis 
            dataKey="month" 
            stroke={isDarkMode ? '#64748b' : '#94a3b8'}
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke={isDarkMode ? '#64748b' : '#94a3b8'}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="income" 
            stroke="#10b981" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorIncome)" 
            name="Income"
          />
          <Area 
            type="monotone" 
            dataKey="expense" 
            stroke="#f43f5e" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorExpense)" 
            name="Expenses"
          />
          <Area 
            type="monotone" 
            dataKey="balance" 
            stroke="#6366f1" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorBalance)" 
            name="Balance"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExpenseStructureChart() {
  const { getCategoryData, isDarkMode } = useFinanceStore();
  const [data, setData] = useState(getCategoryData());

  useEffect(() => {
    setData(getCategoryData());
  }, [getCategoryData]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className={cn(
          'p-4 rounded-xl border shadow-lg',
          isDarkMode 
            ? 'bg-slate-900 border-slate-700' 
            : 'bg-white border-slate-200'
        )}>
          <p className={cn(
            'font-semibold mb-1',
            isDarkMode ? 'text-white' : 'text-slate-900'
          )}>
            {getCategoryLabel(item.category)}
          </p>
          <p className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
            {formatCurrency(item.amount)} ({item.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[350px] w-full flex items-center justify-center relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            dataKey="amount"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      
      {/* Legend */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 space-y-2 max-w-[120px]">
        {data.slice(0, 5).map((item) => (
          <div key={item.category} className="flex items-center gap-2">
            <span 
              className="w-3 h-3 rounded-full flex-shrink-0" 
              style={{ backgroundColor: item.color }}
            />
            <span className={cn(
              'text-xs truncate',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            )}>
              {getCategoryLabel(item.category)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CashFlowChart() {
  const { getMonthlyData, isDarkMode } = useFinanceStore();
  const [data, setData] = useState(getMonthlyData());

  useEffect(() => {
    setData(getMonthlyData());
  }, [getMonthlyData]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={cn(
          'p-4 rounded-xl border shadow-lg',
          isDarkMode 
            ? 'bg-slate-900 border-slate-700' 
            : 'bg-white border-slate-200'
        )}>
          <p className={cn(
            'font-semibold mb-2',
            isDarkMode ? 'text-white' : 'text-slate-900'
          )}>
            {label}
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm flex items-center gap-2">
              <span 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                {entry.name}: {formatCurrency(entry.value)}
              </span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={isDarkMode ? '#334155' : '#e2e8f0'} 
            vertical={false}
          />
          <XAxis 
            dataKey="month" 
            stroke={isDarkMode ? '#64748b' : '#94a3b8'}
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke={isDarkMode ? '#64748b' : '#94a3b8'}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="income" 
            fill="#10b981" 
            radius={[4, 4, 0, 0]}
            name="Income"
          />
          <Bar 
            dataKey="expense" 
            fill="#f43f5e" 
            radius={[4, 4, 0, 0]}
            name="Expenses"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AnalyticsSection() {
  const { isDarkMode } = useFinanceStore();

  return (
    <div className={cn(
      'rounded-3xl p-6 border transition-all duration-300',
      isDarkMode 
        ? 'bg-slate-800/50 border-slate-700/50' 
        : 'bg-white border-slate-200/50',
      'shadow-lg'
    )}>
      <Tabs defaultValue="trend" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className={cn(
            'font-semibold text-lg',
            isDarkMode ? 'text-white' : 'text-slate-900'
          )}>
            Analytics Overview
          </h3>
          <TabsList className={cn(
            'rounded-xl',
            isDarkMode 
              ? 'bg-slate-700/50' 
              : 'bg-slate-100'
          )}>
            <TabsTrigger 
              value="trend" 
              className={cn(
                'rounded-lg text-xs data-[state=active]:bg-indigo-500 data-[state=active]:text-white',
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              )}
            >
              Trend
            </TabsTrigger>
            <TabsTrigger 
              value="structure"
              className={cn(
                'rounded-lg text-xs data-[state=active]:bg-indigo-500 data-[state=active]:text-white',
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              )}
            >
              Structure
            </TabsTrigger>
            <TabsTrigger 
              value="cashflow"
              className={cn(
                'rounded-lg text-xs data-[state=active]:bg-indigo-500 data-[state=active]:text-white',
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              )}
            >
              Cash Flow
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="trend" className="mt-0">
          <BalanceTrendChart />
        </TabsContent>
        
        <TabsContent value="structure" className="mt-0">
          <ExpenseStructureChart />
        </TabsContent>
        
        <TabsContent value="cashflow" className="mt-0">
          <CashFlowChart />
        </TabsContent>
      </Tabs>
    </div>
  );
}
