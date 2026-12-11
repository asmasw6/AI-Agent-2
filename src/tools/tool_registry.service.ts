import { Injectable } from '@nestjs/common';
import { getTicket } from '../tools/get_ticket.handeler';
import { getUser } from '../tools/get_user.handler';
import { getTicketTool } from '../tools/get_ticket.tool';
import { getUserTool } from '../tools/get_user.tool';

@Injectable()
export class ToolRegistryService {
    // 1. Define the tools with their definitions and execution logic
  private tools = [
    {
      definition: getTicketTool,
      execute: (args: any) => getTicket(args.tecket_id),
    },
    {
      definition: getUserTool,
      execute: (args: any) => getUser(args.user_id),
    },
  ];

  getDefinitions() {
    return this.tools.map((tool) => tool.definition);
  }

  execute(name: string, args: any) {
    const tool = this.tools.find((tool) => tool.definition.name === name);
    if (!tool) {
      throw new Error(`Tool not found: ${name}`);
    }
    return tool.execute(args);
  }
}
