import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIUrl, handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';
import ExpensesTable from './ExpensesTable';

function Home() {
  const [loggedInUser, setLoggedInUser] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [expenseData, setExpenseData] = useState({ text: '', amount: '' });
  const navigate = useNavigate();
  useEffect(() => {
    setLoggedInUser(localStorage.getItem('loggedInUser'));
  }, []);

  const handleLogout = (e) => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('User Loggedout');
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  const fetchExpenses = async () => {
    try {
      const url = `${APIUrl}/expenses`;
      const headers = {
        headers: {
          Authorization: localStorage.getItem('token'),
        },
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        navigate('/login');
        return;
      }
      const result = await response.json();
      console.log(result.data);
      setExpenses(result.data);
    } catch (err) {
      handleError(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setExpenseData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const createExpense = async (e) => {
    e.preventDefault();
    try {
      const url = `${APIUrl}/expenses`;
      const headers = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: localStorage.getItem('token'),
        },
        body: JSON.stringify(expenseData),
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        navigate('/login');
        return;
      }
      const result = await response.json();
      if (response.status === 201) {
        handleSuccess('Expense created successfully');
        setExpenseData({ text: '', amount: '' });
        fetchExpenses();
      } else {
        handleError(result.message || 'Failed to create expense');
      }
    } catch (err) {
      handleError(err);
    }
  };
  useEffect(() => {
    fetchExpenses();
  });

  return (
    <div>
      <div className="welcome-header">
        <h1>Welcome {loggedInUser}</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
      
      <div className="expense-form-container">
        <h2>Add New Expense</h2>
        <form onSubmit={createExpense} className="expense-form">
          <div className="form-group">
            <label htmlFor="text">Description:</label>
            <input
              type="text"
              id="text"
              name="text"
              value={expenseData.text}
              onChange={handleInputChange}
              required
              placeholder="Enter expense description"
            />
          </div>
          <div className="form-group">
            <label htmlFor="amount">Amount:</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={expenseData.amount}
              onChange={handleInputChange}
              required
              placeholder="Enter amount"
              step="0.01"
            />
          </div>
          <button type="submit" className="submit-btn">Add Expense</button>
        </form>
      </div>
      
      <ExpensesTable expenses={expenses} fetchExpenses={fetchExpenses} />
      <ToastContainer />
    </div>
  );
}

export default Home;
