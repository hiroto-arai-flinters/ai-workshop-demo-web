import { Expense } from '../types/expense.types';

/**
 * 経費申請APIクライアント（既存実装）
 */
export const expenseApi = {
  async create(data: Partial<Expense>): Promise<Expense> {
    const response = await fetch('/api/v1/expenses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async get(id: string): Promise<Expense> {
    const response = await fetch(`/api/v1/expenses/${id}`);
    return response.json();
  },

  async list(): Promise<Expense[]> {
    const response = await fetch('/api/v1/expenses');
    return response.json();
  },

  /**
   * 承認処理（既存実装 - 一段階承認）
   */
  async approve(id: string, approverId: string): Promise<Expense> {
    const response = await fetch(`/api/v1/expenses/${id}/approve`, {
      method: 'POST',
      body: JSON.stringify({ approverId }),
    });
    return response.json();
  },

  async reject(id: string, approverId: string): Promise<Expense> {
    const response = await fetch(`/api/v1/expenses/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ approverId }),
    });
    return response.json();
  },
};
