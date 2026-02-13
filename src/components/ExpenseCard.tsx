import React from 'react';
import { Expense, categoryNames, statusNames } from '../api/expenses';

interface ExpenseCardProps {
  expense: Expense;
  onClick: (expense: Expense) => void;
}

const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, onClick }) => {
  return (
    <div className="expense-card" onClick={() => onClick(expense)}>
      <div className="expense-header">
        <div className="expense-amount">¥{expense.amount.toLocaleString()}</div>
        <span className={`status-badge status-${expense.status}`}>
          {statusNames[expense.status]}
        </span>
      </div>
      <div className="expense-description">{expense.description}</div>
      <span className="expense-category">{categoryNames[expense.category]}</span>
    </div>
  );
};

export default ExpenseCard;
