"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { DashboardFooter } from "./dashboard-footer";

interface AccountsClientProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

const accounts = [
  {
    id: 1,
    name: "Monzo Current Account",
    bank: "Monzo",
    type: "Current Account",
    balance: 3245.50,
    accountNumber: "****6789",
    status: "active",
    color: "from-pink-500 to-pink-600",
    icon: "M",
  },
  {
    id: 2,
    name: "Halifax Savings",
    bank: "Halifax",
    type: "Savings Account",
    balance: 8950.00,
    accountNumber: "****3421",
    status: "active",
    color: "from-blue-500 to-blue-600",
    icon: "H",
  },
  {
    id: 3,
    name: "Nationwide Joint Account",
    bank: "Nationwide",
    type: "Joint Account",
    balance: 1567.80,
    accountNumber: "****9012",
    status: "active",
    color: "from-indigo-500 to-indigo-600",
    icon: "N",
  },
  {
    id: 4,
    name: "Barclays Credit Card",
    bank: "Barclays",
    type: "Credit Card",
    balance: -432.20,
    accountNumber: "****5678",
    status: "active",
    color: "from-cyan-500 to-cyan-600",
    icon: "B",
  },
];

export default function AccountsClient({ user }: AccountsClientProps) {
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const activeAccounts = accounts.filter(acc => acc.status === "active").length;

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
            Connected <span className="text-orange-500">Accounts</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Manage all your family's bank accounts in one place
          </p>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8"
        >
          <div className="bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Balance</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              £{totalBalance.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
            <p className="text-xs sm:text-sm text-green-600 mt-2">+£525 this month</p>
          </div>
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Active Accounts</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">{activeAccounts}</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">All synced</p>
          </div>
          <div className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 mb-1">Open Banking</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-green-600">✓ Active</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">FCA regulated</p>
          </div>
        </motion.div>

        {/* Accounts List */}
        <div className="space-y-4 md:space-y-6">
          {accounts.map((account, index) => (
            <motion.div
              key={account.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Bank Icon */}
                <div className={cn(
                  "w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white text-xl md:text-2xl font-bold bg-gradient-to-br flex-shrink-0",
                  account.color
                )}>
                  {account.icon}
                </div>

                {/* Account Info */}
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">{account.name}</h3>
                  <div className="flex flex-wrap gap-2 md:gap-3 text-xs md:text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <span className="font-medium">Bank:</span> {account.bank}
                    </span>
                    <span className="hidden sm:inline text-gray-300">•</span>
                    <span className="flex items-center gap-1">
                      <span className="font-medium">Type:</span> {account.type}
                    </span>
                    <span className="hidden sm:inline text-gray-300">•</span>
                    <span className="flex items-center gap-1">
                      <span className="font-medium">Account:</span> {account.accountNumber}
                    </span>
                  </div>
                </div>

                {/* Balance */}
                <div className="text-left md:text-right">
                  <p className="text-xs md:text-sm text-gray-600 mb-1">Balance</p>
                  <p className={cn(
                    "text-xl md:text-2xl font-bold",
                    account.balance >= 0 ? "text-gray-900" : "text-red-600"
                  )}>
                    {account.balance >= 0 ? "" : "-"}£{Math.abs(account.balance).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 mt-2">
                    {account.status}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex flex-row md:flex-col gap-2 md:ml-4">
                  <button className="flex-1 md:flex-none px-3 md:px-4 py-2 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-full text-xs md:text-sm font-medium transition-colors whitespace-nowrap">
                    View Details
                  </button>
                  <button className="flex-1 md:flex-none px-3 md:px-4 py-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-full text-xs md:text-sm font-medium transition-colors whitespace-nowrap">
                    Refresh
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Account Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 md:mt-8"
        >
          <button className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-xs md:text-sm font-medium hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2">
            <span className="text-lg md:text-xl">+</span>
            <span>Connect New Account</span>
          </button>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            Securely connect your bank accounts using Open Banking (FCA regulated)
          </p>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6 md:mt-8 bg-blue-50 rounded-[22px] p-4 md:p-6 border border-blue-100"
        >
          <div className="flex items-start gap-2 md:gap-3">
            <span className="text-xl md:text-2xl">🔒</span>
            <div>
              <h3 className="font-semibold text-sm md:text-base text-gray-900 mb-2">Your data is secure</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                We use Open Banking APIs regulated by the FCA. Your bank credentials are never stored,
                and all connections use bank-grade encryption. You can disconnect any account at any time.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      <DashboardFooter />
    </div>
  );
}
