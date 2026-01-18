// src/components/ExpenseItem.jsx
import React from 'react';

const ExpenseItem = ({ expense, onDelete, onEdit }) => {
  return (
    <div className="expense-item">
      <p>{expense.description}</p>
      <p>${expense.amount}</p>
      <p>{expense.category}</p>
      <button onClick={() => onEdit(expense)}>Edit</button>
      <button onClick={() => onDelete(expense.id)}>Delete</button>
    </div>
  );
};

export default ExpenseItem;
