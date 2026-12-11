import { Controller, Post, Body, BadRequestException} from '@nestjs/common';
import { AgentsService } from './agents.service';
@Controller('agents')


export class AgentsController {
    constructor(private readonly agentsService: AgentsService) {}

    @Post('chat')
    async chat(@Body() body: {message: string, sessionId:string}) {
        if(typeof body.message !== 'string' || !body.message.trim()) {
            throw new BadRequestException('Message must be a non-empty string');
        }
        return this.agentsService.run(body.message, body.sessionId);
    }
}
