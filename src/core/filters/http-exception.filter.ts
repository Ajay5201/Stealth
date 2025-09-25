import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { randomUUID } from 'crypto';
import { MongoServerError } from 'mongodb';

/**
 * Global HTTP exception filter
 * Handles all exceptions thrown in the application
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    console.log('Exception filter caught an error:', exception);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const traceId = randomUUID();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorMessage = 'Internal server error';
    let errorName = 'Internal Server Error';
    let validationErrors = undefined;

    // Handle MongoDB duplicate key error
    if (exception instanceof MongoServerError && exception.code === 11000) {
      status = HttpStatus.BAD_REQUEST;
      errorName = 'Duplicate Key Error';
      const field = Object.keys(exception.keyValue)[0];
      errorMessage = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists.`;
    }
    // Handle HTTP exceptions
    else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as any;

      if (typeof exceptionResponse === 'object') {
        errorMessage = exceptionResponse.message || exception.message;
        errorName = exceptionResponse.error || exception.name;

        if (Array.isArray(exceptionResponse.message)) {
          errorMessage = 'Validation failed';
          validationErrors = exceptionResponse.message.map(msg => {
            const parts = msg.split(': ');
            return {
              field: parts[0],
              message: parts[1] || msg,
            };
          });
        }
      } else {
        errorMessage = exception.message;
        errorName = exception.name;
      }
    }
    // Handle generic errors
    else if (exception instanceof Error) {
      errorMessage = exception.message;
      errorName = exception.name;
    }

    // Build error response
    const errorResponse: any = {
      statusCode: status,
      message: errorMessage,
      error: errorName,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      traceId: traceId,
    };

    if (validationErrors) {
      errorResponse.errors = validationErrors;
    }

    if (process.env.NODE_ENV === 'production' && status === HttpStatus.INTERNAL_SERVER_ERROR) {
      errorResponse.message = 'Internal server error';
    }

    this.logger.error(
      `[${traceId}] ${request.method} ${request.url} ${status}: ${errorMessage}`,
      exception instanceof Error ? exception.stack : String(exception),
    );

    response.status(status).json(errorResponse);
  }
}
