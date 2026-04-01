import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  Transaction, 
  UserRole, 
  FilterState, 
  BalanceSummary, 
  MonthlyData, 
  CategoryData
} from '@/types';
import { generateMockTransactions, generateMonthlyData, generateCategoryData } from '@/lib/mockData';

interface FinanceState {
  // User Role
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  
  // Transactions
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  
  // Filters
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  
  // Dark Mode
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  
  // Computed
  getFilteredTransactions: () => Transaction[];
  getBalanceSummary: () => BalanceSummary;
  getMonthlyData: () => MonthlyData[];
  getCategoryData: () => CategoryData[];
  getInsights: () => { highestSpending: CategoryData | null; monthlyComparison: number; savingsRate: number };
}

const initialFilters: FilterState = {
  search: '',
  type: 'all',
  category: 'all',
  dateRange: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      // Initial State
      currentRole: 'viewer',
      transactions: generateMockTransactions(25),
      filters: initialFilters,
      isDarkMode: false,
      
      // Actions
      setRole: (role) => set({ currentRole: role }),
      
      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Math.random().toString(36).substr(2, 9),
        };
        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        }));
      },
      
      updateTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        }));
      },
      
      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },
      
      setFilter: (key, value) => {
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        }));
      },
      
      resetFilters: () => set({ filters: initialFilters }),
      
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      
      // Computed
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];
        
        // Search filter
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.title.toLowerCase().includes(searchLower) ||
              t.category.toLowerCase().includes(searchLower)
          );
        }
        
        // Type filter
        if (filters.type !== 'all') {
          filtered = filtered.filter((t) => t.type === filters.type);
        }
        
        // Category filter
        if (filters.category !== 'all') {
          filtered = filtered.filter((t) => t.category === filters.category);
        }
        
        // Date range filter
        if (filters.dateRange !== 'all') {
          const now = new Date();
          filtered = filtered.filter((t) => {
            const transactionDate = new Date(t.date);
            switch (filters.dateRange) {
              case 'today':
                return transactionDate.toDateString() === now.toDateString();
              case 'week':
                const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                return transactionDate >= weekAgo;
              case 'month':
                return (
                  transactionDate.getMonth() === now.getMonth() &&
                  transactionDate.getFullYear() === now.getFullYear()
                );
              case 'year':
                return transactionDate.getFullYear() === now.getFullYear();
              default:
                return true;
            }
          });
        }
        
        // Sorting
        filtered.sort((a, b) => {
          let comparison = 0;
          switch (filters.sortBy) {
            case 'date':
              comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
              break;
            case 'amount':
              comparison = a.amount - b.amount;
              break;
            case 'title':
              comparison = a.title.localeCompare(b.title);
              break;
          }
          return filters.sortOrder === 'asc' ? comparison : -comparison;
        });
        
        return filtered;
      },
      
      getBalanceSummary: () => {
        const { transactions } = get();
        const totalIncome = transactions
          .filter((t) => t.type === 'income' && t.status === 'completed')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpense = transactions
          .filter((t) => t.type === 'expense' && t.status === 'completed')
          .reduce((sum, t) => sum + t.amount, 0);
        
        return {
          totalBalance: totalIncome - totalExpense,
          totalIncome,
          totalExpense,
          incomeChange: 12, // Mock percentage change
          expenseChange: -5,
        };
      },
      
      getMonthlyData: () => {
        const { transactions } = get();
        return generateMonthlyData(transactions);
      },
      
      getCategoryData: () => {
        const { transactions } = get();
        return generateCategoryData(transactions);
      },
      
      getInsights: () => {
        const categoryData = get().getCategoryData();
        const monthlyData = get().getMonthlyData();
        const summary = get().getBalanceSummary();
        
        const highestSpending = categoryData.length > 0 
          ? categoryData.reduce((max, cat) => cat.amount > max.amount ? cat : max)
          : null;
        
        const currentMonth = monthlyData[monthlyData.length - 1];
        const previousMonth = monthlyData[monthlyData.length - 2];
        const monthlyComparison = previousMonth 
          ? ((currentMonth?.expense || 0) - (previousMonth?.expense || 0)) / (previousMonth?.expense || 1) * 100
          : 0;
        
        const savingsRate = summary.totalIncome > 0 
          ? ((summary.totalIncome - summary.totalExpense) / summary.totalIncome) * 100 
          : 0;
        
        return { highestSpending, monthlyComparison, savingsRate };
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({ 
        transactions: state.transactions, 
        isDarkMode: state.isDarkMode,
        currentRole: state.currentRole 
      }),
    }
  )
);
