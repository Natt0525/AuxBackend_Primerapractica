import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { static as serveStatic } from 'express';
import { join } from 'node:path';
import { AppModule } from './app.module.js';
import { scalarCustomCss } from './common/styles/scalar.styles.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Cine Aurora API')
    .setDescription(
      'API REST para administrar salas, cartelera, funciones, clientes y venta de boletos.',
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Pegue el access_token obtenido en POST /auth/login.',
      },
      'access-token',
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  app.use(
    '/scalar-assets',
    serveStatic(
      join(
        process.cwd(),
        'node_modules',
        '@scalar',
        'api-reference',
        'dist',
        'browser',
      ),
    ),
  );
  app.use(
    '/docs',
    apiReference({
      content: document,
      cdn: '/scalar-assets/standalone.js',
      theme: 'saturn',
      layout: 'modern',
      customCss: scalarCustomCss,
      pageTitle: 'Cine Aurora | API',
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`Cine Aurora disponible en http://localhost:${port}`);
  console.log(`Documentacion Scalar en http://localhost:${port}/docs`);
}

await bootstrap();
