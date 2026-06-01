"use client";

import { useTheme } from "next-themes";
import { Bell, Moon, Search, Sun } from "lucide-react";
import { Button, Input } from "@repo/ui";
import { Badge } from "@repo/ui";
import { useNotificationStore } from "@/store/notification-store";

export function Header() {
  const { theme, setTheme } = useTheme();
  const unreadCount = useNotificationStore((state) => state.unreadCount);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-white/5 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="w-64 bg-white/10 pl-9 backdrop-blur-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="relative"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs">
              {unreadCount}
            </Badge>
          )}
        </Button>

        <div className="ml-2 h-8 w-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600" />
      </div>
    </header>
  );
}
