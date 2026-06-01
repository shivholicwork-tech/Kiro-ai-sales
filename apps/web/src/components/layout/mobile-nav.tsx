"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MessageCircle, Mail, Bot, Users } from "lucide-react";
import { cn } from "@repo/ui";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Home" },
  { href: "/whatsapp", icon: MessageCircle, label: "Chat" },
  { href: "/email", icon: Mail, label: "Email" },
  { href: "/ai-chat", icon: Bot, label: "AI" },
  { href: "/crm", icon: Users, label: "CRM" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-white/10 bg-white/80 backdrop-blur-xl dark:bg-black/80 lg:hidden">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 text-xs",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
