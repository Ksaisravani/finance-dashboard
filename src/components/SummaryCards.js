function SummaryCards({ data }) {
  const amounts = data.map((item) => item.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);
  const expenses = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      <div style={{ background: "#d4f8d4", padding: "20px", borderRadius: "10px" }}>
        <h3>Total Balance</h3>
        <p>₹{total}</p>
      </div>

      <div style={{ background: "#d4e4f8", padding: "20px", borderRadius: "10px" }}>
        <h3>Income</h3>
        <p>₹{income}</p>
      </div>

      <div style={{ background: "#f8d4d4", padding: "20px", borderRadius: "10px" }}>
        <h3>Expenses</h3>
        <p>₹{Math.abs(expenses)}</p>
      </div>
    </div>
  );
}

export default SummaryCards;