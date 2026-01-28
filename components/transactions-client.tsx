"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { DashboardFooter } from "./dashboard-footer";

interface TransactionsClientProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

const transactions = [
  { id: 1, name: "Tesco Supermarket", amount: -85.32, date: "2025-01-28", category: "Groceries", status: "completed" },
  { id: 2, name: "Salary Deposit", amount: 2500.0, date: "2025-01-27", category: "Income", status: "completed" },
  { id: 3, name: "Electricity Bill", amount: -125.0, date: "2025-01-26", category: "Bills", status: "completed" },
  { id: 4, name: "Netflix Subscription", amount: -15.99, date: "2025-01-25", category: "Entertainment", status: "completed" },
  { id: 5, name: "Sainsbury's", amount: -42.15, date: "2025-01-25", category: "Groceries", status: "completed" },
  { id: 6, name: "Petrol - Shell", amount: -60.0, date: "2025-01-24", category: "Transport", status: "completed" },
  { id: 7, name: "Amazon Purchase", amount: -89.99, date: "2025-01-23", category: "Shopping", status: "completed" },
  { id: 8, name: "Gym Membership", amount: -45.0, date: "2025-01-22", category: "Health", status: "completed" },
  { id: 9, name: "Restaurant - Nando's", amount: -56.80, date: "2025-01-21", category: "Dining", status: "completed" },
  { id: 10, name: "Water Bill", amount: -35.0, date: "2025-01-20", category: "Bills", status: "completed" },
  { id: 11, name: "Freelance Payment", amount: 450.0, date: "2025-01-19", category: "Income", status: "completed" },
  { id: 12, name: "Costa Coffee", amount: -8.50, date: "2025-01-18", category: "Dining", status: "completed" },
];

export default function TransactionsClient({ user }: TransactionsClientProps) {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesFilter =
      filter === "all" ? true :
      filter === "income" ? transaction.amount > 0 :
      filter === "expenses" ? transaction.amount < 0 :
      transaction.category.toLowerCase() === filter.toLowerCase();

    const matchesSearch = transaction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const categories = ["all", "income", "expenses", "groceries", "bills", "dining", "transport", "shopping"];

  return (
    <div className="flex-1 overflow-auto bg-gradient-to-b from-white via-orange-50/20 to-white flex flex-col">
      <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            <span className="text-orange-500">Transactions</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            View and manage all your family's transactions
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100"
        >
          <div className="flex flex-col gap-3 md:gap-4">
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 text-sm md:text-base border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-colors",
                    filter === category
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Transactions List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[22px] shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="hidden sm:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredTransactions.map((transaction, index) => (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-3 md:px-6 py-3 md:py-4">
                      <div className="font-medium text-sm md:text-base text-gray-900">{transaction.name}</div>
                      <div className="md:hidden text-xs text-gray-600 mt-1">
                        {transaction.category} • {new Date(transaction.date).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </div>
                    </td>
                    <td className="hidden sm:table-cell px-3 md:px-6 py-3 md:py-4">
                      <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-600">
                      {new Date(transaction.date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4 text-right">
                      <span
                        className={cn(
                          "font-semibold text-sm md:text-base",
                          transaction.amount > 0 ? "text-green-600" : "text-gray-900"
                        )}
                      >
                        {transaction.amount > 0 ? "+" : ""}£{Math.abs(transaction.amount).toFixed(2)}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-12 text-sm md:text-base text-gray-500">
              No transactions found matching your criteria
            </div>
          )}
        </motion.div>
      </div>
      <DashboardFooter />
    </div>
  );
}
