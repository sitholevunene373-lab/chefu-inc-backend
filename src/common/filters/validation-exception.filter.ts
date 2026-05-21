import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const exceptionResponse = exception.getResponse() as any;

    const validationErrors = exceptionResponse?.message || [];

    response.status(400).json({
      success: false,
      error: 'Validation failed',
      message: 'Request validation failed',
      errors: Array.isArray(validationErrors)
        ? validationErrors
        : [validationErrors],
      timestamp: new Date().toISOString(),
    });
  }
}
