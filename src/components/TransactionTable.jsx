import { formatCurrency } from '../utils/formatCurrency';

/**
 * Displays all user-entered transactions in a clean, responsive table.
 */
function TransactionTable({ transactions, onDeleteTransaction }) {
  return (
    <section id="history" className="card">
      <div className="card-header card-header-row">
        <div>
          <h2 className="card-title">Transaction History</h2>
          <p className="card-subtitle">
            Your recorded income and expense entries appear here.
          </p>
        </div>
        <span className="entry-count">
          {transactions.length}{' '}
          {transactions.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">No transactions yet</p>
          <p className="empty-state-text">
            Use the form to add your first income or expense.
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Type</th>
                <th>Date</th>
                <th className="text-right">Amount</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="cell-title">{transaction.title}</td>
                  <td>{transaction.category}</td>
                  <td>
                    <span
                      className={`type-badge ${
                        transaction.type === 'income'
                          ? 'type-badge-income'
                          : 'type-badge-expense'
                      }`}
                    >
                      {transaction.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td className="cell-date">{transaction.createdAt}</td>
                  <td
                    className={`text-right cell-amount ${
                      transaction.type === 'income'
                        ? 'text-income'
                        : 'text-expense'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      className="btn-delete"
                      onClick={() => onDeleteTransaction(transaction.id)}
                      aria-label={`Delete ${transaction.title}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionTable;
