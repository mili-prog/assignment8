import { useState } from "react";
import { categories } from "../data/categories";

function TransactionForm({ onAdd }) {

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: new Date().toISOString().slice(0, 10)
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      alert("Enter valid transaction details");
      return;
    }

    onAdd({
      ...form,
      id: crypto.randomUUID(),
      amount: Number(form.amount)
    });

    setForm({
      title: "",
      amount: "",
      category: "Food",
      type: "expense",
      date: new Date().toISOString().slice(0, 10)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">

      <h2>Add Transaction</h2>

      <input
        placeholder="Transaction title"
        value={form.title}
        onChange={e =>
          setForm({ ...form, title: e.target.value })
        }
        required
      />

      <input
        type="number"
        placeholder="Amount"
        min="0.01"
        step="0.01"
        value={form.amount}
        onChange={e =>
          setForm({ ...form, amount: e.target.value })
        }
        required
      />

      <select
        value={form.type}
        onChange={e =>
          setForm({ ...form, type: e.target.value })
        }
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <select
        value={form.category}
        onChange={e =>
          setForm({ ...form, category: e.target.value })
        }
      >
        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={form.date}
        onChange={e =>
          setForm({ ...form, date: e.target.value })
        }
        required
      />

      <button type="submit">Add Transaction</button>

    </form>
  );
}

export default TransactionForm;