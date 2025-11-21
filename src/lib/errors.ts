import { v4 as uuidv4 } from 'uuid';

export enum ErrorSeverity {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug',
}

export interface ErrorContext {
  correlationId: string;
  timestamp: string;
  operation: string;
  service: string;
  severity: ErrorSeverity;
  originalError?: Error;
  metadata?: Record<string, unknown>;
}

export class ServiceError extends Error {
  public readonly context: ErrorContext;

  constructor(
    message: string,
    operation: string,
    severity: ErrorSeverity = ErrorSeverity.ERROR,
    originalError?: Error,
    metadata?: Record<string, unknown>
  ) {
    super(message);
    this.name = this.constructor.name;
    this.context = {
      correlationId: uuidv4(),
      timestamp: new Date().toISOString(),
      operation,
      service: 'jira-summary-service',
      severity,
      originalError,
      metadata,
    };

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      message: this.message,
      correlationId: this.context.correlationId,
      timestamp: this.context.timestamp,
      operation: this.context.operation,
      service: this.context.service,
      severity: this.context.severity,
      metadata: this.context.metadata,
      stack: this.stack,
    };
  }
}

export class JiraApiError extends ServiceError {
  constructor(message: string, operation: string, originalError?: Error) {
    super(message, operation, ErrorSeverity.ERROR, originalError, {
      source: 'jira-api',
    });
  }
}

export class ValidationError extends ServiceError {
  constructor(message: string, operation: string, metadata?: Record<string, unknown>) {
    super(message, operation, ErrorSeverity.WARN, undefined, metadata);
  }
}

