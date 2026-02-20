import React from 'react';

/**
 * ステータスバッジコンポーネント（既存実装）
 */
export function StatusBadge({ status }: { status: string }) {
  const colors = {
    pending_manager: 'yellow',
    pending_director: 'orange',
    pending_executive: 'purple',
    approved: 'green',
    rejected: 'red',
  };

  return (
    <span style={{ color: colors[status as keyof typeof colors] || 'gray' }}>
      {status === 'pending_manager' && '課長承認待ち'}
      {status === 'pending_director' && '部長承認待ち'}
      {status === 'pending_executive' && '役員承認待ち'}
      {status === 'approved' && '承認済み'}
      {status === 'rejected' && '却下'}
    </span>
  );
}
