"use client";

import { Bot, Send } from "lucide-react";
import { Button, Input } from "@repo/ui";

export function MessageInput() {
  return (
    <div className="border-t border-white/10 p-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="shrink-0">
          <Bot className="h-5 w-5 text-primary" />
        </Button>
        <Input
          placeholder="Type a message..."
          className="bg-white/10"
        />
        <Button size="icon" className="shrink-0">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
