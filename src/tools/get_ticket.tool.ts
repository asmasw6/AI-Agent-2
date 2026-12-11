
import { FunctionTool } from 'openai/resources/responses/responses';

export const getTicketTool: FunctionTool = {
  type: 'function',
  name: 'get_ticket',
  description: 'Get a ticket details by its ID.',
  parameters: {
    type: 'object',
    properties: {
      ticketId: {
        type: 'string',
        description: 'The ID of the requested ticket',
      },
    },
    required: ['ticketId'],
    additionalProperties: false,
  },
  strict: true,
};
