import React from 'react';

/**
 * ステータスバッジコンポーネント（既存実装）
 */
export function StatusBadge({ status }: { status: string }) {
  const colors = {
    pending: 'yellow',
    approved: 'green',
    rejected: 'red',
  };

  return (
    <span style={{ color: colors[status] }}>
      {status === 'pending' && '承認待ち'}
      {status === 'approved' && '承認済み'}
      {status === 'rejected' && '却下'}
    </span>
  );
}
