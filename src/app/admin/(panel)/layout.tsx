import { redirect } from "next/navigation";
import { getAdminSessionFromCookies } from "@/lib/admin-auth";
import AdminShellClient from "@/components/admin/AdminShellClient";

export const dynamic = "force-dynamic";

export default function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = getAdminSessionFromCookies();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShellClient userName={session.name} userEmail={session.email}>
      {children}
    </AdminShellClient>
  );
}
