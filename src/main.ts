import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ApiConfigService } from './shared/config/api-config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ApiConfigService);

  app.enableCors({
    origin: [config.frontendUrl, 'http://localhost:5173'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  });

  await app.listen(config.app.port || 3000);
}
bootstrap();
