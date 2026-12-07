
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionTable from './components/TransactionTable';
import { supabase, ensureAnonymousSession } from './supabase';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load transactions after authentication
  useEffect(() => {
    async function loadTransactions() {
      try {
        setLoading(true);
        setError('');

        await ensureAnonymousSession();

        const { data, error } = await supabase
          .from('transactions')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        setTransactions(
          data.map((transaction) => ({
            ...transaction,
            amount: Number(transaction.amount)
          }))
        );
      } catch (err) {
        console.error('Loading error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();
  }, []);

  // Calculate totals
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  // Save a transaction to Supabase
  async function handleAddTransaction(newTransaction) {
    try {
      setError('');

      const { data, error } = await supabase
        .from('transactions')
        .insert([
          {
            type: newTransaction.type,
            amount: Number(newTransaction.amount),
            category: newTransaction.category,
            description: newTransaction.description
          }
        ])
        .select()
        .single();

      if (error) throw error;

      setTransactions((prev) => [
        { ...data, amount: Number(data.amount) },
        ...prev
      ]);
    } catch (err) {
      console.error('Insert error:', err);
      setError(err.message);
    }
  }

  // Delete a transaction from Supabase
  async function handleDeleteTransaction(transactionId) {
    try {
      setError('');

      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', transactionId);

      if (error) throw error;

      setTransactions((prev) =>
        prev.filter((transaction) => transaction.id !== transactionId)
      );
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message);
    }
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

        {error && (
          <p role="alert" style={{ color: 'red' }}>
            {error}
          </p>
        )}

        {loading ? (
          <p>Loading your transactions...</p>
        ) : (
          <>
            <SummaryCards
              totalBalance={totalBalance}
              totalIncome={totalIncome}
              totalExpenses={totalExpenses}
            />

            <div className="dashboard-grid">
              <TransactionForm
                onAddTransaction={handleAddTransaction}
              />

              <TransactionTable
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
