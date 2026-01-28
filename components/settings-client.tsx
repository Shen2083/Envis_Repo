"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { DashboardFooter } from "./dashboard-footer";

interface SettingsClientProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

export default function SettingsClient({ user }: SettingsClientProps) {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weekly: true,
    monthly: false,
  });

  const [preferences, setPreferences] = useState({
    currency: "GBP",
    language: "en-GB",
    theme: "light",
  });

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
            Account <span className="text-orange-500">Settings</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Manage your preferences and account settings
          </p>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100 mb-4 md:mb-6"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 flex items-center gap-2">
            <span>👤</span> Profile Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                defaultValue={user.name || ""}
                className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                defaultValue={user.email || ""}
                className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue="+44"
                className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                placeholder="+44 7123 456789"
              />
            </div>
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full text-xs md:text-sm font-medium hover:opacity-90 transition-opacity">
              Save Changes
            </button>
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100 mb-4 md:mb-6"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 flex items-center gap-2">
            <span>🔔</span> Notifications
          </h2>
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-[16px]">
              <div className="flex-1 mr-2">
                <p className="font-medium text-sm md:text-base text-gray-900">Email Notifications</p>
                <p className="text-xs md:text-sm text-gray-600">Receive updates via email</p>
              </div>
              <button
                onClick={() => setNotifications({...notifications, email: !notifications.email})}
                className={cn(
                  "relative w-12 h-6 rounded-full transition-colors",
                  notifications.email ? "bg-orange-500" : "bg-gray-300"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
                    notifications.email ? "right-0.5" : "left-0.5"
                  )}
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-[16px]">
              <div className="flex-1 mr-2">
                <p className="font-medium text-sm md:text-base text-gray-900">Push Notifications</p>
                <p className="text-xs md:text-sm text-gray-600">Get alerts on your device</p>
              </div>
              <button
                onClick={() => setNotifications({...notifications, push: !notifications.push})}
                className={cn(
                  "relative w-12 h-6 rounded-full transition-colors",
                  notifications.push ? "bg-orange-500" : "bg-gray-300"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
                    notifications.push ? "right-0.5" : "left-0.5"
                  )}
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-[16px]">
              <div className="flex-1 mr-2">
                <p className="font-medium text-sm md:text-base text-gray-900">Weekly Summary</p>
                <p className="text-xs md:text-sm text-gray-600">Get weekly spending reports</p>
              </div>
              <button
                onClick={() => setNotifications({...notifications, weekly: !notifications.weekly})}
                className={cn(
                  "relative w-12 h-6 rounded-full transition-colors",
                  notifications.weekly ? "bg-orange-500" : "bg-gray-300"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
                    notifications.weekly ? "right-0.5" : "left-0.5"
                  )}
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-[16px]">
              <div className="flex-1 mr-2">
                <p className="font-medium text-sm md:text-base text-gray-900">Monthly Reports</p>
                <p className="text-xs md:text-sm text-gray-600">Detailed monthly analytics</p>
              </div>
              <button
                onClick={() => setNotifications({...notifications, monthly: !notifications.monthly})}
                className={cn(
                  "relative w-12 h-6 rounded-full transition-colors",
                  notifications.monthly ? "bg-orange-500" : "bg-gray-300"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
                    notifications.monthly ? "right-0.5" : "left-0.5"
                  )}
                />
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100"
          >
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 flex items-center gap-2">
              <span>⚙️</span> Preferences
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  value={preferences.currency}
                  onChange={(e) => setPreferences({...preferences, currency: e.target.value})}
                  className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-white"
                >
                  <option value="GBP">£ GBP - British Pound</option>
                  <option value="EUR">€ EUR - Euro</option>
                  <option value="USD">$ USD - US Dollar</option>
                </select>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={preferences.language}
                  onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                  className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-white"
                >
                  <option value="en-GB">English (UK)</option>
                  <option value="en-US">English (US)</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                </select>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Theme
                </label>
                <select
                  value={preferences.theme}
                  onChange={(e) => setPreferences({...preferences, theme: e.target.value})}
                  className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-white"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100"
          >
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 flex items-center gap-2">
              <span>🔒</span> Security
            </h2>
            <div className="space-y-3 md:space-y-4">
              <button className="w-full text-left p-3 md:p-4 bg-gray-50 hover:bg-gray-100 rounded-[16px] transition-colors">
                <p className="font-medium text-sm md:text-base text-gray-900">Change Password</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1">Update your account password</p>
              </button>
              <button className="w-full text-left p-3 md:p-4 bg-gray-50 hover:bg-gray-100 rounded-[16px] transition-colors">
                <p className="font-medium text-sm md:text-base text-gray-900">Two-Factor Authentication</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1">Add an extra layer of security</p>
              </button>
              <button className="w-full text-left p-3 md:p-4 bg-gray-50 hover:bg-gray-100 rounded-[16px] transition-colors">
                <p className="font-medium text-sm md:text-base text-gray-900">Connected Devices</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1">Manage your logged-in devices</p>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Privacy & Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 md:mt-6 bg-white rounded-[22px] p-4 md:p-6 shadow-sm border border-gray-100"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 flex items-center gap-2">
            <span>🛡️</span> Privacy & Data
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <button className="text-left p-3 md:p-4 bg-gray-50 hover:bg-gray-100 rounded-[16px] transition-colors">
              <p className="font-medium text-sm md:text-base text-gray-900">Download My Data</p>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Export all your financial data</p>
            </button>
            <button className="text-left p-3 md:p-4 bg-gray-50 hover:bg-gray-100 rounded-[16px] transition-colors">
              <p className="font-medium text-sm md:text-base text-gray-900">Privacy Settings</p>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Control your data sharing</p>
            </button>
            <button className="text-left p-3 md:p-4 bg-gray-50 hover:bg-gray-100 rounded-[16px] transition-colors">
              <p className="font-medium text-sm md:text-base text-gray-900">Connected Apps</p>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Manage third-party access</p>
            </button>
            <button className="text-left p-3 md:p-4 bg-red-50 hover:bg-red-100 rounded-[16px] transition-colors">
              <p className="font-medium text-sm md:text-base text-red-600">Delete Account</p>
              <p className="text-xs md:text-sm text-red-500 mt-1">Permanently remove your account</p>
            </button>
          </div>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-4 md:mt-6 bg-gradient-to-br from-orange-50 to-white rounded-[22px] p-4 md:p-6 shadow-sm border border-orange-100"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
            <span>💬</span> Need Help?
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-4">
            Our support team is here to help you with any questions or concerns.
          </p>
          <div className="flex flex-wrap gap-2 md:gap-3">
            <button className="bg-white text-orange-600 px-4 md:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm font-medium hover:bg-orange-50 transition-colors border border-orange-200">
              Contact Support
            </button>
            <button className="bg-white text-orange-600 px-4 md:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm font-medium hover:bg-orange-50 transition-colors border border-orange-200">
              View FAQs
            </button>
            <button className="bg-white text-orange-600 px-4 md:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm font-medium hover:bg-orange-50 transition-colors border border-orange-200">
              Documentation
            </button>
          </div>
        </motion.div>
      </div>
      <DashboardFooter />
    </div>
  );
}
