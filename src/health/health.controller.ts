import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Public() // bypass global JwtAuthGuard
  @Get()
  async health() {
    return {
      status: 'ok',
      database: await this.healthService.checkDatabase(),
      timestamp: new Date().toISOString(),
    };
  }
}
