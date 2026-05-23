"use client";

import { motion } from "framer-motion";
import { Badge } from "@repo/ui";
import { Mail, Eye, MousePointer } from "lucide-react";
import { cn } from "@repo/ui";
import type { EmailCampaignStatus } from "@repo/types";

interface CampaignCardProps {
  id: string;
  name: string;
  status: EmailCampaignStatus;
  sent: number;
  opens: number;
  clicks: number;
}

const statusColors: Record<EmailCampaignStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  scheduled: "bg-blue-500/20 text-blue-500",
  sending: "bg-yellow-500/20 text-yellow-500",
  sent: "bg-green-500/20 text-green-500",
  paused: "bg-orange-500/20 text-orange-500",
};

export function CampaignCard({ name, status, sent, opens, clicks }: CampaignCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl dark:bg-white/5"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{name}</h3>
        <Badge className={cn("text-xs", statusColors[status])}>
          {status}
        </Badge>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted-foreground">
            <Mail className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1 text-sm font-semibold">{sent.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Sent</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted-foreground">
            <Eye className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1 text-sm font-semibold">{opens.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Opens</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted-foreground">
            <MousePointer className="h-3.5 w-3.5" />
          </div>
          <p className="mt-1 text-sm font-semibold">{clicks.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Clicks</p>
        </div>
      </div>
    </motion.div>
  );
}
