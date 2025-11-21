export interface HealthCheckResult {
  status: 'healthy' | 'unhealthy' | 'degraded';
  timestamp: string;
  service: string;
  version: string;
  uptime: number;
  checks: {
    [key: string]: {
      status: 'pass' | 'fail';
      responseTime?: number;
      message?: string;
    };
  };
}

export const performHealthCheck = async (): Promise<HealthCheckResult> => {
  const startTime = Date.now();
  const checks: HealthCheckResult['checks'] = {};

  checks.memory = {
    status: 'pass',
    responseTime: Date.now() - startTime,
  };

  const allPassed = Object.values(checks).every((check) => check.status === 'pass');
  const anyFailed = Object.values(checks).some((check) => check.status === 'fail');

  return {
    status: anyFailed ? 'unhealthy' : allPassed ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    service: 'jira-summary-service',
    version: process.env.npm_package_version || '0.1.0',
    uptime: process.uptime(),
    checks,
  };
};

