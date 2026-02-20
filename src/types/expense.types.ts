/**
 * 経費申請型定義（既存実装）
 */
export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: 'general' | 'travel' | 'meeting' | 'entertainment';
  description: string;
  status: 'pending' | 'pending_second_approval' | 'approved' | 'rejected';
  currentStage: number;
  totalStages: number;
  nextApproverRole?: 'employee' | 'manager' | 'director' | 'executive' | null;
  nextApproverId?: string | null;
  approverId?: string;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
