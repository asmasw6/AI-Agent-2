import { Injectable } from '@nestjs/common';
import { ticketReplySkill } from './ticket_reply.skill';
import { ticketOverviewSkill } from './ticket_overview.skill';
import { readFileSync } from 'fs';
import { join } from 'path';
@Injectable()
export class SkillRegistryService {
  private skills = [ticketReplySkill, ticketOverviewSkill];

  getDefinitions() {
    return this.skills.map((skill) => ({
      name: skill.name,
      description: skill.description,
    }));
  }

  getSkill(name: string) {
    return this.skills.find((skill) => skill.name === name);
  }

  getInstructions(name: string) { // from md files
    const skill = this.getSkill(name);

    if (!skill) return '';
    const filePath = join(process.cwd(), 'skills', skill.name, 'SKILL.md');
    return readFileSync(filePath, 'utf-8');
  }
}
