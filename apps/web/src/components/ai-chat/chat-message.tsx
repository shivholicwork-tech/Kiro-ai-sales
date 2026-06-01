"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, Button } from "@repo/ui";
import { Copy, RefreshCw, Bot, User } from "lucide-react";
import { cn } from "@repo/ui";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  const isAssistant = role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", isAssistant ? "justify-start" : "justify-end")}
    >
      {isAssistant && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-primary/20">
            <Bot className="h-4 w-4 text-primary" />
          </AvatarFallback>
        </Avatar>
      )}

      <div className={cn("max-w-[80%] space-y-2", !isAssistant && "order-first")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm",
            isAssistant
              ? "bg-muted"
              : "bg-primary text-primary-foreground"
          )}
        >
          <p className="whitespace-pre-wrap">{content}</p>
        </div>

        <div className="flex items-center gap-2">
          {timestamp && (
            <span className="text-xs text-muted-foreground">{timestamp}</span>
          )}
          {isAssistant && (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <Copy className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <RefreshCw className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {!isAssistant && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback>
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </motion.div>
  );
}
