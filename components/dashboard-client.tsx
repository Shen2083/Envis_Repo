"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { DashboardFooter } from "./dashboard-footer";

interface DashboardClientProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

export default function DashboardClient({ user }: DashboardClientProps) {
  return (
    <div className="flex-1 overflow-auto bg-gradient-to-b from-white via-orange-50/20 to-white flex flex-col">
      {/* Main Content */}
      <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            Your Family's <span className="text-orange-500">Financial</span> Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Manage your accounts, track goals, and get AI-powered insights
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <StatCard
            title="Total Balance"
            value="£12,450"
            trend="+5.2%"
            trendUp={true}
          />
          <StatCard
            title="Savings Goals"
            value="3 Active"
            trend="60% Complete"
            trendUp={true}
          />
          <StatCard
            title="Monthly Spending"
            value="£2,340"
            trend="-12%"
            trendUp={true}
          />
        </div>

        {/* Goals Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 md:mb-8"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">Active Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <GoalCard
              title="House Deposit"
              current={4500}
              target={15000}
              icon="🏠"
            />
            <GoalCard
              title="Holiday Fund"
              current={1200}
              target={2000}
              icon="✈️"
            />
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">Recent Transactions</h2>
          <div className="bg-white rounded-[22px] shadow-sm border border-gray-100 overflow-hidden">
            <TransactionItem
              name="Tesco Supermarket"
              amount={-85.32}
              date="Today"
              category="Groceries"
            />
            <TransactionItem
              name="Salary Deposit"
              amount={2500.0}
              date="Yesterday"
              category="Income"
            />
            <TransactionItem
              name="Electricity Bill"
              amount={-125.0}
              date="2 days ago"
              category="Bills"
            />
          </div>
        </motion.div>
      </div>
      <DashboardFooter />
    </div>
  );
}

function StatCard({
  title,
  value,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
      <p className="text-xs sm:text-sm text-gray-600 mb-1">{title}</p>
      <h3 className="text-2xl sm:text-3xl font-bold mb-2">{value}</h3>
      <p className={cn("text-xs sm:text-sm", trendUp ? "text-green-600" : "text-red-600")}>
        {trend}
      </p>
    </div>
  );
}

function GoalCard({
  title,
  current,
  target,
  icon,
}: {
  title: string;
  current: number;
  target: number;
  icon: string;
}) {
  const percentage = Math.round((current / target) * 100);

  return (
    <div className="bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100">
      <div className="flex items-center gap-2 md:gap-3 mb-4">
        <span className="text-2xl md:text-3xl">{icon}</span>
        <h3 className="text-lg md:text-xl font-semibold">{title}</h3>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-xs sm:text-sm">
          <span className="text-gray-600">
            £{current.toLocaleString()} saved
          </span>
          <span className="font-medium">{percentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 md:h-3">
          <div
            className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 md:h-3 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-xs sm:text-sm text-gray-600">
          £{target.toLocaleString()} goal
        </p>
      </div>
    </div>
  );
}

function TransactionItem({
  name,
  amount,
  date,
  category,
}: {
  name: string;
  amount: number;
  date: string;
  category: string;
}) {
  return (
    <div className="flex items-center justify-between p-3 md:p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm md:text-base truncate">{name}</h4>
        <p className="text-xs md:text-sm text-gray-600">{category} • {date}</p>
      </div>
      <span
        className={cn(
          "font-semibold text-sm md:text-base ml-2 flex-shrink-0",
          amount > 0 ? "text-green-600" : "text-gray-900"
        )}
      >
        {amount > 0 ? "+" : ""}£{Math.abs(amount).toFixed(2)}
      </span>
    </div>
  );
}
