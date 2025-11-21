import { ServiceError, JiraApiError, ValidationError, ErrorSeverity } from '../../src/lib/errors';

describe('ServiceError', () => {
  it('should create error with correlation ID and timestamp', () => {
    const error = new ServiceError('Test error', 'test-operation');

    expect(error.message).toBe('Test error');
    expect(error.context.correlationId).toBeDefined();
    expect(error.context.timestamp).toBeDefined();
    expect(error.context.operation).toBe('test-operation');
    expect(error.context.service).toBe('jira-summary-service');
    expect(error.context.severity).toBe(ErrorSeverity.ERROR);
  });

  it('should include original error when provided', () => {
    const originalError = new Error('Original error');
    const error = new ServiceError(
      'Wrapped error',
      'test-operation',
      ErrorSeverity.ERROR,
      originalError
    );

    expect(error.context.originalError).toBe(originalError);
  });

  it('should include metadata when provided', () => {
    const metadata = { userId: '123', action: 'fetch' };
    const error = new ServiceError(
      'Test error',
      'test-operation',
      ErrorSeverity.ERROR,
      undefined,
      metadata
    );

    expect(error.context.metadata).toEqual(metadata);
  });

  it('should serialize to JSON without PII', () => {
    const error = new ServiceError('Test error', 'test-operation');
    const json = error.toJSON();

    expect(json.name).toBe('ServiceError');
    expect(json.message).toBe('Test error');
    expect(json.correlationId).toBeDefined();
    expect(json.timestamp).toBeDefined();
    expect(json.operation).toBe('test-operation');
    expect(json.service).toBe('jira-summary-service');
    expect(json.severity).toBe(ErrorSeverity.ERROR);
  });
});

describe('JiraApiError', () => {
  it('should extend ServiceError with JIRA-specific metadata', () => {
    const error = new JiraApiError('JIRA API failed', 'fetch-issues');

    expect(error).toBeInstanceOf(ServiceError);
    expect(error.message).toBe('JIRA API failed');
    expect(error.context.metadata?.source).toBe('jira-api');
    expect(error.context.severity).toBe(ErrorSeverity.ERROR);
  });

  it('should wrap original error', () => {
    const originalError = new Error('Network timeout');
    const error = new JiraApiError('JIRA API failed', 'fetch-issues', originalError);

    expect(error.context.originalError).toBe(originalError);
  });
});

describe('ValidationError', () => {
  it('should create validation error with WARN severity', () => {
    const error = new ValidationError('Invalid input', 'validate-request', {
      field: 'email',
    });

    expect(error).toBeInstanceOf(ServiceError);
    expect(error.context.severity).toBe(ErrorSeverity.WARN);
    expect(error.context.metadata?.field).toBe('email');
  });
});

