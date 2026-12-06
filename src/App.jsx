import { useState } from 'react';
import Navbar from './components/Navbar';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionTable from './components/TransactionTable';
import './App.css';

function App() {
  // Starts empty. In the next stage, this state will load from Supabase.
  const [transactions, setTransactions] = useState([]);

  // Automatically calculate totals whenever transactions change
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  // Add a new transaction at the top of the list
  function handleAddTransaction(newTransaction) {
    setTransactions((prevTransactions) => [newTransaction, ...prevTransactions]);
  }

  // Remove a transaction by its ID
  function handleDeleteTransaction(transactionId) {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== transactionId)
    );
  }

  return (
    <div className="app">
      <Navbar />

      <main id="dashboard" className="container">
        <div className="page-header">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Track your income, expenses, and current balance in one place.
          </p>
        </div>

        <SummaryCards
          totalBalance={totalBalance}
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
        />

        <div className="dashboard-grid">
          <TransactionForm onAddTransaction={handleAddTransaction} />
          <TransactionTable
            transactions={transactions}
            onDeleteTransaction={handleDeleteTransaction}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
