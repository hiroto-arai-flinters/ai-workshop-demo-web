/**
 * 経費申請型定義（既存実装）
 */
export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: 'general' | 'travel' | 'meeting' | 'entertainment';
  description: string;
  status: 'pending_manager' | 'pending_director' | 'pending_executive' | 'approved' | 'rejected';
  approvalStep: number;
  requiredApprovalSteps: number;
  currentApproverRole: 'manager' | 'director' | 'executive' | null;
  nextApproverRole: 'manager' | 'director' | 'executive' | null;
  approverId?: string;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
