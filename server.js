/**
 * 経費申請Web - 簡易デモサーバー
 * 既存システム（一段階承認のみ）
 */
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// 静的ファイル配信
app.use(express.static('public'));

// ルート
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// サーバー起動
app.listen(PORT, () => {
  console.log('');
  console.log('========================================');
  console.log('  経費申請Web（既存システム）');
  console.log('  一段階承認のみ対応');
  console.log('========================================');
  console.log('');
  console.log(`🌐 サーバー起動: http://localhost:${PORT}`);
  console.log('');
  console.log('停止するには Ctrl+C を押してください');
  console.log('');
});
