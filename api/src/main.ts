import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // Checks every incoming body against its DTO.
  // whitelist: true removes any field the DTO doesn't declare.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Lets a frontend on another address call this API.
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();