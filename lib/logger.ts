type LogLevel = 'info' | 'warn' | 'error' | 'debug'

class Logger {
  private formatMessage(level: LogLevel, message: string, data?: any): string {
    const timestamp = new Date().toISOString()
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`
    return data ? `${prefix} ${message} ${JSON.stringify(data)}` : `${prefix} ${message}`
  }

  info(message: string, data?: any): void {
    if (process.env.NODE_ENV !== 'production') {
      console.log(this.formatMessage('info', message, data))
    }
  }

  warn(message: string, data?: any): void {
    console.warn(this.formatMessage('warn', message, data))
  }

  error(message: string, error?: any): void {
    console.error(this.formatMessage('error', message, error))
  }

  debug(message: string, data?: any): void {
    if (process.env.NODE_ENV === 'development') {
      console.debug(this.formatMessage('debug', message, data))
    }
  }
}

export const logger = new Logger()
