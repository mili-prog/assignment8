import { useState } from "react";

import useLocalStorage from "./hooks/useLocalStorage";

import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import ExpensePieChart from "./components/ExpensePieChart";
import IncomeExpenseBarChart from "./components/IncomeExpenseBarChart";
import DailyExpenseChart from "./components/DailyExpenseChart";

import { getSummary } from "./utils/expenseCalculations";
import { exportCSV } from "./utils/csvExport";

import "./styles/global.css";

function App() {

  const [transactions, setTransactions] =
    useLocalStorage("transactions", []);

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev =>
      prev.filter(t => t.id !== id)
    );
  };

  const summary = getSummary(transactions);

  const filteredTransactions = transactions.filter(t =>

    (filter === "All" || t.category === filter) &&

    t.title.toLowerCase().includes(search.toLowerCase())

  );

  return (

    <div className="app-container">

      <aside className="sidebar">
        <h2>Expense Tracker</h2>
        <p>Dashboard</p>
        <p>Transactions</p>
        <p>Analytics</p>
      </aside>

      <main className="main-content">

        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your financial overview</p>
          </div>

          <button onClick={() => exportCSV(transactions)}>
            Export CSV
          </button>
        </header>

        <section className="summary-grid">

          <div className="summary-card">
            <h3>Total Income</h3>
            <h2>₹{summary.income.toLocaleString("en-IN")}</h2>
          </div>

          <div className="summary-card">
            <h3>Total Expenses</h3>
            <h2>₹{summary.expense.toLocaleString("en-IN")}</h2>
          </div>

          <div className="summary-card">
            <h3>Balance</h3>
            <h2>₹{summary.balance.toLocaleString("en-IN")}</h2>
          </div>

        </section>

        <TransactionForm onAdd={addTransaction} />

        <section className="filter-section">

          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>

        </section>

        <TransactionList
          transactions={filteredTransactions}
          onDelete={deleteTransaction}
        />

        <section className="charts-grid">

          <ExpensePieChart transactions={transactions} />

          <IncomeExpenseBarChart transactions={transactions} />

          <DailyExpenseChart transactions={transactions} />

        </section>

      </main>

    </div>
  );
}

export default App;