import { ENV } from '../config/env';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

function log(level: LogLevel, message: string, data?: unknown): void {
  if (ENV.NODE_ENV === 'test') return;

  const timestamp = new Date().toISOString();
  const icons: Record<LogLevel, string> = {
    info: 'ℹ️',
    warn: '⚠️',
    error: '❌',
    debug: '🐛',
  };

  const output = `[${timestamp}] ${icons[level]} ${message}`;

  if (level === 'error') {
    console.error(output, data || '');
  } else if (level === 'warn') {
    console.warn(output, data || '');
  } else {
    console.log(output, data || '');
  }
}

export const logger = {
  info: (msg: string, data?: unknown) => log('info', msg, data),
  warn: (msg: string, data?: unknown) => log('warn', msg, data),
  error: (msg: string, data?: unknown) => log('error', msg, data),
  debug: (msg: string, data?: unknown) => {
    if (ENV.NODE_ENV === 'development') log('debug', msg, data);
  },
};
