/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "@prisma/client" {
  export class PrismaClient {
    constructor(options?: any);
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
    user: any;
    team: any;
    teamMember: any;
    workspace: any;
    contact: any;
    lead: any;
    conversation: any;
    whatsAppMessage: any;
    emailCampaign: any;
    emailLog: any;
    workflow: any;
    workflowRun: any;
    aITask: any;
    notification: any;
    subscription: any;
  }
}
