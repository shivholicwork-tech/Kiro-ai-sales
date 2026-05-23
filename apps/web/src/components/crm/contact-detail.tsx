"use client";

import { Avatar, AvatarFallback, Badge, Button, Separator } from "@repo/ui";
import { X, Mail, Phone, Building, Tag } from "lucide-react";

interface ContactDetailProps {
  onClose?: () => void;
}

const activities = [
  { id: "1", action: "Email sent: Follow-up on proposal", time: "2 hours ago" },
  { id: "2", action: "Note added: Interested in enterprise plan", time: "1 day ago" },
  { id: "3", action: "WhatsApp message received", time: "2 days ago" },
  { id: "4", action: "Lead stage changed: Qualified", time: "3 days ago" },
  { id: "5", action: "Contact created from form submission", time: "1 week ago" },
];

export function ContactDetail({ onClose }: ContactDetailProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl dark:bg-white/5">
      <div className="flex items-center justify-between border-b border-white/10 p-4">
        <h3 className="font-semibold">Contact Details</h3>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">John Doe</p>
            <p className="text-sm text-muted-foreground">Acme Inc</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>john@example.com</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>+1 234 567 890</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Building className="h-4 w-4 text-muted-foreground" />
            <span>Acme Inc</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Tag className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-1">
              <Badge variant="outline" className="text-xs">Lead</Badge>
              <Badge variant="outline" className="text-xs">Hot</Badge>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="text-sm font-semibold mb-3">Activity Timeline</h4>
          <div className="space-y-3">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-2">
                <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
