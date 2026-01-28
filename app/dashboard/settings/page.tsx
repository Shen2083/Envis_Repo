import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { SidebarLayout } from "@/components/sidebar";
import SettingsClient from "@/components/settings-client";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarLayout user={session.user}>
      <SettingsClient user={session.user} />
    </SidebarLayout>
  );
}
