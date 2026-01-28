import Link from "next/link";

export function DashboardFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-white mt-auto">
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-orange-500 transition-colors">
              Envis
            </Link>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              AI-Powered Family Financial Coach
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-xs sm:text-sm">
            <Link href="/about" className="text-gray-600 hover:text-orange-500 transition-colors">
              About
            </Link>
            <Link href="/privacy" className="text-gray-600 hover:text-orange-500 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-orange-500 transition-colors">
              Terms
            </Link>
            <Link href="/support" className="text-gray-600 hover:text-orange-500 transition-colors">
              Support
            </Link>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-xs sm:text-sm text-gray-600">
              © {currentYear} Envis. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 mt-1">
              FCA Regulated Open Banking
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
