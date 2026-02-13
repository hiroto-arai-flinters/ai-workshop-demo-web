import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Role, fetchUsers } from '../api/expenses';

const LoginPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError('APIサーバーが起動していません');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (userId: string): Promise<void> => {
    await login(userId);
    navigate('/');
  };

  const roleClasses: Record<Role, string> = {
    employee: 'role-employee',
    manager: 'role-manager',
    director: 'role-director',
    executive: 'role-executive',
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="warning-banner">
          <strong>⚠️ 開発・デモ環境専用</strong>
          <p>
            この簡易ログイン機能はローカルテスト専用です。<br />
            本番環境では適切な認証機構を実装してください。
          </p>
        </div>

        <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>経費申請システム</h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          ログインするユーザーを選択してください
        </p>

        {loading && <div className="loading">ユーザー情報を読み込み中...</div>}

        {error && (
          <div className="loading" style={{ color: 'red' }}>
            エラー: {error}
          </div>
        )}

        {!loading && !error && (
          <div className="user-list">
            {users.map((user) => (
              <div
                key={user.id}
                className="user-card"
                onClick={() => handleLogin(user.id)}
              >
                <div className="user-card-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-role">
                    {user.roleDisplayName}
                    <span className={`role-badge ${roleClasses[user.role]}`}>
                      {user.role}
                    </span>
                  </div>
                </div>
                <button
                  className="login-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLogin(user.id);
                  }}
                >
                  ログイン
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="login-note">
          <strong>💡 テスト用ユーザー</strong>
          <br />
          各役職のユーザーで動作確認できます。
          <br />
          一般社員で申請 → 課長で承認 という流れをテストできます。
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
