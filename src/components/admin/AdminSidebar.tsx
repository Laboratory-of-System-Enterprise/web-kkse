"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  Users,
  Mail,
  ExternalLink,
  LogOut,
} from "lucide-react";
import BranchedMenu, { type BranchedMenuItem } from "@/components/admin/BranchedMenu";
import { MenuToggle } from "@/components/admin/MenuToggle";

const BRANCH_ITEMS: BranchedMenuItem[] = [
  { value: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    label: "Konten Landing",
    children: [
      { value: "/admin/homepage", label: "Homepage Manager", icon: Home },
      { value: "/admin/assistants", label: "Tim Asisten & Alumni", icon: Users },
    ],
  },
  {
    label: "Operasional",
    children: [
      { value: "/admin/inquiries", label: "Pesan Kemitraan", icon: Mail },
    ],
  },
];

export default function AdminSidebar({
  userName,
  userEmail,
  isCollapsed,
  toggleCollapse,
  isMobile,
  isMobileOpen,
  setIsMobileOpen,
}: {
  userName: string;
  userEmail: string;
  isCollapsed: boolean;
  toggleCollapse: () => void;
  isMobile: boolean;
  isMobileOpen: boolean;
  setIsMobileOpen: (val: boolean) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  const open = isMobile ? isMobileOpen : !isCollapsed || isHovered;

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <motion.aside
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      animate={{
        width: isMobile ? 248 : open ? 248 : 80,
        x: isMobile ? (isMobileOpen ? 0 : -248) : 0,
      }}
      transition={{ duration: 0.28, ease: "easeInOut" }}
      style={{
        background: "var(--color-surface)",
        borderRight: "1px solid var(--color-border)",
        display: "flex",
        flexDirection: "column",
        padding: "var(--space-6) 0 var(--space-4)",
        overflow: "hidden",
        flexShrink: 0,
        ...(isMobile
          ? {
              position: "fixed",
              top: 0,
              left: 0,
              bottom: 0,
              zIndex: 100,
            }
          : { position: "sticky", top: 0, height: "100vh" }),
      }}
    >
      {/* Header / Brand */}
      <div
        style={{
          padding: "0 var(--space-4)",
          marginBottom: "var(--space-6)",
          display: "flex",
          alignItems: "center",
          width: 248,
          boxSizing: "border-box",
        }}
      >
        <Link
          onClick={() => isMobile && setIsMobileOpen(false)}
          href="/admin/dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            textDecoration: "none",
            flex: 1,
            minWidth: 0,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: "var(--color-primary-light)",
              border: "1px solid var(--color-border)",
              padding: 6,
            }}
          >
            <img
              src="/images/lse-logo.png"
              alt="LSE Superadmin"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            style={{
              overflow: "hidden",
              whiteSpace: "nowrap",
              fontWeight: 800,
              fontSize: "1.0625rem",
              color: "var(--color-text-primary)",
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              lineHeight: 1.15,
            }}
          >
            <span>LSE Admin</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--color-primary)" }}>
              Superadmin Panel
            </span>
          </motion.div>
        </Link>

        <motion.div
          initial={false}
          animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.8 }}
          transition={{ duration: 0.2 }}
          style={{
            height: 32,
            width: 32,
            flexShrink: 0,
            color: "var(--color-text-tertiary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: open ? "auto" : "none",
          }}
        >
          <MenuToggle open={isCollapsed} onOpenChange={() => toggleCollapse()} />
        </motion.div>
      </div>

      {/* Main Nav */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", minHeight: 0, display: "grid" }}>
        <motion.div
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{
            gridArea: "1 / 1",
            width: 248,
            pointerEvents: open ? "auto" : "none",
            padding: "0 var(--space-2)",
            zIndex: open ? 2 : 1,
          }}
        >
          <BranchedMenu
            items={BRANCH_ITEMS}
            defaultOpen={[1, 2]}
            defaultActive={pathname}
            onSelect={(value) => {
              router.push(value);
              if (isMobile) setIsMobileOpen(false);
            }}
          />

          <div style={{ marginTop: 18, padding: "0 12px" }}>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "9px 12px",
                borderRadius: 8,
                border: "1px solid var(--color-border)",
                background: "#FAFAFA",
                color: "var(--color-text-secondary)",
                fontSize: 12.5,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <span>Lihat Landing Page</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>

        {/* Collapsed State Icons */}
        <motion.div
          initial={false}
          animate={{ opacity: !open ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{
            gridArea: "1 / 1",
            width: 80,
            pointerEvents: !open ? "auto" : "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--space-2)",
            paddingTop: "var(--space-2)",
            zIndex: !open ? 2 : 1,
          }}
        >
          {BRANCH_ITEMS.map((group, idx) => {
            if (!group.children && group.icon && group.value) {
              const Icon = group.icon;
              const isAct = pathname.startsWith(group.value);
              return (
                <Link
                  key={idx}
                  href={group.value}
                  title={group.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: 40,
                    width: 40,
                    borderRadius: 8,
                    background: isAct ? "var(--color-primary-light)" : "transparent",
                  }}
                >
                  <Icon size={20} color={isAct ? "var(--color-primary)" : "var(--color-text-primary)"} />
                </Link>
              );
            }
            return group.children?.map((child, cIdx) => {
              const ChildIcon = child.icon;
              const isAct = pathname.startsWith(child.value);
              return (
                <Link
                  key={`${idx}-${cIdx}`}
                  href={child.value}
                  title={child.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: 40,
                    width: 40,
                    borderRadius: 8,
                    background: isAct ? "var(--color-primary-light)" : "transparent",
                  }}
                >
                  {ChildIcon && (
                    <ChildIcon size={20} color={isAct ? "var(--color-primary)" : "var(--color-text-primary)"} />
                  )}
                </Link>
              );
            });
          })}
        </motion.div>
      </div>

      {/* Bottom User & Logout Bar */}
      <div style={{ padding: "var(--space-4)", marginTop: "auto", borderTop: "1px solid var(--color-border)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            width: 216,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              flexShrink: 0,
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1px solid var(--color-border)",
              background: "var(--color-primary-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-primary)",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {userName.charAt(0).toUpperCase()}
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            style={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              pointerEvents: open ? "auto" : "none",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: "var(--text-sm)",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {userName}
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  color: "var(--color-text-tertiary)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {userEmail}
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Keluar"
              style={{
                color: "var(--color-text-tertiary)",
                padding: 6,
                background: "transparent",
                border: "none",
                cursor: "pointer",
                borderRadius: 8,
              }}
            >
              <LogOut size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </motion.aside>
  );
}
