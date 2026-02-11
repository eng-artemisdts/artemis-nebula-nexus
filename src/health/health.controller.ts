import { Controller, Get } from '@nestjs/common';

/**
 * Endpoint de health check para o ALB e ECS.
 * O ALB chama GET /health para saber se o container está saudável.
 */
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
