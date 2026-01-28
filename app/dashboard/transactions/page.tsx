import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { SidebarLayout } from "@/components/sidebar";
import TransactionsClient from "@/components/transactions-client";

export default async function TransactionsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarLayout user={session.user}>
      <TransactionsClient user={session.user} />
    </SidebarLayout>
  );
}
