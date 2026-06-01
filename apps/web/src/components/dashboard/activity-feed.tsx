"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@repo/ui";
import { ScrollArea } from "@repo/ui";

const activities = [
  { id: "1", user: "Sarah K.", action: "qualified a new lead", time: "2 min ago", initials: "SK" },
  { id: "2", user: "AI Agent", action: "sent WhatsApp follow-up to John D.", time: "5 min ago", initials: "AI" },
  { id: "3", user: "Mike R.", action: "closed deal worth $12,500", time: "12 min ago", initials: "MR" },
  { id: "4", user: "AI Agent", action: "generated email campaign draft", time: "18 min ago", initials: "AI" },
  { id: "5", user: "Lisa M.", action: "added 15 contacts from CSV", time: "25 min ago", initials: "LM" },
  { id: "6", user: "AI Agent", action: "responded to 3 WhatsApp messages", time: "30 min ago", initials: "AI" },
  { id: "7", user: "Tom W.", action: "created new workflow automation", time: "45 min ago", initials: "TW" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0 },
};

export function ActivityFeed() {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl dark:bg-white/5">
      <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
      <ScrollArea className="h-64">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-4"
        >
          {activities.map((activity) => (
            <motion.div
              key={activity.id}
              variants={item}
              className="flex items-center gap-3"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">
                  {activity.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-sm">
                <span className="font-medium">{activity.user}</span>{" "}
                <span className="text-muted-foreground">{activity.action}</span>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {activity.time}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </ScrollArea>
    </div>
  );
}
