"use client";

import { Search } from "lucide-react";
import { Input, Avatar, AvatarFallback, Badge, ScrollArea } from "@repo/ui";

const conversations = [
  { id: "1", name: "John Doe", lastMessage: "Thanks for the info!", time: "2m", unread: 2, initials: "JD" },
  { id: "2", name: "Sarah Miller", lastMessage: "When can we schedule?", time: "15m", unread: 0, initials: "SM" },
  { id: "3", name: "Alex Johnson", lastMessage: "Sounds great, let me check", time: "1h", unread: 1, initials: "AJ" },
  { id: "4", name: "Emily Chen", lastMessage: "I'll review the proposal", time: "2h", unread: 0, initials: "EC" },
  { id: "5", name: "Mike Wilson", lastMessage: "Perfect, thanks!", time: "3h", unread: 0, initials: "MW" },
  { id: "6", name: "Lisa Park", lastMessage: "Can you send more details?", time: "5h", unread: 3, initials: "LP" },
];

export function ConversationList() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl dark:bg-white/5">
      <div className="border-b border-white/10 p-4">
        <h2 className="text-lg font-semibold">Conversations</h2>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            className="bg-white/10 pl-9"
          />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-white/10"
            >
              <Avatar className="h-10 w-10">
                <AvatarFallback>{conv.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{conv.name}</span>
                  <span className="text-xs text-muted-foreground">{conv.time}</span>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {conv.lastMessage}
                </p>
              </div>
              {conv.unread > 0 && (
                <Badge className="h-5 w-5 rounded-full p-0 text-center text-xs">
                  {conv.unread}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
