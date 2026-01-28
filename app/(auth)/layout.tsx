import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Envis - AI-Powered Family Financial Coach",
  description:
    "Access your family's financial dashboard. Manage accounts, track goals, and get AI-powered insights to achieve financial success together.",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
