// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

const Home = () => {
  const [expenses, setExpenses] = useState([]);
  const [editExpense, setEditExpense] = useState(null);

  // Load expenses from localStorage when the component mounts
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem('expenses'));
    if (savedExpenses) {
      setExpenses(savedExpenses);
    }
  }, []);

  // Save expenses to localStorage whenever expenses state changes
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleSave = (expense) => {
    if (editExpense) {
      setExpenses(expenses.map((e) => (e.id === expense.id ? expense : e)));
    } else {
      setExpenses([...expenses, expense]);
    }
    setEditExpense(null);
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const handleEdit = (expense) => {
    setEditExpense(expense);
  };

  return (
    <div className="home">
      <h1>Expense Tracker</h1>
      <ExpenseForm onSave={handleSave} expenseToEdit={editExpense} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
};

export default Home;
