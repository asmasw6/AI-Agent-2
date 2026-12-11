import {Module} from '@nestjs/common';
import {ToolRegistryService} from './tool_registry.service';

@Module({
  providers: [ToolRegistryService],
  exports: [ToolRegistryService],
})
export class ToolsModule {}