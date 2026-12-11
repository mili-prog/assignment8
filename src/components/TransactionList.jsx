function TransactionList({ transactions, onDelete }) {

  return (
    <div className="transaction-list">

      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        transactions.map(transaction => (

          <div className="transaction-item" key={transaction.id}>

            <div>
              <h4>{transaction.title}</h4>
              <p>
                {transaction.category} • {transaction.date}
              </p>
            </div>

            <strong>
              {transaction.type === "income" ? "+" : "-"}
              ₹{Number(transaction.amount).toLocaleString("en-IN")}
            </strong>

            <button onClick={() => onDelete(transaction.id)}>
              Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default TransactionList;