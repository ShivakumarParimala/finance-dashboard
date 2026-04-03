function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="p-6 bg-white rounded-2xl shadow-md hover:scale-105 transition duration-300">
        <h2 className="text-gray-500">Total Balance</h2>
        <p className="text-3xl font-bold mt-2">₹50,000</p>
      </div>

      <div className="p-6 bg-green-100 rounded-2xl shadow-md hover:scale-105 transition duration-300">
        <h2 className="text-gray-600">Income</h2>
        <p className="text-3xl font-bold text-green-700 mt-2">₹70,000</p>
      </div>

      <div className="p-6 bg-red-100 rounded-2xl shadow-md hover:scale-105 transition duration-300">
        <h2 className="text-gray-600">Expenses</h2>
        <p className="text-3xl font-bold text-red-700 mt-2">₹20,000</p>
      </div>

    </div>
  );
}

export default SummaryCards;