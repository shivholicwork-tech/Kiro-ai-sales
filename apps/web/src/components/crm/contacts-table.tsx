"use client";

import { Badge, Button, Input } from "@repo/ui";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

const contacts = [
  { id: "1", name: "John Doe", email: "john@example.com", phone: "+1 234 567 890", company: "Acme Inc", tags: ["Lead", "Hot"], lastActivity: "2h ago" },
  { id: "2", name: "Sarah Miller", email: "sarah@corp.io", phone: "+1 345 678 901", company: "Corp.io", tags: ["Customer"], lastActivity: "1d ago" },
  { id: "3", name: "Alex Johnson", email: "alex@startup.co", phone: "+1 456 789 012", company: "StartUp Co", tags: ["Lead"], lastActivity: "3d ago" },
  { id: "4", name: "Emily Chen", email: "emily@tech.dev", phone: "+1 567 890 123", company: "Tech Dev", tags: ["Prospect", "Enterprise"], lastActivity: "5h ago" },
  { id: "5", name: "Mike Wilson", email: "mike@sales.io", phone: "+1 678 901 234", company: "Sales.io", tags: ["Customer", "VIP"], lastActivity: "30m ago" },
  { id: "6", name: "Lisa Park", email: "lisa@design.co", phone: "+1 789 012 345", company: "Design Co", tags: ["Lead", "Cold"], lastActivity: "1w ago" },
];

export function ContactsTable() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search contacts..." className="bg-white/10 pl-9" />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/20">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Email</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden md:table-cell">Phone</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden lg:table-cell">Company</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Tags</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Activity</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 font-medium">{contact.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{contact.email}</td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{contact.phone}</td>
                <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{contact.company}</td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <div className="flex gap-1 flex-wrap">
                    {contact.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{contact.lastActivity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing 1-6 of 42 contacts</p>
        <div className="flex gap-1">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
