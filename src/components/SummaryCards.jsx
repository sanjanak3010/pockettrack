import { formatCurrency } from '../utils/formatCurrency';

/**
 * Displays the three main financial summary cards:
 * Total Balance, Total Income, and Total Expenses.
 */
function SummaryCards({ totalBalance, totalIncome, totalExpenses }) {
  return (
    <section className="summary-grid" aria-label="Financial summary">
      <div className="summary-card summary-card-balance">
        <span className="summary-label">Total Balance</span>
        <strong
          className={`summary-value ${
            totalBalance < 0 ? 'text-expense' : 'text-balance'
          }`}
        >
          {formatCurrency(totalBalance)}
        </strong>
        <span className="summary-hint">Income minus expenses</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">Total Income</span>
        <strong className="summary-value text-income">
          {formatCurrency(totalIncome)}
        </strong>
        <span className="summary-hint">All money received</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">Total Expenses</span>
        <strong className="summary-value text-expense">
          {formatCurrency(totalExpenses)}
        </strong>
        <span className="summary-hint">All money spent</span>
      </div>
    </section>
  );
}

export default SummaryCards;
