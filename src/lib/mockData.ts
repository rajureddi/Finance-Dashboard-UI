import type { Transaction, MonthlyData, CategoryData, TransactionCategory } from '@/types';

const categoryColors: Record<TransactionCategory, string> = {
  salary: '#22c55e',
  freelance: '#14b8a6',
  investment: '#6366f1',
  food: '#f59e0b',
  transport: '#3b82f6',
  shopping: '#ec4899',
  entertainment: '#8b5cf6',
  utilities: '#64748b',
  health: '#ef4444',
  education: '#06b6d4',
  other: '#94a3b8',
};

const categoryLabels: Record<TransactionCategory, string> = {
  salary: 'Salary',
  freelance: 'Freelance',
  investment: 'Investment',
  food: 'Food & Dining',
  transport: 'Transportation',
  shopping: 'Shopping',
  entertainment: 'Entertainment',
  utilities: 'Utilities',
  health: 'Health & Medical',
  education: 'Education',
  other: 'Other',
};

const incomeCategories: TransactionCategory[] = ['salary', 'freelance', 'investment'];
const expenseCategories: TransactionCategory[] = ['food', 'transport', 'shopping', 'entertainment', 'utilities', 'health', 'education', 'other'];

const transactionTitles: Record<TransactionCategory, string[]> = {
  salary: ['Monthly Salary', 'Bonus Payment', 'Commission'],
  freelance: ['Web Design Project', 'Consulting Fee', 'Freelance Writing', 'UI Design'],
  investment: ['Stock Dividend', 'Crypto Return', 'Interest Earned'],
  food: ['Grocery Shopping', 'Restaurant Dinner', 'Coffee Shop', 'Food Delivery'],
  transport: ['Uber Ride', 'Gas Station', 'Public Transit', 'Car Maintenance'],
  shopping: ['Amazon Purchase', 'Clothing Store', 'Electronics', 'Home Decor'],
  entertainment: ['Movie Tickets', 'Streaming Service', 'Concert', 'Game Purchase'],
  utilities: ['Electric Bill', 'Internet Bill', 'Phone Bill', 'Water Bill'],
  health: ['Doctor Visit', 'Pharmacy', 'Gym Membership', 'Health Insurance'],
  education: ['Online Course', 'Books', 'Workshop Fee', 'Subscription'],
  other: ['Miscellaneous', 'Gift', 'Donation', 'Unknown'],
};

const avatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&crop=face',
];

export function generateMockTransactions(count: number = 25): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const isIncome = Math.random() > 0.6;
    const type = isIncome ? 'income' : 'expense';
    const categories = isIncome ? incomeCategories : expenseCategories;
    const category = categories[Math.floor(Math.random() * categories.length)];
    const titles = transactionTitles[category];
    const title = titles[Math.floor(Math.random() * titles.length)];
    
    const date = new Date(now);
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));
    
    const amount = isIncome 
      ? Math.floor(Math.random() * 5000) + 1000
      : Math.floor(Math.random() * 500) + 20;
    
    const statusRandom = Math.random();
    const status = statusRandom > 0.9 ? 'pending' : statusRandom > 0.95 ? 'failed' : 'completed';
    
    transactions.push({
      id: Math.random().toString(36).substr(2, 9),
      title,
      amount,
      type,
      category,
      date: date.toISOString().split('T')[0],
      status,
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      description: `${title} - ${categoryLabels[category]}`,
    });
  }
  
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function generateMonthlyData(transactions: Transaction[]): MonthlyData[] {
  const months: MonthlyData[] = [];
  const now = new Date();
  
  for (let i = 5; i >= 0; i--) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = monthDate.toLocaleString('default', { month: 'short' });
    
    const monthTransactions = transactions.filter((t) => {
      const tDate = new Date(t.date);
      return (
        tDate.getMonth() === monthDate.getMonth() &&
        tDate.getFullYear() === monthDate.getFullYear() &&
        t.status === 'completed'
      );
    });
    
    const income = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    months.push({
      month: monthName,
      income,
      expense,
      balance: income - expense,
    });
  }
  
  return months;
}

export function generateCategoryData(transactions: Transaction[]): CategoryData[] {
  const expenseTransactions = transactions.filter((t) => t.type === 'expense' && t.status === 'completed');
  const totalExpense = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
  
  const categoryMap = new Map<TransactionCategory, number>();
  
  expenseTransactions.forEach((t) => {
    const current = categoryMap.get(t.category) || 0;
    categoryMap.set(t.category, current + t.amount);
  });
  
  const categoryData: CategoryData[] = Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0,
      color: categoryColors[category],
    }))
    .sort((a, b) => b.amount - a.amount);
  
  return categoryData;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getCategoryLabel(category: TransactionCategory): string {
  return categoryLabels[category];
}

export function getCategoryColor(category: TransactionCategory): string {
  return categoryColors[category];
}
