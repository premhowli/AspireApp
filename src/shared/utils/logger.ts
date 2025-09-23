export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export interface LoggerConfig {
  enableLogging: boolean;
  enableTimestamp: boolean;
  enablePrefix: boolean;
  prefix?: string;
}

const defaultConfig: LoggerConfig = {
  enableLogging: __DEV__,
  enableTimestamp: true,
  enablePrefix: true,
  prefix: 'API',
};

class Logger {
  private config: LoggerConfig;

  constructor(config: Partial<LoggerConfig> = {}) {
    this.config = { ...defaultConfig, ...config };
  }

  private formatMessage(level: LogLevel, message: string): string {
    if (!this.config.enableLogging) return '';

    let formattedMessage = message;

    if (this.config.enablePrefix) {
      formattedMessage = `[${this.config.prefix}] ${formattedMessage}`;
    }

    if (this.config.enableTimestamp) {
      const timestamp = new Date().toISOString();
      formattedMessage = `[${timestamp}] ${formattedMessage}`;
    }

    return formattedMessage;
  }

  info(message: string, data?: unknown): void {
    if (!this.config.enableLogging) return;
    console.log(this.formatMessage('info', message), data || '');
  }

  warn(message: string, data?: unknown): void {
    if (!this.config.enableLogging) return;
    console.warn(this.formatMessage('warn', message), data || '');
  }

  error(message: string, data?: unknown): void {
    if (!this.config.enableLogging) return;
    console.error(this.formatMessage('error', message), data || '');
  }

  debug(message: string, data?: unknown): void {
    if (!this.config.enableLogging) return;
    console.debug(this.formatMessage('debug', message), data || '');
  }

  updateConfig(newConfig: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }
}

// Create default logger instance
export const logger = new Logger();

// Create API-specific logger
export const apiLogger = new Logger({ prefix: 'API' });

// Create store-specific logger
export const storeLogger = new Logger({ prefix: 'STORE' });

// Create component-specific logger
export const componentLogger = new Logger({ prefix: 'COMPONENT' });

// Export the Logger class for custom instances
export { Logger };
