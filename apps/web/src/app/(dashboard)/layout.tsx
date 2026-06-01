"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useSidebarStore } from "@/store/sidebar-store";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isCollapsed = useSidebarStore((state) => state.isCollapsed);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div
        className="transition-all duration-200 lg:pl-[272px]"
        style={{
          paddingLeft: undefined,
        }}
        data-collapsed={isCollapsed}
      >
        <div
          className="hidden lg:block"
          style={{ paddingLeft: isCollapsed ? 88 : 272 }}
        />
        <div className={`min-h-screen ${isCollapsed ? "lg:ml-[88px]" : "lg:ml-[272px]"}`}>
          <Header />
          <main className="p-4 pb-20 md:p-6 lg:pb-6">{children}</main>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
