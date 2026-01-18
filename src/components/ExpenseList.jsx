// src/components/ExpenseList.jsx
import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onDelete, onEdit }) => {
  const totalExpenses = expenses.reduce((total, expense) => total + expense.amount, 0);

  const categoryWiseExpenses = expenses.reduce((categories, expense) => {
    if (!categories[expense.category]) {
      categories[expense.category] = 0;
    }
    categories[expense.category] += expense.amount;
    return categories;
  }, {});

  return (
    <div className="expense-list">
      <h2>Total Expenses: ₹{totalExpenses}</h2>
      <div>
        <h3>Category-wise Expenses:</h3>
        {Object.keys(categoryWiseExpenses).map((category) => (
          <p key={category}>{category}: ${categoryWiseExpenses[category]}</p>
        ))}
      </div>

      <div className="expenses">
        {expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
