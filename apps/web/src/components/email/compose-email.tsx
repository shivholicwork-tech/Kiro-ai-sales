"use client";

import { Bot } from "lucide-react";
import { Button, Input, Textarea, Label } from "@repo/ui";

export function ComposeEmail() {
  return (
    <div className="space-y-4 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl dark:bg-white/5">
      <h3 className="text-lg font-semibold">Compose Email</h3>

      <div className="space-y-3">
        <div>
          <Label htmlFor="to">To</Label>
          <Input id="to" placeholder="recipient@example.com" className="mt-1 bg-white/10" />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="subject">Subject</Label>
            <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs">
              <Bot className="h-3 w-3" />
              AI Generate
            </Button>
          </div>
          <Input id="subject" placeholder="Email subject" className="mt-1 bg-white/10" />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="body">Body</Label>
            <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs">
              <Bot className="h-3 w-3" />
              AI Write
            </Button>
          </div>
          <Textarea
            id="body"
            placeholder="Write your email..."
            className="mt-1 min-h-[200px] bg-white/10"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Schedule</Button>
        <Button>Send</Button>
      </div>
    </div>
  );
}
