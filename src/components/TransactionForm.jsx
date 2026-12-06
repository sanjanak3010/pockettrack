import { useState } from 'react';

// Category options grouped by transaction type
const CATEGORIES_BY_TYPE = {
  expense: ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Other'],
  income: ['Salary', 'Freelance', 'Allowance', 'Gift', 'Other'],
};

/**
 * Controlled form for adding a new income or expense transaction.
 */
function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState(CATEGORIES_BY_TYPE.expense[0]);
  const [error, setError] = useState('');

  // When the user switches between Income and Expense, pick a matching default category
  function handleTypeChange(event) {
    const selectedType = event.target.value;
    setType(selectedType);
    setCategory(CATEGORIES_BY_TYPE[selectedType][0]);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      setError('Please enter a transaction title.');
      return;
    }

    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter an amount greater than 0.');
      return;
    }

    // Create a clean transaction object to pass up to App
    const newTransaction = {
      id: Date.now(),
      title: trimmedTitle,
      amount: numericAmount,
      type,
      category,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onAddTransaction(newTransaction);

    // Reset form fields after successful submission
    setTitle('');
    setAmount('');
    setError('');
  }

  const availableCategories = CATEGORIES_BY_TYPE[type];

  return (
    <section id="add-transaction" className="card">
      <div className="card-header">
        <h2 className="card-title">Add Transaction</h2>
        <p className="card-subtitle">Record a new income or expense entry.</p>
      </div>

      <form onSubmit={handleSubmit} className="transaction-form" noValidate>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Transaction Title
          </label>
          <input
            id="title"
            type="text"
            className="form-input"
            placeholder="e.g., Grocery shopping"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount" className="form-label">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            min="0.01"
            step="0.01"
            className="form-input"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="type" className="form-label">
              Type
            </label>
            <select
              id="type"
              className="form-input"
              value={type}
              onChange={handleTypeChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category
            </label>
            <select
              id="category"
              className="form-input"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {availableCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn-primary">
          Add Transaction
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
