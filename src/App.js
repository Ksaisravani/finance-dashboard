import { useState } from "react";
import SummaryCards from "./components/SummaryCards";
import Transactions from "./components/Transactions";
import AddTransaction from "./components/AddTransaction";

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, name: "Salary", amount: 15000 },
    { id: 2, name: "Groceries", amount: -2000 },
    { id: 3, name: "Rent", amount: -3000 },
  ]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Finance Dashboard</h1>

      <SummaryCards data={transactions} />
      <Transactions data={transactions} setTransactions={setTransactions} />
      <AddTransaction setTransactions={setTransactions} />
    </div>
  );
}

export default App;