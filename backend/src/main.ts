import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const port=process.env.PORT ?? 3002;
  app.useGlobalPipes(
    new ValidationPipe()
  )
 app.enableCors({
    origin: "http://localhost:3001",
    credentials: true,
  });
  app.useStaticAssets(
    join(process.cwd(), 'uploads'),
    {
      prefix: '/uploads/',
    }
  );
  await app.listen(port);
  console.log(port);
}
bootstrap();
