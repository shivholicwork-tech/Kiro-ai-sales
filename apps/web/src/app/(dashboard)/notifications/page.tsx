"use client";

import { motion } from "framer-motion";
import { Bell, MessageCircle, Mail, Zap, Users, CheckCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger, Button, Badge, ScrollArea } from "@repo/ui";
import { cn } from "@repo/ui";

const notifications = [
  { id: "1", type: "message", title: "New WhatsApp message", description: "John Doe sent you a message about the enterprise plan", time: "2 min ago", read: false },
  { id: "2", type: "email", title: "Campaign delivered", description: "Welcome Series campaign has been fully delivered to 1,250 recipients", time: "15 min ago", read: false },
  { id: "3", type: "workflow", title: "Workflow completed", description: "Lead Welcome Sequence ran successfully for 5 new leads", time: "1h ago", read: false },
  { id: "4", type: "crm", title: "Deal won!", description: "Robert Taylor closed a $32,000 deal with Growth LLC", time: "2h ago", read: true },
  { id: "5", type: "message", title: "AI response sent", description: "AI Agent responded to Sarah Miller on WhatsApp", time: "3h ago", read: true },
  { id: "6", type: "system", title: "System update", description: "New features available: Advanced analytics and custom workflows", time: "5h ago", read: true },
];

const typeIcons = {
  message: MessageCircle,
  email: Mail,
  workflow: Zap,
  crm: Users,
  system: Bell,
};

export default function NotificationsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on your activity</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1">
          <CheckCheck className="h-4 w-4" />
          Mark all read
        </Button>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
          <TabsTrigger value="mentions">Mentions</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <ScrollArea className="h-[calc(100vh-300px)]">
            <div className="space-y-2">
              {notifications.map((notification) => {
                const Icon = typeIcons[notification.type as keyof typeof typeIcons] || Bell;
                return (
                  <motion.div
                    key={notification.id}
                    whileHover={{ scale: 1.005 }}
                    className={cn(
                      "flex items-start gap-4 rounded-xl border border-white/10 p-4 transition-colors",
                      notification.read
                        ? "bg-transparent"
                        : "bg-primary/5 border-primary/20"
                    )}
                  >
                    <div className="rounded-full bg-primary/10 p-2">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{notification.title}</p>
                        {!notification.read && (
                          <Badge className="h-2 w-2 rounded-full bg-primary p-0" />
                        )}
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {notification.description}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {notification.time}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="unread" className="mt-6">
          <div className="rounded-xl border border-white/10 p-8 text-center">
            <p className="text-muted-foreground">
              {notifications.filter((n) => !n.read).length} unread notifications
            </p>
          </div>
        </TabsContent>

        <TabsContent value="mentions" className="mt-6">
          <div className="rounded-xl border border-white/10 p-8 text-center">
            <p className="text-muted-foreground">No mentions yet</p>
          </div>
        </TabsContent>

        <TabsContent value="system" className="mt-6">
          <div className="rounded-xl border border-white/10 p-8 text-center">
            <p className="text-muted-foreground">System notifications will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
