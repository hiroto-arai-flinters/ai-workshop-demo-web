import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { Category, createExpense } from '../api/expenses';

interface CreateExpenseModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

interface FormData {
  amount: string;
  category: string;
  description: string;
}

const CreateExpenseModal: React.FC<CreateExpenseModalProps> = ({ onClose, onSuccess }) => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState<FormData>({
    amount: '',
    category: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentUser) return;
    setSubmitting(true);

    try {
      await createExpense({
        userId: currentUser.id,
        amount: parseInt(formData.amount),
        category: formData.category as Category,
        description: formData.description,
      });
      alert('✅ 経費申請を作成しました');
      onSuccess();
      onClose();
    } catch (error) {
      alert('エラーが発生しました');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>新規経費申請</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">金額（円）*</label>
            <input
              type="number"
              name="amount"
              className="form-input"
              required
              min="1"
              placeholder="例: 5000"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">カテゴリ*</label>
            <select
              name="category"
              className="form-select"
              required
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">選択してください</option>
              <option value="general">一般経費</option>
              <option value="travel">交通費</option>
              <option value="meeting">会議費</option>
              <option value="entertainment">接待費</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">説明*</label>
            <textarea
              name="description"
              className="form-textarea"
              required
              placeholder="経費の詳細を入力してください"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          <div className="button-group">
            <button type="submit" className="btn btn-approve" disabled={submitting}>
              申請する
            </button>
            <button type="button" className="btn btn-reject" onClick={onClose}>
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateExpenseModal;
