import React from 'react';

/**
 * 経費申請フォーム（既存実装）
 */
export function ExpenseForm() {
  return (
    <div>
      <h1>経費申請</h1>
      <form>
        <input name="amount" placeholder="金額" />
        <select name="category">
          <option value="general">一般経費</option>
          <option value="travel">交通費</option>
          <option value="meeting">会議費</option>
          <option value="entertainment">接待費</option>
        </select>
        <textarea name="description" placeholder="説明" />
        <button type="submit">申請する</button>
      </form>
    </div>
  );
}
