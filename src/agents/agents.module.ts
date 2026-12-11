import { Module } from '@nestjs/common';
import { AgentsController } from './agents.controller';
import { AgentsService } from './agents.service';
import { LlmModule } from '../llm/llm.module';
import { ToolsModule } from '../tools/tools.module';
import { SkillsModule } from '../skills/skills.module';
import { MemoryModule } from '../memory/memory.module';

@Module({
  imports: [LlmModule, ToolsModule, SkillsModule, MemoryModule],
  controllers: [AgentsController],
  providers: [AgentsService],
})
export class AgentsModule {}
