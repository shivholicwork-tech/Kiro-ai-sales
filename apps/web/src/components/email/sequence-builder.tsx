"use client";

import { Mail, Clock, Plus } from "lucide-react";
import { Button } from "@repo/ui";

const steps = [
  { id: "1", type: "email", title: "Welcome Email", description: "Introduction and value proposition" },
  { id: "2", type: "wait", title: "Wait 2 days", description: "Delay before follow-up" },
  { id: "3", type: "email", title: "Follow-up Email", description: "Check interest and offer demo" },
  { id: "4", type: "wait", title: "Wait 3 days", description: "Delay before final touch" },
  { id: "5", type: "email", title: "Final Touch", description: "Last chance offer with urgency" },
];

export function SequenceBuilder() {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl dark:bg-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Email Sequence</h3>
        <Button variant="outline" size="sm" className="gap-1">
          <Plus className="h-3.5 w-3.5" />
          Add Step
        </Button>
      </div>

      <div className="space-y-0">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                {step.type === "email" ? (
                  <Mail className="h-4 w-4 text-primary" />
                ) : (
                  <Clock className="h-4 w-4 text-orange-500" />
                )}
              </div>
              {index < steps.length - 1 && (
                <div className="h-8 w-px bg-border" />
              )}
            </div>
            <div className="pb-8">
              <p className="font-medium text-sm">{step.title}</p>
              <p className="text-xs text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
