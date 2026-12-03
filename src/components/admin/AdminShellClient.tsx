"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { AdminToaster } from "@/components/admin/AdminToast";
import PageTransition from "@/components/admin/PageTransition";
import "@/components/admin/admin.css";

export default function AdminShellClient({
  userName,
  userEmail,
  children,
}: {
  userName: string;
  userEmail: string;
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="admin-shell"
      style={{ display: "flex", minHeight: "100vh", background: "var(--color-bg)" }}
    >
      <AdminSidebar
        userName={userName}
        userEmail={userEmail}
        isCollapsed={isCollapsed}
        toggleCollapse={() => setIsCollapsed((c) => !c)}
        isMobile={isMobile}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          ...(isMobile ? { minHeight: "100vh" } : { height: "100vh" }),
        }}
      >
        {isMobile && (
          <header
            style={{
              height: "var(--topbar-height)",
              background: "var(--color-surface)",
              borderBottom: "1px solid var(--color-border-subtle)",
              display: "flex",
              alignItems: "center",
              padding: "0 var(--space-4)",
              gap: "var(--space-4)",
              position: "sticky",
              top: 0,
              zIndex: 50,
            }}
          >
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: "var(--radius-md)",
                background: "var(--color-bg)",
                color: "var(--color-text-secondary)",
                border: "none",
                cursor: "pointer",
              }}
            >
              <Menu size={20} />
            </button>
            <div style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>LSE Superadmin</div>
          </header>
        )}

        <div
          style={{
            flex: 1,
            padding: isMobile ? "var(--space-4)" : "var(--space-8)",
            overflowY: "auto",
          }}
        >
          <PageTransition>{children}</PageTransition>
        </div>
      </div>

      {isMobile && isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 90 }}
        />
      )}

      <AdminToaster />
    </div>
  );
}
