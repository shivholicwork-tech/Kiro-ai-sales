"use client";

import { motion } from "framer-motion";
import { Plus, Zap, Clock, CheckCircle } from "lucide-react";
import { Button, Badge } from "@repo/ui";
import { WorkflowBuilder } from "@/components/workflows/workflow-builder";
import { cn } from "@repo/ui";

const workflows = [
  { id: "1", name: "Lead Welcome Sequence", status: "active", trigger: "New Lead", lastRun: "2 min ago", runs: 847 },
  { id: "2", name: "Follow-up Automation", status: "active", trigger: "No Reply 48h", lastRun: "15 min ago", runs: 312 },
  { id: "3", name: "Deal Stage Notifications", status: "paused", trigger: "Stage Change", lastRun: "2h ago", runs: 156 },
  { id: "4", name: "Monthly Report", status: "active", trigger: "Schedule: Monthly", lastRun: "3d ago", runs: 12 },
];

const statusConfig = {
  active: { color: "bg-green-500/20 text-green-500", icon: CheckCircle },
  paused: { color: "bg-yellow-500/20 text-yellow-500", icon: Clock },
  draft: { color: "bg-muted text-muted-foreground", icon: Zap },
};

export default function WorkflowsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Workflows</h1>
          <p className="text-muted-foreground">Automate your sales processes</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Workflow
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {workflows.map((wf) => {
          const config = statusConfig[wf.status as keyof typeof statusConfig];
          return (
            <motion.div
              key={wf.id}
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl dark:bg-white/5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{wf.name}</h3>
                <Badge className={cn("text-xs", config.color)}>
                  {wf.status}
                </Badge>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span>Trigger: {wf.trigger}</span>
                <span>Last run: {wf.lastRun}</span>
                <span>{wf.runs} runs</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <WorkflowBuilder />
    </motion.div>
  );
}
