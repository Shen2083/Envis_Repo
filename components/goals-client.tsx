"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { DashboardFooter } from "./dashboard-footer";

interface GoalsClientProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

const goals = [
  {
    id: 1,
    title: "House Deposit",
    icon: "🏠",
    current: 4500,
    target: 15000,
    deadline: "Dec 2025",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: 2,
    title: "Holiday Fund",
    icon: "✈️",
    current: 1200,
    target: 2000,
    deadline: "Aug 2025",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 3,
    title: "Emergency Fund",
    icon: "🛡️",
    current: 3200,
    target: 5000,
    deadline: "Jun 2025",
    color: "from-green-500 to-green-600",
  },
  {
    id: 4,
    title: "New Car",
    icon: "🚗",
    current: 2800,
    target: 10000,
    deadline: "Mar 2026",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 5,
    title: "Children's Education",
    icon: "🎓",
    current: 5600,
    target: 20000,
    deadline: "Sep 2026",
    color: "from-pink-500 to-pink-600",
  },
  {
    id: 6,
    title: "Home Renovation",
    icon: "🔨",
    current: 1500,
    target: 8000,
    deadline: "Nov 2025",
    color: "from-yellow-500 to-yellow-600",
  },
];

export default function GoalsClient({ user }: GoalsClientProps) {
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
            Your <span className="text-orange-500">Savings Goals</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Track progress toward your family's financial milestones
          </p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8"
        >
          <div className="bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Saved</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">£18,800</h3>
            <p className="text-xs sm:text-sm text-green-600 mt-2">+£1,250 this month</p>
          </div>
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Active Goals</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">6</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">2 near completion</p>
          </div>
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Target</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">£60,000</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">31% achieved</p>
          </div>
        </motion.div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {goals.map((goal, index) => {
            const percentage = Math.round((goal.current / goal.target) * 100);
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 md:gap-3 mb-4">
                  <span className="text-3xl md:text-4xl">{goal.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900">{goal.title}</h3>
                    <p className="text-xs md:text-sm text-gray-600">Due: {goal.deadline}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-600">
                      £{goal.current.toLocaleString()} saved
                    </span>
                    <span className="font-medium text-gray-900">{percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 md:h-3">
                    <div
                      className={cn(
                        "h-2 md:h-3 rounded-full transition-all bg-gradient-to-r",
                        goal.color
                      )}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs md:text-sm text-gray-600">
                    £{goal.target.toLocaleString()} goal
                  </p>
                </div>

                <button className="w-full bg-white text-orange-500 border border-orange-500 hover:bg-orange-500 hover:text-white transition-colors px-4 py-2 rounded-full text-xs md:text-sm font-medium">
                  Add Contribution
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Add New Goal Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 md:mt-8 text-center"
        >
          <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full text-xs md:text-sm font-medium hover:opacity-90 transition-opacity shadow-lg">
            + Create New Goal
          </button>
        </motion.div>
      </div>
      <DashboardFooter />
    </div>
  );
}
