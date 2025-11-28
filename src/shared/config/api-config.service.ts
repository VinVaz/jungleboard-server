import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import parse from 'parse-duration';

@Injectable()
export class ApiConfigService {
  constructor(private readonly config: ConfigService) {}

  private getString(key: string): string {
    const value = this.config.get<string>(key);
    if (!value) {
      throw new Error(`Missing environment variable: ${key}`);
    }
    return value;
  }

  private getDuration(key: string): string {
    const value = this.getString(key);

    if (parse(value) === null) {
      throw new Error(
        `Environment variable ${key} must be a duration string (e.g., "1d", "10m", "30s"). Received: ${value}`,
      );
    }

    return value;
  }

  get auth() {
    const exp = this.getString('JWT_EXPIRES_IN');
    const ms = parse(exp);

    if (!ms) {
      throw new Error(
        `Invalid JWT_EXPIRES_IN value "${exp}". Examples: "1d", "10h", "30m"`,
      );
    }

    return {
      jwtSecret: this.getString('JWT_SECRET'),
      expiresInSeconds: Math.floor(ms / 1000),
    };
  }

  get databaseUrl(): string {
    return this.getString('DATABASE_URL');
  }

  // ✅ Read port from `APP_PORT`
  get app() {
    return {
      port: parseInt(this.getString('APP_PORT'), 10),
    };
  }

  // ✅ Read frontend URL from `FRONTEND_URL`
  get frontendUrl() {
    return this.getString('FRONTEND_URL');
  }
}
