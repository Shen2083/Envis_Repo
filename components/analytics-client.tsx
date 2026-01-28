"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { DashboardFooter } from "./dashboard-footer";

interface AnalyticsClientProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

const spendingByCategory = [
  { category: "Groceries", amount: 485, percentage: 28, color: "bg-orange-500" },
  { category: "Bills", amount: 320, percentage: 18, color: "bg-blue-500" },
  { category: "Transport", amount: 240, percentage: 14, color: "bg-green-500" },
  { category: "Dining", amount: 195, percentage: 11, color: "bg-purple-500" },
  { category: "Shopping", amount: 165, percentage: 10, color: "bg-pink-500" },
  { category: "Entertainment", amount: 135, percentage: 8, color: "bg-yellow-500" },
  { category: "Health", amount: 125, percentage: 7, color: "bg-red-500" },
  { category: "Other", amount: 75, percentage: 4, color: "bg-gray-500" },
];

const monthlyTrends = [
  { month: "Sep", income: 2800, expenses: 2100 },
  { month: "Oct", income: 3200, expenses: 2350 },
  { month: "Nov", income: 2900, expenses: 2200 },
  { month: "Dec", income: 3500, expenses: 2800 },
  { month: "Jan", income: 3100, expenses: 1740 },
];

export default function AnalyticsClient({ user }: AnalyticsClientProps) {
  const totalIncome = monthlyTrends[monthlyTrends.length - 1].income;
  const totalExpenses = monthlyTrends[monthlyTrends.length - 1].expenses;
  const netSavings = totalIncome - totalExpenses;
  const savingsRate = ((netSavings / totalIncome) * 100).toFixed(1);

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
            Financial <span className="text-orange-500">Analytics</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Understand your spending patterns and financial health
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8"
        >
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">This Month Income</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-green-600">£{totalIncome.toLocaleString()}</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">+12% from last month</p>
          </div>
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">This Month Expenses</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-red-600">£{totalExpenses.toLocaleString()}</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">-21% from last month</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Net Savings</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">£{netSavings.toLocaleString()}</h3>
            <p className="text-xs sm:text-sm text-green-600 mt-2">Excellent progress!</p>
          </div>
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Savings Rate</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">{savingsRate}%</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">Target: 20%</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Spending by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100"
          >
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6">Spending by Category</h2>
            <div className="space-y-4">
              {spendingByCategory.map((item, index) => (
                <motion.div
                  key={item.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs sm:text-sm font-medium text-gray-700">{item.category}</span>
                    <span className="text-xs sm:text-sm font-semibold text-gray-900">
                      £{item.amount} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={cn("h-2 rounded-full transition-all", item.color)}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100"
          >
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6">5-Month Trend</h2>
            <div className="space-y-6">
              {monthlyTrends.map((month, index) => {
                const maxAmount = Math.max(...monthlyTrends.map(m => Math.max(m.income, m.expenses)));
                const incomeWidth = (month.income / maxAmount) * 100;
                const expensesWidth = (month.expenses / maxAmount) * 100;

                return (
                  <motion.div
                    key={month.month}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div className="flex items-center gap-2 md:gap-4 mb-2">
                      <span className="text-xs sm:text-sm font-medium text-gray-700 w-8 md:w-12">{month.month}</span>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-100 rounded-full h-5 md:h-6 relative">
                            <div
                              className="h-5 md:h-6 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-end pr-1 md:pr-2 transition-all"
                              style={{ width: `${incomeWidth}%` }}
                            >
                              <span className="text-xs font-medium text-white">
                                £{month.income}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-100 rounded-full h-5 md:h-6 relative">
                            <div
                              className="h-5 md:h-6 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-end pr-1 md:pr-2 transition-all"
                              style={{ width: `${expensesWidth}%` }}
                            >
                              <span className="text-xs font-medium text-white">
                                £{month.expenses}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              <div className="flex items-center justify-center gap-4 md:gap-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-green-500"></div>
                  <span className="text-xs sm:text-sm text-gray-600">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-orange-500"></div>
                  <span className="text-xs sm:text-sm text-gray-600">Expenses</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-4 md:mt-6 bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
            <span>🤖</span> AI Insights
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-white rounded-lg">
              <span className="text-xl md:text-2xl">💰</span>
              <div>
                <p className="font-medium text-sm md:text-base text-gray-900">Great savings this month!</p>
                <p className="text-xs sm:text-sm text-gray-600">
                  You've saved 44% of your income - £460 more than your average. Keep it up!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-white rounded-lg">
              <span className="text-xl md:text-2xl">📊</span>
              <div>
                <p className="font-medium text-sm md:text-base text-gray-900">Grocery spending down</p>
                <p className="text-xs sm:text-sm text-gray-600">
                  Your grocery expenses are 15% lower than usual. Meal planning seems to be working!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-white rounded-lg">
              <span className="text-xl md:text-2xl">🎯</span>
              <div>
                <p className="font-medium text-sm md:text-base text-gray-900">On track for house deposit</p>
                <p className="text-xs sm:text-sm text-gray-600">
                  At this rate, you'll reach your £15,000 house deposit goal by November 2025.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <DashboardFooter />
    </div>
  );
}
