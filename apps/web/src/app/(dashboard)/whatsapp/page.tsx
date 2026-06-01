"use client";

import { motion } from "framer-motion";
import { ConversationList } from "@/components/whatsapp/conversation-list";
import { ChatWindow } from "@/components/whatsapp/chat-window";

export default function WhatsAppPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex h-[calc(100vh-140px)] gap-4"
    >
      <div className="hidden w-80 shrink-0 md:block">
        <ConversationList />
      </div>
      <div className="flex-1">
        <ChatWindow />
      </div>
    </motion.div>
  );
}
