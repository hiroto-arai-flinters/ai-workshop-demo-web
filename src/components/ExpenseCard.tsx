import React from 'react';
import { Expense, categoryNames, roleNames, statusNames } from '../api/expenses';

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
      <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
        進捗: {expense.currentStage}/{expense.totalStages}
        {expense.nextApproverRole && ` ・次承認者: ${roleNames[expense.nextApproverRole]}`}
      </div>
    </div>
  );
};

export default ExpenseCard;
