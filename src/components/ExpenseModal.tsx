import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Expense, categoryNames, statusNames, roleNames, approveExpense, rejectExpense } from '../api/expenses';

interface ExpenseModalProps {
  expense: Expense;
  onClose: () => void;
  onSuccess: () => void;
}

const ExpenseModal: React.FC<ExpenseModalProps> = ({ expense, onClose, onSuccess }) => {
  const { currentUser } = useAuth();
  const [processing, setProcessing] = useState(false);

  const handleApprove = async () => {
    if (!currentUser) return;
    setProcessing(true);
    try {
      await approveExpense(expense.id, currentUser.id);
      alert('✅ 承認しました');
      onSuccess();
      onClose();
    } catch (error) {
      alert('エラーが発生しました');
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!currentUser) return;
    if (!confirm('本当に却下しますか？')) return;

    setProcessing(true);
    try {
      await rejectExpense(expense.id, currentUser.id);
      alert('❌ 却下しました');
      onSuccess();
      onClose();
    } catch (error) {
      alert('エラーが発生しました');
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  const isPending = expense.status === 'pending' || expense.status === 'pending_second_approval';
  const canApprove = currentUser && expense.nextApproverRole === currentUser.role;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>経費申請詳細</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>
        <div>
          <div className="detail-row">
            <div className="detail-label">申請ID</div>
            <div className="detail-value">{expense.id}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">金額</div>
            <div
              className="detail-value"
              style={{ fontSize: '28px', fontWeight: 'bold', color: '#2196F3' }}
            >
              ¥{expense.amount.toLocaleString()}
            </div>
          </div>
          <div className="detail-row">
            <div className="detail-label">カテゴリ</div>
            <div className="detail-value">{categoryNames[expense.category]}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">説明</div>
            <div className="detail-value">{expense.description}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">ステータス</div>
            <div className="detail-value">
              <span className={`status-badge status-${expense.status}`}>
                {statusNames[expense.status]}
              </span>
            </div>
          </div>
          <div className="detail-row">
            <div className="detail-label">承認進捗</div>
            <div className="detail-value">
              {expense.currentStage}/{expense.totalStages}
            </div>
          </div>
          {expense.nextApproverRole && (
            <div className="detail-row">
              <div className="detail-label">次承認者</div>
              <div className="detail-value">{roleNames[expense.nextApproverRole]}（{expense.nextApproverId}）</div>
            </div>
          )}
          {expense.approverId && (
            <div className="detail-row">
              <div className="detail-label">承認者</div>
              <div className="detail-value">{expense.approverId}</div>
            </div>
          )}
          {isPending && canApprove && (
            <div className="button-group">
              <button
                className="btn btn-approve"
                onClick={handleApprove}
                disabled={processing}
              >
                承認する
              </button>
              <button
                className="btn btn-reject"
                onClick={handleReject}
                disabled={processing}
              >
                却下する
              </button>
            </div>
          )}
          {isPending && !canApprove && (
            <div className="note" style={{ marginTop: '20px' }}>
              <div className="note-text">
                ℹ️ 現在の承認段階の担当者のみ承認できます
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseModal;
