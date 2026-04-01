export type FilterState = {
  search: string;
  type: 'income' | 'expense' | 'all';
  category: TransactionCategory | 'all';
  dateRange: 'all' | 'today' | 'week' | 'month' | 'year';
  sortBy: 'date' | 'amount' | 'title';
  sortOrder: 'asc' | 'desc';
};

export type UserRole = 'viewer' | 'admin';

export type TransactionType = 'income' | 'expense';

export type TransactionCategory = 
  | 'salary' 
  | 'freelance' 
  | 'investment' 
  | 'food' 
  | 'transport' 
  | 'shopping' 
  | 'entertainment' 
  | 'utilities' 
  | 'health' 
  | 'education' 
  | 'other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  avatar?: string;
  description?: string;
}

export interface BalanceSummary {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  incomeChange: number;
  expenseChange: number;
}

export interface MonthlyData {
  month: string;
  income: number;
  expense: number;
  balance: number;
}

export interface CategoryData {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  color: string;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'warning' | 'success';
  icon: string;
}
