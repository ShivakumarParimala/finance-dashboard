function Insights() {
  const transactions = [
    { amount: 2000, category: "Food", type: "expense" },
    { amount: 5000, category: "Salary", type: "income" },
    { amount: 1500, category: "Travel", type: "expense" },
  ];

  // calculate totals
  let totalIncome = 0;
  let totalExpense = 0;
  let categorySpend = {};

  transactions.forEach((t) => {
    if (t.type === "income") {
      totalIncome += t.amount;
    } else {
      totalExpense += t.amount;

      if (!categorySpend[t.category]) {
        categorySpend[t.category] = 0;
      }
      categorySpend[t.category] += t.amount;
    }
  });

  // find highest spending category
  let highestCategory = "";
  let highestAmount = 0;

  for (let cat in categorySpend) {
    if (categorySpend[cat] > highestAmount) {
      highestAmount = categorySpend[cat];
      highestCategory = cat;
    }
  }

  return (
    <div className="mt-8 bg-white p-4 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Insights</h2>

      <p>💰 Total Income: ₹{totalIncome}</p>
      <p>💸 Total Expense: ₹{totalExpense}</p>
      <p>🔥 Highest Spending: {highestCategory}</p>

      <p className="mt-2 text-gray-600">
        {totalExpense > totalIncome
          ? "You are spending more than you earn."
          : "You are managing your finances well."}
      </p>
    </div>
  );
}

export default Insights;