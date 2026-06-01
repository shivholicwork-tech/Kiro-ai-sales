"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, Badge } from "@repo/ui";

interface LeadCardProps {
  name: string;
  company: string;
  value: number;
  initials: string;
}

export function LeadCard({ name, company, value, initials }: LeadCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-center gap-2">
        <Avatar className="h-7 w-7">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-medium truncate">{name}</p>
          <p className="text-xs text-muted-foreground truncate">{company}</p>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <Badge variant="outline" className="text-xs">
          ${value.toLocaleString()}
        </Badge>
      </div>
    </motion.div>
  );
}
