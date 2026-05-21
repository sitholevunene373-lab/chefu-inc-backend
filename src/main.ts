import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import * as dotenv from 'dotenv';

dotenv.config();
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const corsOrigins = [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://chefuinc.com',
    'https://www.chefuinc.com',
    'https://api.chefuinc.com',
  ];

  if (process.env.FRONTEND_URL) {
    corsOrigins.push(process.env.FRONTEND_URL);
  }

  const allowedBaseDomains = ['localhost', 'chefuinc.com'];

  app.enableCors({
    origin: (origin, callback) => {
      // Allow mobile apps, Postman, curl
      if (!origin) return callback(null, true);

      const exactMatch = corsOrigins.includes(origin);

      const subdomainMatch = allowedBaseDomains.some((domain) => {
        const regex = new RegExp(
          `^https?:\\/\\/(.*\\.)?${domain.replace('.', '\\.')}$`,
        );
        return regex.test(origin);
      });

      if (exactMatch || subdomainMatch) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },

    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['X-Total-Count', 'X-Page-Number'],
    maxAge: 3600,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.useGlobalFilters(new AllExceptionsFilter());

  const port = process.env.PORT ?? 3000;
  const nodeEnv = process.env.NODE_ENV || 'development';

  await app.listen(port);

  logger.log(`🚀 Backend running on port ${port}`);
  logger.log(`📍 Environment: ${nodeEnv}`);
  logger.log(`🌐 CORS enabled for chefuinc.com + subdomains`);
}

bootstrap().catch((error) => {
  console.error('❌ Failed to start application:', error);
  process.exit(1);
});