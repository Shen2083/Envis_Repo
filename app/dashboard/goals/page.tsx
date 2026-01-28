import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { SidebarLayout } from "@/components/sidebar";
import GoalsClient from "@/components/goals-client";

export default async function GoalsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarLayout user={session.user}>
      <GoalsClient user={session.user} />
    </SidebarLayout>
  );
}
