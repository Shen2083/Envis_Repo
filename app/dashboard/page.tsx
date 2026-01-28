import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import DashboardClient from "@/components/dashboard-client";
import { SidebarLayout } from "@/components/sidebar";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarLayout user={session.user}>
      <DashboardClient user={session.user} />
    </SidebarLayout>
  );
}
