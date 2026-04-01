import { useState } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown,
  MoreHorizontal,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFinanceStore } from '@/store/useFinanceStore';
import type { Transaction, TransactionType, TransactionCategory } from '@/types';
import type { FilterState } from '@/types';
import { formatCurrency, formatDate, getCategoryLabel, getCategoryColor } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { AddTransactionForm } from './AddTransactionForm';

const categoryOptions: { value: TransactionCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'salary', label: 'Salary' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'investment', label: 'Investment' },
  { value: 'food', label: 'Food & Dining' },
  { value: 'transport', label: 'Transportation' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'utilities', label: 'Utilities' },
  { value: 'health', label: 'Health' },
  { value: 'education', label: 'Education' },
  { value: 'other', label: 'Other' },
];

const dateRangeOptions = [
  { value: 'all', label: 'All Time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'year', label: 'This Year' },
];

export function TransactionTable() {
  const { 
    getFilteredTransactions, 
    filters, 
    setFilter, 
    resetFilters,
    currentRole,
    deleteTransaction,
    isDarkMode 
  } = useFinanceStore();
  
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  
  const transactions = getFilteredTransactions();
  const isAdmin = currentRole === 'admin';

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-rose-500" />;
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    const styles = {
      completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
      pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
      failed: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400',
    };
    
    return (
      <Badge variant="secondary" className={cn('capitalize text-xs', styles[status])}>
        {status}
      </Badge>
    );
  };

  const SortButton = ({ column }: { column: 'date' | 'amount' | 'title' }) => {
    const isActive = filters.sortBy === column;
    const isAsc = filters.sortOrder === 'asc';
    
    return (
      <button
        onClick={() => {
          if (isActive) {
            setFilter('sortOrder', isAsc ? 'desc' : 'asc');
          } else {
            setFilter('sortBy', column);
            setFilter('sortOrder', 'desc');
          }
        }}
        className={cn(
          'flex items-center gap-1 text-xs font-medium transition-colors',
          isActive 
            ? 'text-indigo-500' 
            : isDarkMode ? 'text-slate-400 hover:text-slate-300' : 'text-slate-500 hover:text-slate-700'
        )}
      >
        {column === 'date' && 'Date'}
        {column === 'amount' && 'Amount'}
        {column === 'title' && 'Title'}
        {isActive ? (
          isAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />
        ) : (
          <ArrowUpDown className="w-3 h-3" />
        )}
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className={cn(
        'rounded-2xl p-4 border',
        isDarkMode 
          ? 'bg-slate-800/50 border-slate-700/50' 
          : 'bg-white border-slate-200/50'
      )}>
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
              className={cn(
                'pl-10 rounded-xl',
                isDarkMode 
                  ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-500' 
                  : 'bg-slate-100 border-transparent text-slate-900 placeholder:text-slate-400'
              )}
            />
          </div>
          
          {/* Filter Controls */}
          <div className="flex flex-wrap gap-2">
            {/* Type Filter */}
            <Select 
              value={filters.type} 
              onValueChange={(value) => setFilter('type', value as TransactionType | 'all')}
            >
              <SelectTrigger className={cn(
                'w-[130px] rounded-xl',
                isDarkMode 
                  ? 'bg-slate-700 border-slate-600 text-white' 
                  : 'bg-slate-100 border-transparent text-slate-900'
              )}>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Category Filter */}
            <Select 
              value={filters.category} 
              onValueChange={(value) => setFilter('category', value as TransactionCategory | 'all')}
            >
              <SelectTrigger className={cn(
                'w-[150px] rounded-xl',
                isDarkMode 
                  ? 'bg-slate-700 border-slate-600 text-white' 
                  : 'bg-slate-100 border-transparent text-slate-900'
              )}>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}>
                {categoryOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Date Range Filter */}
            <Select 
              value={filters.dateRange} 
              onValueChange={(value) => setFilter('dateRange', value as FilterState['dateRange'])}
            >
              <SelectTrigger className={cn(
                'w-[140px] rounded-xl',
                isDarkMode 
                  ? 'bg-slate-700 border-slate-600 text-white' 
                  : 'bg-slate-100 border-transparent text-slate-900'
              )}>
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}>
                {dateRangeOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Reset Filters */}
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className={cn(
                'rounded-xl',
                isDarkMode 
                  ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-700' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200'
              )}
            >
              <Filter className="w-4 h-4 mr-1" />
              Reset
            </Button>
            
            {/* Add Transaction (Admin Only) */}
            {isAdmin && (
              <Button
                onClick={() => setShowAddDialog(true)}
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white hover:opacity-90"
              >
                + Add Transaction
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={cn(
        'rounded-2xl border overflow-hidden',
        isDarkMode 
          ? 'bg-slate-800/50 border-slate-700/50' 
          : 'bg-white border-slate-200/50'
      )}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={cn(
                'border-b',
                isDarkMode ? 'border-slate-700' : 'border-slate-200'
              )}>
                <th className="text-left p-4">
                  <SortButton column="title" />
                </th>
                <th className="text-left p-4">
                  <span className={cn(
                    'text-xs font-medium',
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  )}>
                    Category
                  </span>
                </th>
                <th className="text-left p-4">
                  <SortButton column="date" />
                </th>
                <th className="text-left p-4">
                  <SortButton column="amount" />
                </th>
                <th className="text-left p-4">
                  <span className={cn(
                    'text-xs font-medium',
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  )}>
                    Status
                  </span>
                </th>
                {isAdmin && (
                  <th className="text-left p-4">
                    <span className={cn(
                      'text-xs font-medium',
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    )}>
                      Actions
                    </span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td 
                    colSpan={isAdmin ? 6 : 5} 
                    className="p-12 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className={cn(
                        'w-16 h-16 rounded-full flex items-center justify-center',
                        isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                      )}>
                        <Search className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className={cn(
                        'text-lg font-medium',
                        isDarkMode ? 'text-slate-300' : 'text-slate-600'
                      )}>
                        No transactions found
                      </p>
                      <p className={cn(
                        'text-sm',
                        isDarkMode ? 'text-slate-500' : 'text-slate-400'
                      )}>
                        Try adjusting your filters or search query
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                transactions.map((transaction, index) => (
                  <tr
                    key={transaction.id}
                    className={cn(
                      'group transition-colors',
                      isDarkMode 
                        ? 'hover:bg-slate-700/50' 
                        : 'hover:bg-slate-50',
                      index !== transactions.length - 1 && cn(
                        'border-b',
                        isDarkMode ? 'border-slate-700/50' : 'border-slate-100'
                      )
                    )}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 ring-2 ring-transparent group-hover:ring-indigo-500/30 transition-all">
                          <AvatarImage src={transaction.avatar} />
                          <AvatarFallback className={cn(
                            'text-sm font-medium',
                            transaction.type === 'income' 
                              ? 'bg-emerald-100 text-emerald-700' 
                              : 'bg-rose-100 text-rose-700'
                          )}>
                            {transaction.title.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className={cn(
                            'font-medium text-sm',
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          )}>
                            {transaction.title}
                          </p>
                          <p className={cn(
                            'text-xs',
                            isDarkMode ? 'text-slate-500' : 'text-slate-400'
                          )}>
                            {transaction.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge 
                        variant="secondary" 
                        className="text-xs"
                        style={{ 
                          backgroundColor: `${getCategoryColor(transaction.category)}20`,
                          color: getCategoryColor(transaction.category)
                        }}
                      >
                        {getCategoryLabel(transaction.category)}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <span className={cn(
                        'text-sm',
                        isDarkMode ? 'text-slate-300' : 'text-slate-600'
                      )}>
                        {formatDate(transaction.date)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={cn(
                        'font-semibold text-sm',
                        transaction.type === 'income' 
                          ? 'text-emerald-500' 
                          : 'text-rose-500'
                      )}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(transaction.status)}
                        {getStatusBadge(transaction.status)}
                      </div>
                    </td>
                    {isAdmin && (
                      <td className="p-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className={cn(
                                'rounded-lg opacity-0 group-hover:opacity-100 transition-opacity',
                                isDarkMode 
                                  ? 'hover:bg-slate-600 text-slate-400' 
                                  : 'hover:bg-slate-200 text-slate-500'
                              )}
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent 
                            align="end"
                            className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}
                          >
                            <DropdownMenuItem 
                              onClick={() => setEditingTransaction(transaction)}
                              className="gap-2 cursor-pointer"
                            >
                              <Edit2 className="w-4 h-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => deleteTransaction(transaction.id)}
                              className="gap-2 cursor-pointer text-rose-500"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className={cn(
          'rounded-2xl max-w-lg',
          isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white'
        )}>
          <DialogHeader>
            <DialogTitle className={isDarkMode ? 'text-white' : ''}>
              Add New Transaction
            </DialogTitle>
            <DialogDescription className={isDarkMode ? 'text-slate-400' : ''}>
              Enter the details of your new transaction below.
            </DialogDescription>
          </DialogHeader>
          <AddTransactionForm onClose={() => setShowAddDialog(false)} />
        </DialogContent>
      </Dialog>

      {/* Edit Transaction Dialog */}
      <Dialog open={!!editingTransaction} onOpenChange={() => setEditingTransaction(null)}>
        <DialogContent className={cn(
          'rounded-2xl max-w-lg',
          isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white'
        )}>
          <DialogHeader>
            <DialogTitle className={isDarkMode ? 'text-white' : ''}>
              Edit Transaction
            </DialogTitle>
            <DialogDescription className={isDarkMode ? 'text-slate-400' : ''}>
              Update the transaction details below.
            </DialogDescription>
          </DialogHeader>
          {editingTransaction && (
            <AddTransactionForm 
              transaction={editingTransaction} 
              onClose={() => setEditingTransaction(null)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
