import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Expense, fetchExpenses } from '../api/expenses';
import ExpenseCard from '../components/ExpenseCard';
import ExpenseModal from '../components/ExpenseModal';
import CreateExpenseModal from '../components/CreateExpenseModal';

const ExpensesPage: React.FC = () => {
  const { currentUser, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

  useEffect(() => {
    if (!authLoading && !currentUser) {
      navigate('/login');
    }
  }, [currentUser, authLoading, navigate]);

  useEffect(() => {
    if (currentUser) {
      loadExpenses();
    }
  }, [currentUser]);

  const loadExpenses = async () => {
    try {
      const data = await fetchExpenses();
      setExpenses(data);
    } catch (err) {
      setError('APIサーバーが起動していません');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || !currentUser) {
    return <div className="loading">読み込み中...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="container">
        <div className="header">
          <div>
            <h1>経費申請システム</h1>
            <p className="subtitle">既存システム</p>
          </div>
          <div className="user-info">
            <div className="user-info-label">ログイン中</div>
            <div className="user-info-name">
              {currentUser.name}（{currentUser.roleDisplayName}）
            </div>
            <button className="btn btn-secondary" onClick={logout}>
              ログアウト
            </button>
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}
          style={{ marginBottom: '20px' }}
        >
          + 新規申請
        </button>

        {loading && <div className="loading">読み込み中...</div>}

        {error && (
          <div className="loading" style={{ color: 'red' }}>
            エラー: {error}
          </div>
        )}

        {!loading && !error && expenses.length === 0 && (
          <div className="empty-state">
            経費申請がありません
            <br />
            <br />
            make demoでサンプルデータを投入してください
          </div>
        )}

        {!loading && !error && expenses.length > 0 && (
          <div className="expense-list">
            {expenses.map((expense) => (
              <ExpenseCard
                key={expense.id}
                expense={expense}
                onClick={setSelectedExpense}
              />
            ))}
          </div>
        )}
      </div>

      {selectedExpense && (
        <ExpenseModal
          expense={selectedExpense}
          onClose={() => setSelectedExpense(null)}
          onSuccess={loadExpenses}
        />
      )}

      {showCreateModal && (
        <CreateExpenseModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={loadExpenses}
        />
      )}
    </div>
  );
};

export default ExpensesPage;
