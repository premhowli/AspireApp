export const appConfig = {
  appName: 'aspireApp',
  environment: process.env.NODE_ENV ?? 'development',
  api: {
    // Change ONLY the host to match your LAN IP when running the mock server locally
    // e.g., 192.168.1.10 or 10.0.2.2 for Android emulator
    host: '192.168.29.17',
    port: 3001,
    basePath: '/api',
    get baseURL(): string {
      return `http://${this.host}:${this.port}${this.basePath}`;
    },
  },
} as const;

export type AppEnvironment = typeof appConfig.environment;


