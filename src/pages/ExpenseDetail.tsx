import React from 'react';
import { StatusBadge } from '../components/StatusBadge';

/**
 * 経費申請詳細画面（既存実装）
 */
export function ExpenseDetail({ expense }) {
  return (
    <div>
      <h1>経費申請詳細</h1>
      <div>
        <p>金額: {expense.amount}円</p>
        <p>カテゴリ: {expense.category}</p>
        <p>説明: {expense.description}</p>
        <StatusBadge status={expense.status} />
      </div>

      {/* 既存の一段階承認ボタン */}
      {expense.status === 'pending' && (
        <div>
          <button onClick={() => handleApprove(expense.id)}>
            承認する
          </button>
          <button onClick={() => handleReject(expense.id)}>
            却下する
          </button>
        </div>
      )}
    </div>
  );
}
