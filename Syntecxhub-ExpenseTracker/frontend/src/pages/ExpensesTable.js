import React from 'react';
import { APIUrl, handleError, handleSuccess } from '../utils';

function ExpensesTable({ expenses, fetchExpenses }) {
  console.log('===== expenses Table =====', expenses);

  const deleteExpense = async (expenseId) => {
    try {
      const url = `${APIUrl}/expenses/${expenseId}`;
      const headers = {
        method: 'DELETE',
        headers: {
          Authorization: localStorage.getItem('token'),
        },
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        window.location.href = '/login';
        return;
      }
      const result = await response.json();
      if (response.status === 200) {
        handleSuccess('Expense deleted successfully');
        fetchExpenses();
      } else {
        handleError(result.message || 'Failed to delete expense');
      }
    } catch (err) {
      handleError(err);
    }
  };
  return (
    <div className="expense-list">
      <h2>Your Expenses</h2>
      {expenses && expenses.length > 0 ? (
        expenses.map((expense, index) => (
          <div key={expense._id || index} className="expense-item">
            <button 
              className="delete-button" 
              onClick={() => deleteExpense(expense._id)}
              title="Delete expense"
            >
              X
            </button>
            <div className="expense-description">{expense.text}</div>
            <div className="expense-amount">${expense.amount}</div>
          </div>
        ))
      ) : (
        <p className="empty-state">No expenses found. Add your first expense above!</p>
      )}
    </div>
  );
}

export default ExpensesTable;
