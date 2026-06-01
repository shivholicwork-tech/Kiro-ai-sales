"use client";

import { Avatar, AvatarFallback, Badge, ScrollArea } from "@repo/ui";
import { Bot } from "lucide-react";
import { MessageInput } from "./message-input";

const messages = [
  { id: "1", content: "Hi! I'm interested in your enterprise plan.", direction: "inbound" as const, time: "10:30 AM", isAi: false },
  { id: "2", content: "Hello! Thanks for reaching out. Our enterprise plan includes unlimited contacts, custom workflows, and dedicated support. Would you like me to walk you through the features?", direction: "outbound" as const, time: "10:31 AM", isAi: true },
  { id: "3", content: "Yes please! How many team members can I add?", direction: "inbound" as const, time: "10:33 AM", isAi: false },
  { id: "4", content: "With the enterprise plan, there's no limit on team members. You can add your entire organization.", direction: "outbound" as const, time: "10:33 AM", isAi: true },
  { id: "5", content: "That's great! What about API access?", direction: "inbound" as const, time: "10:35 AM", isAi: false },
];

export function ChatWindow() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl dark:bg-white/5">
      <div className="flex items-center gap-3 border-b border-white/10 p-4">
        <Avatar className="h-9 w-9">
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium text-sm">John Doe</p>
          <p className="text-xs text-muted-foreground">Online</p>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.direction === "outbound" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                  msg.direction === "outbound"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="text-[10px] opacity-70">{msg.time}</span>
                  {msg.isAi && (
                    <Badge variant="outline" className="h-4 gap-0.5 px-1 text-[9px]">
                      <Bot className="h-2.5 w-2.5" />
                      AI
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <MessageInput />
    </div>
  );
}
