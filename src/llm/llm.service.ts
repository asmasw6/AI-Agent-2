import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import type { ResponseInputItem } from 'openai/resources/responses/responses';
import { getTicketTool } from '../tools/get_ticket.tool';
import { getUserTool } from '../tools/get_user.tool';
import { ToolRegistryService } from '../tools/tool_registry.service';

@Injectable()
export class LlmService {
  private client: OpenAI;
  private modelName: string;
  constructor(
    private readonly config: ConfigService,
    private readonly toolRegistry: ToolRegistryService,
  ) {
    this.client = new OpenAI({
      apiKey: this.config.getOrThrow<string>('GROQ_API_KEY'),
      baseURL: 'https://api.groq.com/openai/v1',
    });

    this.modelName = this.config.get<string>('GROQ_MODEL') || 'gpt-4.1-mini';

    console.log('Current GROQ Model:', this.modelName);
  }

  // 1. Generate normal text
  async generateText(message: string, instructions: string) {
    const response = await this.client.responses.create({
      model: this.modelName,
      instructions,
      input: [{ role: 'user', content: message }],
      store: false,
    });

    return response.output_text;
  }

  // 3. Continue conversation with tool results
  async generateWithToolsNew(input: ResponseInputItem[], instructions: string) {
    return this.client.responses.create({
      model: this.modelName,
      instructions,
      input,
      tools: this.toolRegistry.getDefinitions(),
      tool_choice: 'auto',
      parallel_tool_calls: false,
      store: false,
    });
  }


  async selectSkill(message: string,
    skills: { name: string; description: string }[]) {
    const response = await this.client.responses.create({
      model: this.modelName,
      instructions:
      `Choose the best skill for the user request.
      Replay with the only skill name or "none"`,
      input:`
      Available skills: ${JSON.stringify(skills)}
      User request: ${message}
      `,
      store: false
    });

    return response.output_text.trim();


}





}
/*
  // 2. Generate text with tools
  async generateWithTools1(message: string, instructions: string) {
    const response = await this.client.responses.create({
      model: this.modelName,
      instructions,
      input: [{ role: 'user', content: message }],
      tools: [getTicketTool],
      tool_choice: 'auto',
      parallel_tool_calls: true,
      store: false,
    });

    if (response.status !== 'completed') {
      throw new Error(`LLM response status:  ${response.status}`);
    }

    const toolCalls = response.output.filter(
      (item) => item.type === 'function_call',
    ).map((item) => ({
      callId: item.call_id,
      name: item.name,
      arguments: JSON.parse(item.arguments),
    }));

    return {
      reply: response.output_text,
      toolCalls,
    };
  }

  **/
