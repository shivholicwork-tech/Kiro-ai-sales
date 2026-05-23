"use client";

import { Webhook, Mail, MessageCircle, Clock, Bot, Plus } from "lucide-react";
import { Button } from "@repo/ui";
import { WorkflowNode } from "./workflow-node";

const nodes = [
  { icon: Webhook, title: "Trigger: New Lead", description: "When a new lead is created", type: "trigger" as const },
  { icon: Mail, title: "Send Welcome Email", description: "AI-generated welcome email", type: "action" as const },
  { icon: Clock, title: "Wait 2 Days", description: "Delay before follow-up", type: "condition" as const },
  { icon: MessageCircle, title: "WhatsApp Follow-up", description: "AI sends follow-up message", type: "action" as const },
  { icon: Bot, title: "AI Qualify Lead", description: "Score and qualify the lead", type: "action" as const },
];

export function WorkflowBuilder() {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl dark:bg-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Workflow Builder</h3>
        <Button variant="outline" size="sm" className="gap-1">
          <Plus className="h-3.5 w-3.5" />
          Add Step
        </Button>
      </div>

      <div className="flex flex-col items-center space-y-0">
        {nodes.map((node, index) => (
          <div key={index} className="flex flex-col items-center">
            <WorkflowNode {...node} />
            {index < nodes.length - 1 && (
              <div className="h-8 w-px bg-border" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
