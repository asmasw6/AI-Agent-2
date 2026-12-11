import { Injectable } from '@nestjs/common';
import { LlmService } from '../llm/llm.service';
import { AGENT_INSTRUCTIONS } from './agents.instructions';
import { ToolRegistryService } from '../tools/tool_registry.service';
import { SkillRegistryService } from '../skills/skill_registry.service';
import { MemoryService } from '../memory/memory.service';

@Injectable()
export class AgentsService {
  constructor(
    private readonly llmService: LlmService,
    private readonly toolRegistry: ToolRegistryService,
    private readonly skillRegistry: SkillRegistryService,
    private readonly memorySerivce: MemoryService,
  ) {}

  async run(message: string, sessionId: string) {
    const history = await this.memorySerivce.getHistory(sessionId);
    //console.log('HISTORY:', JSON.stringify(history, null, 2));

    const userMessage = {
      role: 'user',
      content: message,
    };
    const input: any[] = [...history, userMessage];
    const newMessages: any[] = [userMessage];

    const maxIterations = 5;
    let iteration = 0;

    while (iteration < maxIterations) {
      iteration++;

      const skillName = await this.llmService.selectSkill(
        message,
        this.skillRegistry.getDefinitions(),
      );
      const skill = this.skillRegistry.getSkill(skillName);

      const skillInstructions = this.skillRegistry.getInstructions(skillName);

      const instructions = `
      ${AGENT_INSTRUCTIONS}
      ${skillInstructions}
      `;
      const reply = await this.llmService.generateWithToolsNew(
        input,
        instructions,
      );
      input.push(...reply.output);
      newMessages.push(...reply.output);

      // 2. Check if OpenAI requested a tool
      const toolCall = reply.output.find(
        (item) => item.type === 'function_call',
      );

      if (!toolCall) {
        await this.memorySerivce.saveMessages(newMessages, sessionId);
        return {
          reply: reply.output_text,
          sessionId: sessionId,
          iterastions: iteration,
        };
      }

      const args = JSON.parse(toolCall.arguments);
      const result = await this.toolRegistry.execute(toolCall.name, args);

      const toolResult = {
        type: 'function_call_output',
        call_id: toolCall.call_id,
        output: JSON.stringify(result),
      };
      input.push(toolResult);
      newMessages.push(toolResult);
    }

    return {
      reply: 'Max iteration reached',
      iterations: iteration,
    };
  }
}
