"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger, Button } from "@repo/ui";
import { CampaignCard } from "@/components/email/campaign-card";
import { SequenceBuilder } from "@/components/email/sequence-builder";

const campaigns = [
  { id: "1", name: "Welcome Series", status: "sent" as const, sent: 1250, opens: 845, clicks: 312 },
  { id: "2", name: "Product Launch", status: "sending" as const, sent: 450, opens: 280, clicks: 95 },
  { id: "3", name: "Re-engagement", status: "draft" as const, sent: 0, opens: 0, clicks: 0 },
  { id: "4", name: "Monthly Newsletter", status: "scheduled" as const, sent: 0, opens: 0, clicks: 0 },
  { id: "5", name: "Black Friday Promo", status: "sent" as const, sent: 3200, opens: 2100, clicks: 890 },
  { id: "6", name: "Feature Announcement", status: "paused" as const, sent: 800, opens: 450, clicks: 120 },
];

export default function EmailPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Email AI Agent</h1>
          <p className="text-muted-foreground">Manage campaigns and sequences</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Campaign
        </Button>
      </div>

      <Tabs defaultValue="campaigns">
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="sequences">Sequences</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="mt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} {...campaign} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sequences" className="mt-6">
          <SequenceBuilder />
        </TabsContent>

        <TabsContent value="templates" className="mt-6">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-xl dark:bg-white/5">
            <p className="text-muted-foreground">Email templates coming soon</p>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
