"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Layers, 
  LayoutDashboard, 
  CreditCard, 
  Target, 
  LineChart, 
  Dumbbell, 
  LogOut, 
  Menu, 
  X, 
  User 
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Membership", href: "/dashboard/membership", icon: <CreditCard size={20} /> },
    { name: "Fitness Goals", href: "/dashboard/goals", icon: <Target size={20} /> },
    { name: "Progress Tracking", href: "/dashboard/progress", icon: <LineChart size={20} /> },
    { name: "Workout Logger", href: "/dashboard/logger", icon: <Dumbbell size={20} /> },
  ];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--background)", color: "var(--text-primary)" }}>
      {/* Mobile Header */}
      <header style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "64px",
        background: "rgba(8, 7, 16, 0.8)",
        backdropFilter: "var(--glass-blur)",
        borderBottom: "1px solid var(--surface-border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        zIndex: 50
      }} className="mobile-header">
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ background: "var(--grad-primary)", padding: "6px", borderRadius: "8px", display: "flex" }}>
            <Layers size={16} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem" }}>
            SANSKAR KIDS
          </span>
        </div>
        <button onClick={toggleSidebar} style={{ background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer" }}>
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside style={{
        position: "fixed",
        top: 0,
        bottom: 0,
        left: 0,
        width: "260px",
        background: "rgba(18, 14, 34, 0.4)",
        backdropFilter: "var(--glass-blur)",
        borderRight: "1px solid var(--surface-border)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "30px 24px",
        zIndex: 49,
        transition: "transform var(--transition-normal)"
      }} className={`sidebar ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        <div>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "40px" }}>
            <div style={{ background: "var(--grad-primary)", padding: "8px", borderRadius: "10px", display: "flex" }}>
              <Layers size={18} color="#fff" />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}>
              SANSKAR KIDS<span className="text-gradient"> CLOTH SHOP</span>
            </span>
          </Link>

          {/* User Display */}
          <div className="glass-card" style={{ padding: "16px", marginBottom: "30px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ background: "var(--grad-primary)", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }} className="flex-row-center">
              <User size={16} color="#fff" />
            </div>
            <div style={{ overflow: "hidden" }}>
              <p style={{ fontSize: "0.9rem", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {session?.user?.name || "Member"}
              </p>
              <span className="badge badge-accent" style={{ fontSize: "0.6rem", padding: "1px 6px" }}>
                {(session?.user as any)?.role || "MEMBER"}
              </span>
            </div>
          </div>

          {/* Links */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px 16px",
                    borderRadius: "var(--border-radius-md)",
                    fontSize: "0.95rem",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                    background: isActive ? "rgba(139, 92, 246, 0.15)" : "transparent",
                    border: isActive ? "1px solid rgba(139, 92, 246, 0.2)" : "1px solid transparent",
                    transition: "all var(--transition-fast)"
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = "var(--text-primary)";
                      e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="btn btn-secondary"
          style={{ width: "100%", justifyContent: "center", gap: "8px" }}
        >
          <LogOut size={16} /> Log Out
        </button>
      </aside>

      {/* Main Content Area */}
      <main style={{
        flexGrow: 1,
        minWidth: 0,
        padding: "40px",
        transition: "padding var(--transition-normal)"
      }} className="main-content">
        {children}
      </main>

      <style jsx global>{`
        /* Desktop Layout Styles */
        .mobile-header {
          display: none !important;
        }
        .sidebar {
          transform: translateX(0) !important;
        }
        .main-content {
          margin-left: 260px;
        }

        /* Mobile Layout Styles */
        @media (max-width: 1023px) {
          .mobile-header {
            display: flex !important;
          }
          .sidebar-closed {
            transform: translateX(-100%) !important;
          }
          .sidebar-open {
            transform: translateX(0) !important;
          }
          .main-content {
            margin-left: 0 !important;
            padding: 100px 20px 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
