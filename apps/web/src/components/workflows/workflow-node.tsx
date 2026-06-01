"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@repo/ui";

interface WorkflowNodeProps {
  icon: LucideIcon;
  title: string;
  description: string;
  type: "trigger" | "action" | "condition";
}

const typeStyles = {
  trigger: "border-blue-500/50 bg-blue-500/10",
  action: "border-purple-500/50 bg-purple-500/10",
  condition: "border-orange-500/50 bg-orange-500/10",
};

export function WorkflowNode({ icon: Icon, title, description, type }: WorkflowNodeProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(
        "rounded-xl border-2 p-4 w-56",
        typeStyles[type]
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4" />
        <span className="text-sm font-semibold">{title}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </motion.div>
  );
}
