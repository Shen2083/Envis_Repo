import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/context/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Envis - AI-Powered Family Financial Coach | UK Finance App",
  description:
    "Your intelligent financial partner that goes beyond budgeting. Proactively manage your family's finances, coordinate accounts, and achieve shared goals together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("antialiased", inter.className)}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
