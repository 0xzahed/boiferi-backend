import winston from 'winston';

const { combine, timestamp, json, errors, printf, colorize, align } = winston.format;

const isDev = process.env.NODE_ENV === 'development';

const levelEmoji: Record<string, string> = {
  error: '🔴',
  warn: '🟡',
  info: '🟢',
  debug: '🔵',
  verbose: '⚪'
};

const serviceColors: Record<string, string> = {
  Auth: '\x1b[36m',
  User: '\x1b[35m',
  Book: '\x1b[32m',
  Category: '\x1b[33m',
  Cart: '\x1b[34m',
  Order: '\x1b[31m',
  Payment: '\x1b[90m',
  Review: '\x1b[95m',
  Notification: '\x1b[96m',
  Gateway: '\x1b[94m'
};

const resetColor = '\x1b[0m';

const devFormat = printf(({ level, message, timestamp, service, stack, ...metadata }) => {
  const emoji = levelEmoji[level] || '•';
  const svcColor = (service && serviceColors[service as string]) || '\x1b[37m';
  const svc = service && service !== 'unknown' ? `${svcColor}[${service}]${resetColor}` : '';
  let msg = `${timestamp} ${emoji} ${svc} ${message}`;
  if (Object.keys(metadata).length > 0) {
    const metaStr = Object.entries(metadata)
      .filter(([k]) => k !== 'service')
      .map(([k, v]) => `${k}=${v}`)
      .join(' ');
    if (metaStr) msg += ` | ${metaStr}`;
  }
  if (stack) {
    msg += `\n${stack}`;
  }
  return msg;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  defaultMeta: { service: process.env.SERVICE_NAME || 'unknown' },
  format: combine(
    timestamp({ format: 'HH:mm:ss' }),
    errors({ stack: true }),
    isDev ? colorize() : json()
  ),
  transports: [
    new winston.transports.Console({
      format: isDev
        ? combine(colorize(), timestamp({ format: 'HH:mm:ss' }), devFormat)
        : combine(timestamp(), json())
    })
  ],
  exceptionHandlers: [
    new winston.transports.Console()
  ],
  rejectionHandlers: [
    new winston.transports.Console()
  ]
});

if (!isDev) {
  logger.add(new winston.transports.File({
    filename: 'logs/error.log',
    level: 'error',
    format: combine(timestamp(), json())
  }));
  logger.add(new winston.transports.File({
    filename: 'logs/combined.log',
    format: combine(timestamp(), json())
  }));
}
