"use client";

import { ScrollArea } from "@repo/ui";
import { LeadCard } from "./lead-card";

const columns = [
  {
    id: "new_lead",
    title: "New",
    color: "bg-blue-500",
    leads: [
      { name: "Tom Harris", company: "Widget Corp", value: 5000, initials: "TH" },
      { name: "Anna Lee", company: "Data Inc", value: 8500, initials: "AL" },
    ],
  },
  {
    id: "qualified",
    title: "Qualified",
    color: "bg-purple-500",
    leads: [
      { name: "James Chen", company: "Cloud Co", value: 12000, initials: "JC" },
      { name: "Maria Silva", company: "App Labs", value: 7500, initials: "MS" },
      { name: "Peter Kim", company: "AI Solutions", value: 15000, initials: "PK" },
    ],
  },
  {
    id: "proposal",
    title: "Proposal",
    color: "bg-orange-500",
    leads: [
      { name: "Sarah Wong", company: "Tech Star", value: 25000, initials: "SW" },
    ],
  },
  {
    id: "negotiation",
    title: "Negotiation",
    color: "bg-pink-500",
    leads: [
      { name: "David Park", company: "Enterprise Co", value: 45000, initials: "DP" },
      { name: "Emma Brown", company: "Scale Up", value: 18000, initials: "EB" },
    ],
  },
  {
    id: "won",
    title: "Won",
    color: "bg-green-500",
    leads: [
      { name: "Robert Taylor", company: "Growth LLC", value: 32000, initials: "RT" },
    ],
  },
  {
    id: "lost",
    title: "Lost",
    color: "bg-red-500",
    leads: [
      { name: "Kevin Young", company: "Old Tech", value: 9000, initials: "KY" },
    ],
  },
];

export function PipelineBoard() {
  return (
    <ScrollArea className="w-full">
      <div className="flex gap-4 pb-4" style={{ minWidth: "900px" }}>
        {columns.map((column) => (
          <div key={column.id} className="w-64 shrink-0">
            <div className="mb-3 flex items-center gap-2">
              <div className={`h-2.5 w-2.5 rounded-full ${column.color}`} />
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <span className="text-xs text-muted-foreground">
                ({column.leads.length})
              </span>
            </div>
            <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-2 min-h-[200px]">
              {column.leads.map((lead, index) => (
                <LeadCard key={index} {...lead} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
