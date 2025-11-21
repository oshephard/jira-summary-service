export interface AppConfig {
  nodeEnv: string;
  logLevel: string;
  jira: {
    baseUrl: string;
    apiToken: string;
    email: string;
  };
  service: {
    port: number;
    timeoutMs: number;
  };
}

const requiredEnvVars = ['JIRA_BASE_URL', 'JIRA_API_TOKEN', 'JIRA_EMAIL'];

const validateConfig = (): void => {
  const missing = requiredEnvVars.filter((varName) => !process.env[varName]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

export const getConfig = (): AppConfig => {
  validateConfig();

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    logLevel: process.env.LOG_LEVEL || 'info',
    jira: {
      baseUrl: process.env.JIRA_BASE_URL!,
      apiToken: process.env.JIRA_API_TOKEN!,
      email: process.env.JIRA_EMAIL!,
    },
    service: {
      port: parseInt(process.env.SERVICE_PORT || '3000', 10),
      timeoutMs: parseInt(process.env.SERVICE_TIMEOUT_MS || '30000', 10),
    },
  };
};

