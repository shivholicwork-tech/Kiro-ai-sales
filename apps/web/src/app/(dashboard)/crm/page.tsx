"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui";
import { ContactsTable } from "@/components/crm/contacts-table";
import { PipelineBoard } from "@/components/crm/pipeline-board";

export default function CrmPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold">CRM</h1>
        <p className="text-muted-foreground">Manage contacts and pipeline</p>
      </div>

      <Tabs defaultValue="contacts">
        <TabsList>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
        </TabsList>

        <TabsContent value="contacts" className="mt-6">
          <ContactsTable />
        </TabsContent>

        <TabsContent value="pipeline" className="mt-6">
          <PipelineBoard />
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
