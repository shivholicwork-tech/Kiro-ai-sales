"use client";

import { motion } from "framer-motion";
import { Plus, MessageSquare } from "lucide-react";
import { Button, ScrollArea } from "@repo/ui";
import { ChatMessage } from "@/components/ai-chat/chat-message";
import { ChatInput } from "@/components/ai-chat/chat-input";

const conversations = [
  { id: "1", title: "Lead qualification strategy", time: "2h ago" },
  { id: "2", title: "Email campaign ideas", time: "Yesterday" },
  { id: "3", title: "Follow-up templates", time: "2 days ago" },
  { id: "4", title: "Sales pitch refinement", time: "3 days ago" },
];

const messages = [
  { role: "user" as const, content: "Help me write a follow-up email for a prospect who attended our webinar last week but hasn't responded to my initial outreach.", timestamp: "2:30 PM" },
  { role: "assistant" as const, content: "Here's a follow-up email template for your webinar attendee:\n\nSubject: Quick thought from [Webinar Topic]\n\nHi [Name],\n\nI noticed you joined our webinar on [Topic] last week - thanks for attending!\n\nOne thing that came up during Q&A that I thought might be relevant to [Company]: [specific insight].\n\nWould you be open to a quick 15-minute call this week to explore how this could help with [their specific challenge]?\n\nBest,\n[Your name]", timestamp: "2:31 PM" },
  { role: "user" as const, content: "That's great! Can you make it more casual and add a PS with social proof?", timestamp: "2:32 PM" },
  { role: "assistant" as const, content: "Here's the more casual version with social proof:\n\nSubject: Loved having you at the webinar!\n\nHey [Name],\n\nGreat to see you at our [Topic] webinar! Hope you found it as useful as the other attendees did.\n\nI was thinking about something mentioned during the session that could be a game-changer for [Company] - specifically around [pain point].\n\nFree for a quick chat this week? I'd love to brainstorm some ideas with you.\n\nCheers,\n[Your name]\n\nPS - We just helped [Similar Company] increase their response rates by 47% using the exact strategy we discussed. Happy to share the playbook!", timestamp: "2:32 PM" },
];

export default function AiChatPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex h-[calc(100vh-140px)] gap-4"
    >
      {/* History Sidebar */}
      <div className="hidden w-64 shrink-0 flex-col rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl dark:bg-white/5 md:flex">
        <div className="border-b border-white/10 p-4">
          <Button className="w-full gap-2" variant="outline" size="sm">
            <Plus className="h-4 w-4" />
            New Chat
          </Button>
        </div>
        <ScrollArea className="flex-1">
          <div className="space-y-1 p-2">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-white/10"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="flex-1 overflow-hidden">
                  <p className="truncate font-medium text-xs">{conv.title}</p>
                  <p className="text-xs text-muted-foreground">{conv.time}</p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex flex-1 flex-col rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl dark:bg-white/5">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            {messages.map((msg, index) => (
              <ChatMessage key={index} {...msg} />
            ))}
          </div>
        </ScrollArea>
        <ChatInput />
      </div>
    </motion.div>
  );
}
