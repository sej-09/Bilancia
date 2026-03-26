import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";


export default function User() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Protect route
  useEffect(() => {
    if (!user) {
      navigate("/signup");
    }
  }, []);

  // Load transactions
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (saved) setTransactions(saved);
  }, []);

  // Save transactions
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add transaction
  const addTransaction = () => {
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount,
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Calculations
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className="bg-background min-h-screen flex flex-col">
      
      {/* Navbar */}
      <Navbar />

      <div className="flex flex-1">

        {/* Sidebar */}
        <div className="w-64 bg-white shadow-sm p-6 hidden md:block">
          <h3 className="text-lg font-semibold text-primary mb-6">
            Menu
          </h3>

          <ul className="space-y-4 text-gray-600">
            <li className="hover:text-primary cursor-pointer">Overview</li>
            <li className="hover:text-primary cursor-pointer">Transactions</li>
            <li className="hover:text-primary cursor-pointer">Analytics</li>
            <li className="hover:text-primary cursor-pointer">Goals</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-10">

          {/* Greeting */}
          <h2 className="text-xl text-gray-600 mb-2">
            Hello, {user?.name} 👋
          </h2>

          <h2 className="text-3xl font-semibold text-primary mb-6">
            Overview
          </h2>

          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h4 className="text-gray-500 text-sm">Total Income</h4>
              <p className="text-2xl font-semibold text-green-600 mt-2">
                ₹{income}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h4 className="text-gray-500 text-sm">Total Expense</h4>
              <p className="text-2xl font-semibold text-red-600 mt-2">
                ₹{Math.abs(expense)}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h4 className="text-gray-500 text-sm">Balance</h4>
              <p className="text-2xl font-semibold text-primary mt-2">
                ₹{balance}
              </p>
            </div>
          </div>

          {/* Add Transaction */}
          <div className="bg-white p-6 rounded-2xl shadow-sm mb-10">
            <h3 className="text-lg font-semibold mb-4">
              Add Transaction
            </h3>

            <input
              type="text"
              placeholder="Description"
              className="border p-2 w-full mb-3 rounded"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <input
              type="number"
              placeholder="Amount (+income, -expense)"
              className="border p-2 w-full mb-3 rounded"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button
              onClick={addTransaction}
              className="bg-primary text-white px-4 py-2 rounded w-full"
            >
              Add Transaction
            </button>
          </div>

          {/* Bottom Sections */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Transactions */}
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold text-primary mb-4">
                Recent Transactions
              </h3>

              {transactions.length === 0 ? (
                <p className="text-gray-400">
                  No transactions yet.
                </p>
              ) : (
                transactions.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between border-b py-2"
                  >
                    <span>{t.text}</span>
                    <span
                      className={
                        t.amount > 0
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      ₹{t.amount}
                    </span>
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="text-red-500"
                    >
                      X
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Goals */}
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold text-primary mb-4">
                Savings Goal
              </h3>

              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-primary h-4 rounded-full w-1/2"></div>
              </div>

              <p className="text-gray-500 mt-2">
                50% of goal achieved
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}