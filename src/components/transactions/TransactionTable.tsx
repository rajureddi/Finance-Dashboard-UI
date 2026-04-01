import { useState } from 'react';
import { 
  ArrowUp, 
  ArrowDown,
  ArrowUpDown,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
} from 'lucide-react';
import { useFinanceStore } from '@/store/useFinanceStore';
import type { Transaction, TransactionType, TransactionCategory } from '@/types';
import type { FilterState } from '@/types';
import { formatCurrency, formatDate, getCategoryLabel } from '@/lib/mockData';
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
  } = useFinanceStore();
  
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState<string | null>(null);
  
  const transactions = getFilteredTransactions();
  const isAdmin = currentRole === 'admin';

  const getStatusBadge = (status: Transaction['status']) => {
    if (status === 'completed') return <span className="win-badge-green">Completed</span>;
    if (status === 'pending') return <span className="win-badge-yellow">Pending</span>;
    return <span className="win-badge-red">Failed</span>;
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
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
          fontSize: 11,
          fontWeight: 'bold',
          color: '#000000',
          padding: 0,
        }}
      >
        {column === 'date' && 'Date'}
        {column === 'amount' && 'Amount'}
        {column === 'title' && 'Title'}
        {isActive ? (
          isAsc ? <ArrowUp style={{ width: 10, height: 10 }} /> : <ArrowDown style={{ width: 10, height: 10 }} />
        ) : (
          <ArrowUpDown style={{ width: 10, height: 10, color: '#808080' }} />
        )}
      </button>
    );
  };

  return (
    <div>
      {/* Filter toolbar - Win2k style panel */}
      <div className="win-window" style={{ padding: 0, marginBottom: 8 }}>
        <div className="win-titlebar" style={{ fontSize: 11 }}>
          <span style={{ fontSize: 10 }}>&#128269;</span>
          <span>Filter Transactions</span>
        </div>
        <div style={{ padding: '6px 8px', background: '#D4D0C8' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            {/* Search */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, minWidth: 160 }}>
              <label style={{ fontSize: 11, whiteSpace: 'nowrap', fontWeight: 'bold' }}>Search:</label>
              <input
                className="win-input"
                style={{ height: 22, flex: 1 }}
                type="text"
                placeholder="Search transactions..."
                value={filters.search}
                onChange={(e) => setFilter('search', e.target.value)}
              />
              <button
                className="win-btn"
                style={{ minWidth: 'auto', padding: '2px 6px', height: 22 }}
              >
                <Search style={{ width: 10, height: 10 }} />
              </button>
            </div>

            {/* Type filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <label style={{ fontSize: 11, fontWeight: 'bold', whiteSpace: 'nowrap' }}>Type:</label>
              <select
                className="win-select"
                style={{ height: 22 }}
                value={filters.type}
                onChange={(e) => setFilter('type', e.target.value as TransactionType | 'all')}
              >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Category filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <label style={{ fontSize: 11, fontWeight: 'bold', whiteSpace: 'nowrap' }}>Category:</label>
              <select
                className="win-select"
                style={{ height: 22 }}
                value={filters.category}
                onChange={(e) => setFilter('category', e.target.value as TransactionCategory | 'all')}
              >
                {categoryOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Date range */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <label style={{ fontSize: 11, fontWeight: 'bold', whiteSpace: 'nowrap' }}>Date:</label>
              <select
                className="win-select"
                style={{ height: 22 }}
                value={filters.dateRange}
                onChange={(e) => setFilter('dateRange', e.target.value as FilterState['dateRange'])}
              >
                {dateRangeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Reset */}
            <button className="win-btn" style={{ height: 22, padding: '2px 10px' }} onClick={resetFilters}>
              Reset Filters
            </button>

            {/* Add Transaction (Admin) */}
            {isAdmin && (
              <button
                className="win-btn win-btn-primary"
                style={{ height: 22, padding: '2px 10px' }}
                onClick={() => setShowAddDialog(true)}
              >
                + New Transaction
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div style={{ fontSize: 11, marginBottom: 4, color: '#000000' }}>
        {transactions.length} item(s) found
      </div>

      {/* Table - Win2k ListView style */}
      <div className="win-window" style={{ padding: 0 }}>
        <div className="win-titlebar">
          <span style={{ fontSize: 10 }}>&#128200;</span>
          <span>Transactions</span>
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

        <div style={{ background: '#FFFFFF', overflowX: 'auto' }}>
          <table className="win-table" style={{ background: '#FFFFFF' }}>
            <thead>
              <tr>
                <th style={{ width: 24, textAlign: 'center' }}>#</th>
                <th><SortButton column="title" /></th>
                <th>Category</th>
                <th><SortButton column="date" /></th>
                <th><SortButton column="amount" /></th>
                <th>Type</th>
                <th>Status</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 8 : 7}
                    style={{ textAlign: 'center', padding: '24px', color: '#444444' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <Search style={{ width: 24, height: 24, color: '#808080' }} />
                      <div style={{ fontSize: 13, fontWeight: 'bold' }}>No transactions found</div>
                      <div style={{ fontSize: 11 }}>Try adjusting your filters or search query</div>
                    </div>
                  </td>
                </tr>
              ) : (
                transactions.map((transaction, index) => {
                  const isSelected = selectedRow === transaction.id;
                  return (
                    <tr
                      key={transaction.id}
                      onClick={() => setSelectedRow(isSelected ? null : transaction.id)}
                      style={{
                        background: isSelected ? '#0A246A' : index % 2 === 0 ? '#FFFFFF' : '#F5F5F5',
                        color: isSelected ? '#FFFFFF' : '#000000',
                        cursor: 'default',
                      }}
                    >
                      <td style={{ textAlign: 'center', fontSize: 10, color: isSelected ? '#CCCCCC' : '#808080' }}>
                        {index + 1}
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 'bold', fontSize: 11 }}>{transaction.title}</span>
                          <span style={{ fontSize: 10, color: isSelected ? '#CCCCCC' : '#666666' }}>{transaction.description}</span>
                        </div>
                      </td>
                      <td>
                        <span
                          style={{
                            fontSize: 10,
                            padding: '1px 4px',
                            background: isSelected ? 'rgba(255,255,255,0.2)' : '#D4D0C8',
                            border: isSelected ? '1px solid rgba(255,255,255,0.4)' : '1px solid #808080',
                          }}
                        >
                          {getCategoryLabel(transaction.category)}
                        </span>
                      </td>
                      <td style={{ fontSize: 11 }}>{formatDate(transaction.date)}</td>
                      <td>
                        <span
                          className={isSelected ? '' : transaction.type === 'income' ? 'win-income' : 'win-expense'}
                          style={{ fontSize: 11, color: isSelected ? '#FFFFFF' : undefined }}
                        >
                          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            fontSize: 10,
                            padding: '1px 4px',
                            background: isSelected ? 'rgba(255,255,255,0.2)' : transaction.type === 'income' ? '#E0F0E0' : '#F0E0E0',
                            border: `1px solid ${isSelected ? 'rgba(255,255,255,0.4)' : transaction.type === 'income' ? '#008000' : '#C00000'}`,
                            color: isSelected ? '#FFFFFF' : transaction.type === 'income' ? '#006000' : '#800000',
                            textTransform: 'capitalize',
                          }}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td>
                        {isSelected ? (
                          <span style={{ fontSize: 10, color: '#CCCCCC', textTransform: 'capitalize' }}>
                            {transaction.status}
                          </span>
                        ) : (
                          getStatusBadge(transaction.status)
                        )}
                      </td>
                      {isAdmin && (
                        <td>
                          <div style={{ display: 'flex', gap: 2 }}>
                            <button
                              className="win-btn"
                              style={{ minWidth: 'auto', padding: '1px 4px', height: 18, fontSize: 10 }}
                              onClick={(e) => { e.stopPropagation(); setEditingTransaction(transaction); }}
                              title="Edit"
                            >
                              <Edit2 style={{ width: 10, height: 10 }} />
                            </button>
                            <button
                              className="win-btn"
                              style={{ minWidth: 'auto', padding: '1px 4px', height: 18, fontSize: 10, color: '#C00000' }}
                              onClick={(e) => { e.stopPropagation(); deleteTransaction(transaction.id); }}
                              title="Delete"
                            >
                              <Trash2 style={{ width: 10, height: 10 }} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Status bar */}
        <div className="win-statusbar">
          <div className="win-statusbar-pane" style={{ flex: 1, fontSize: 10 }}>
            {transactions.length} object(s)
          </div>
          {selectedRow && (
            <div className="win-statusbar-pane" style={{ fontSize: 10 }}>
              1 item selected
            </div>
          )}
          <div className="win-statusbar-pane" style={{ fontSize: 10 }}>
            Details View
          </div>
        </div>
      </div>

      {/* Add Transaction Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent style={{ background: '#D4D0C8', border: '2px solid #808080', borderTopColor: '#FFFFFF', borderLeftColor: '#FFFFFF', borderRadius: 0, padding: 0, maxWidth: 480 }}>
          <DialogHeader style={{ background: 'linear-gradient(to right, #000080, #1084D0)', padding: '4px 8px', margin: 0 }}>
            <DialogTitle style={{ color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' }}>
              Add New Transaction
            </DialogTitle>
            <DialogDescription style={{ color: '#AAAAFF', fontSize: 10, margin: 0 }}>
              Enter the details of your new transaction below.
            </DialogDescription>
          </DialogHeader>
          <div style={{ padding: 12 }}>
            <AddTransactionForm onClose={() => setShowAddDialog(false)} />
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Transaction Dialog */}
      <Dialog open={!!editingTransaction} onOpenChange={() => setEditingTransaction(null)}>
        <DialogContent style={{ background: '#D4D0C8', border: '2px solid #808080', borderTopColor: '#FFFFFF', borderLeftColor: '#FFFFFF', borderRadius: 0, padding: 0, maxWidth: 480 }}>
          <DialogHeader style={{ background: 'linear-gradient(to right, #000080, #1084D0)', padding: '4px 8px', margin: 0 }}>
            <DialogTitle style={{ color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' }}>
              Edit Transaction
            </DialogTitle>
            <DialogDescription style={{ color: '#AAAAFF', fontSize: 10, margin: 0 }}>
              Update the transaction details below.
            </DialogDescription>
          </DialogHeader>
          <div style={{ padding: 12 }}>
            {editingTransaction && (
              <AddTransactionForm 
                transaction={editingTransaction} 
                onClose={() => setEditingTransaction(null)} 
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
