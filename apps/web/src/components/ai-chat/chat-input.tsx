"use client";

import { Send, Square } from "lucide-react";
import { Button, Textarea } from "@repo/ui";

interface ChatInputProps {
  isStreaming?: boolean;
  onSend?: (message: string) => void;
  onStop?: () => void;
}

export function ChatInput({ isStreaming, onSend, onStop }: ChatInputProps) {
  return (
    <div className="border-t border-white/10 p-4">
      <div className="flex items-end gap-2">
        <Textarea
          placeholder="Ask anything..."
          className="min-h-[44px] max-h-[200px] resize-none bg-white/10"
          rows={1}
        />
        {isStreaming ? (
          <Button
            variant="destructive"
            size="icon"
            className="shrink-0"
            onClick={onStop}
          >
            <Square className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="icon"
            className="shrink-0"
            onClick={() => onSend?.("")}
          >
            <Send className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
