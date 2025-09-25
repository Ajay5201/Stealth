// import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './core/guards/auth.guard';
import { NestFactory, Reflector } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './core/filters/http-exception.filter';
import { ResponseInterceptor } from './core/interceptors/response.interceptor';
import { SuccessObjectResponseDto } from './common/dto/success/success-object-response.dto';
import {
  ErrorResponseDto,
  SuccessArrayResponseDto,
  SuccessMessageResponseDto,
  SuccessPaginatedResponseDto,
} from './common/dto';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const reflector = app.get(Reflector);
  // const jwtService = app.get(JwtService);

  process.on('uncaughtException', error => {
    console.error('Uncaught Exception:', error);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'Reason:', reason);
  });

  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization', 'x-refresh-token', 'x-device-id'],
    credentials: true,
  });

  // Apply global pipes, filters, and interceptors
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());


  // Set up Swagger documentation
  // Inside the bootstrap function, update the Swagger setup
  const options = {
    swaggerOptions: {
      persistAuthorization: true,
    },
  };

  const config = new DocumentBuilder()
    .setTitle('NestJS API')
    .setDescription('NestJS API Documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config, {
    extraModels: [
      SuccessObjectResponseDto,
      SuccessArrayResponseDto,
      SuccessPaginatedResponseDto,
      SuccessMessageResponseDto,
      ErrorResponseDto,
    ],
  });
  SwaggerModule.setup('api/docs', app, document, options);

  // Start the server
  const port = 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
  console.log(`Swagger is running on: http://localhost:${port}/api/docs`);
}

bootstrap();
