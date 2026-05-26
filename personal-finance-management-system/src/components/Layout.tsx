import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";
import { useTheme } from "../context/ThemeContext";

export function Layout({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`min-h-screen ${isDark ? "bg-[#0a0a0f]" : "bg-slate-50"}`}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={sidebarOpen} closeMobile={() => setSidebarOpen(false)} />

      <div className={`transition-all duration-300 ${collapsed ? "lg:pl-[76px]" : "lg:pl-64"}`}>
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8 lg:py-7 pb-28 lg:pb-8">
          {children}
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
