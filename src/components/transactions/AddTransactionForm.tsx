import { useState } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';
import type { Transaction, TransactionType, TransactionCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface AddTransactionFormProps {
  transaction?: Transaction;
  onClose: () => void;
}

const categories: TransactionCategory[] = [
  'salary', 'freelance', 'investment',
  'food', 'transport', 'shopping', 'entertainment',
  'utilities', 'health', 'education', 'other'
];

export function AddTransactionForm({ transaction, onClose }: AddTransactionFormProps) {
  const { addTransaction, updateTransaction, isDarkMode } = useFinanceStore();
  const isEditing = !!transaction;

  const [formData, setFormData] = useState({
    title: transaction?.title || '',
    amount: transaction?.amount?.toString() || '',
    type: transaction?.type || 'expense' as TransactionType,
    category: transaction?.category || 'food' as TransactionCategory,
    date: transaction?.date || new Date().toISOString().split('T')[0],
    status: transaction?.status || 'completed' as Transaction['status'],
    description: transaction?.description || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      ...formData,
      amount: parseFloat(formData.amount),
      avatar: `https://images.unsplash.com/photo-${Math.random().toString(36).substr(2, 10)}?w=100&h=100&fit=crop&crop=face`,
    };

    if (isEditing && transaction) {
      updateTransaction(transaction.id, data);
    } else {
      addTransaction(data);
    }
    
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className={isDarkMode ? 'text-slate-300' : ''}>Type</Label>
          <Select 
            value={formData.type} 
            onValueChange={(value) => setFormData({ ...formData, type: value as TransactionType })}
          >
            <SelectTrigger className={cn(
              'rounded-xl',
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-white' 
                : 'bg-slate-100 border-transparent'
            )}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label className={isDarkMode ? 'text-slate-300' : ''}>Status</Label>
          <Select 
            value={formData.status} 
            onValueChange={(value) => setFormData({ ...formData, status: value as Transaction['status'] })}
          >
            <SelectTrigger className={cn(
              'rounded-xl',
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-white' 
                : 'bg-slate-100 border-transparent'
            )}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label className={isDarkMode ? 'text-slate-300' : ''}>Title</Label>
        <Input
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="e.g., Grocery Shopping"
          className={cn(
            'rounded-xl',
            isDarkMode 
              ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500' 
              : 'bg-slate-100 border-transparent'
          )}
        />
      </div>

      <div className="space-y-2">
        <Label className={isDarkMode ? 'text-slate-300' : ''}>Description</Label>
        <Input
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Optional description"
          className={cn(
            'rounded-xl',
            isDarkMode 
              ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500' 
              : 'bg-slate-100 border-transparent'
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className={isDarkMode ? 'text-slate-300' : ''}>Amount</Label>
          <Input
            required
            type="number"
            min="0"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="0.00"
            className={cn(
              'rounded-xl',
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500' 
                : 'bg-slate-100 border-transparent'
            )}
          />
        </div>
        
        <div className="space-y-2">
          <Label className={isDarkMode ? 'text-slate-300' : ''}>Date</Label>
          <Input
            required
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className={cn(
              'rounded-xl',
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-white' 
                : 'bg-slate-100 border-transparent'
            )}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className={isDarkMode ? 'text-slate-300' : ''}>Category</Label>
        <Select 
          value={formData.category} 
          onValueChange={(value) => setFormData({ ...formData, category: value as TransactionCategory })}
        >
          <SelectTrigger className={cn(
            'rounded-xl',
            isDarkMode 
              ? 'bg-slate-800 border-slate-700 text-white' 
              : 'bg-slate-100 border-transparent'
          )}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className={isDarkMode ? 'bg-slate-800 border-slate-700' : ''}>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} className="capitalize">
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className={cn(
            'flex-1 rounded-xl',
            isDarkMode 
              ? 'border-slate-700 text-slate-300 hover:bg-slate-800' 
              : ''
          )}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white hover:opacity-90"
        >
          {isEditing ? 'Update' : 'Add'} Transaction
        </Button>
      </div>
    </form>
  );
}
