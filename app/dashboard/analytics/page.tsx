import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { SidebarLayout } from "@/components/sidebar";
import AnalyticsClient from "@/components/analytics-client";

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarLayout user={session.user}>
      <AnalyticsClient user={session.user} />
    </SidebarLayout>
  );
}
