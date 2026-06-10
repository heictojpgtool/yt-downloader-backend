import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class ApiKeyService {
  private readonly adminApiKey: string;
  private readonly maxDuration: number;

  constructor(private configService: ConfigService) {
    this.adminApiKey = this.configService.get<string>('ADMIN_API_KEY', 'dev-key-change-in-production');
    this.maxDuration = this.configService.get<number>('MAX_DURATION', 1800);
  }

  async validateApiKey(key: string, req: Request) {
    if (!key || key !== this.adminApiKey) {
      throw new UnauthorizedException('Invalid API key');
    }

    return {
      id: 'admin-key',
      key: this.adminApiKey,
      name: 'Admin API Key',
      user: { id: 'admin', email: 'admin@local', name: 'Admin', isAdmin: true, isBlocked: false },
      maxDuration: this.maxDuration,
      rateLimit: 100,
    };
  }
}
