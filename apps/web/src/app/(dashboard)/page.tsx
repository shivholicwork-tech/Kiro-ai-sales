"use client";

import { motion } from "framer-motion";
import { Users, MessageCircle, Mail, Workflow } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

const stats = [
  { icon: Users, label: "Total Leads", value: "2,847", trend: 12.5 },
  { icon: MessageCircle, label: "Active Conversations", value: "184", trend: 8.2 },
  { icon: Mail, label: "Emails Sent", value: "12,492", trend: -3.1 },
  { icon: Workflow, label: "Workflow Runs", value: "948", trend: 24.7 },
];

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your sales automation
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatsCard key={stat.label} {...stat} index={index} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AnalyticsChart />
        <ActivityFeed />
      </div>
    </motion.div>
  );
}
