import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Habilita CORS para o frontend conectar
  app.enableCors({
    origin: true, // em produção defina os domínios permitidos
    credentials: true,
  });
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`API WebSocket rodando em http://localhost:${port}`);
}

bootstrap();
