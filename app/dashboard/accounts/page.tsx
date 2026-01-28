import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { SidebarLayout } from "@/components/sidebar";
import AccountsClient from "@/components/accounts-client";

export default async function AccountsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarLayout user={session.user}>
      <AccountsClient user={session.user} />
    </SidebarLayout>
  );
}
