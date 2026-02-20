const API_BASE = '/api/v1';

export type Category = 'general' | 'travel' | 'meeting' | 'entertainment';
export type Status =
  | 'pending_manager'
  | 'pending_director'
  | 'pending_executive'
  | 'approved'
  | 'rejected';
export type Role = 'employee' | 'manager' | 'director' | 'executive';

export interface User {
  id: string;
  name: string;
  role: Role;
  roleDisplayName: string;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: Category;
  description: string;
  status: Status;
  approvalStep: number;
  requiredApprovalSteps: number;
  currentApproverRole: Role | null;
  nextApproverRole: Role | null;
  approverId: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseData {
  userId: string;
  amount: number;
  category: Category;
  description: string;
}

export const categoryNames: Record<Category, string> = {
  general: '一般経費',
  travel: '交通費',
  meeting: '会議費',
  entertainment: '接待費',
};

export const statusNames: Record<Status, string> = {
  pending_manager: '課長承認待ち',
  pending_director: '部長承認待ち',
  pending_executive: '役員承認待ち',
  approved: '承認済み',
  rejected: '却下',
};

export const roleNames: Record<Exclude<Role, 'employee'>, string> = {
  manager: '課長',
  director: '部長',
  executive: '役員',
};

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${API_BASE}/users`);
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
};

export const fetchExpenses = async (): Promise<Expense[]> => {
  const response = await fetch(`${API_BASE}/expenses`);
  if (!response.ok) throw new Error('Failed to fetch expenses');
  return response.json();
};

export const createExpense = async (data: CreateExpenseData): Promise<Expense> => {
  const response = await fetch(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create expense');
  return response.json();
};

export const approveExpense = async (expenseId: string, approverId: string): Promise<Expense> => {
  const response = await fetch(`${API_BASE}/expenses/${expenseId}/approve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ approverId }),
  });
  if (!response.ok) throw new Error('Failed to approve expense');
  return response.json();
};

export const rejectExpense = async (expenseId: string, approverId: string): Promise<Expense> => {
  const response = await fetch(`${API_BASE}/expenses/${expenseId}/reject`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ approverId }),
  });
  if (!response.ok) throw new Error('Failed to reject expense');
  return response.json();
};
