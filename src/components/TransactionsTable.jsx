import { useState } from "react";

function TransactionsTable({ role }) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const transactions = [
        { id: 1, date: "2026-04-01", amount: 2000, category: "Food", type: "expense" },
        { id: 2, date: "2026-04-02", amount: 5000, category: "Salary", type: "income" },
        { id: 3, date: "2026-04-03", amount: 1500, category: "Travel", type: "expense" },
    ];

    const filteredData = transactions.filter((t) => {
        const matchSearch = t.category.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || t.type === filter;
        return matchSearch && matchFilter;
    });

    return (
        <div className="mt-8 bg-white p-4 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Transactions</h2>

            {/* Search + Filter */}
            <div className="flex gap-4 mb-4">
                <input
                    type="text"
                    placeholder="Search by category..."
                    className="border p-2 rounded w-full"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    className="border p-2 rounded"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
            </div>

            {/* role */}
            {role === "admin" && (
                <button className="mb-4 bg-blue-500 text-white px-4 py-2 rounded">
                    + Add Transaction
                </button>
            )}

            {/* Table */}
            <table className="w-full">
                <thead>
                    <tr className="text-left border-b">
                        <th className="p-2">Date</th>
                        <th className="p-2">Amount</th>
                        <th className="p-2">Category</th>
                        <th className="p-2">Type</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredData.map((t) => (
                        <tr key={t.id} className="border-b">
                            <td className="p-2">{t.date}</td>
                            <td className="p-2">₹{t.amount}</td>
                            <td className="p-2">{t.category}</td>
                            <td className="p-2">{t.type}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TransactionsTable;