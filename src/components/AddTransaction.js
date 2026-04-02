import { useState } from "react";

function AddTransaction({ setTransactions }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (!name || !amount) return;

    const newItem = {
      id: Date.now(),
      name: name,
      amount: Number(amount),
    };

    setTransactions((prev) => [...prev, newItem]);

    setName("");
    setAmount("");
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Add Transaction</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Add
      </button>
    </div>
  );
}

export default AddTransaction;