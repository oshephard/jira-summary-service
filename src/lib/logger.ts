import winston from 'winston';

const isProduction = process.env.NODE_ENV === 'production';

const productionFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

const developmentFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.colorize(),
  winston.format.printf(({ level, message, timestamp, ...meta }) => {
    const metaStr = Object.keys(meta).length ? JSON.stringify(meta, null, 2) : '';
    return `${timestamp} [${level}]: ${message} ${metaStr}`;
  })
);

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: isProduction ? productionFormat : developmentFormat,
  transports: [new winston.transports.Console()],
  exitOnError: false,
});

export interface LogContext {
  correlationId?: string;
  operation: string;
  [key: string]: unknown;
}

export const createContextLogger = (baseContext: Partial<LogContext>) => ({
  error: (message: string, context?: Partial<LogContext>): void => {
    logger.error(message, { ...baseContext, ...context });
  },
  warn: (message: string, context?: Partial<LogContext>): void => {
    logger.warn(message, { ...baseContext, ...context });
  },
  info: (message: string, context?: Partial<LogContext>): void => {
    logger.info(message, { ...baseContext, ...context });
  },
  debug: (message: string, context?: Partial<LogContext>): void => {
    logger.debug(message, { ...baseContext, ...context });
  },
});

