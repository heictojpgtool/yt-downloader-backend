import { Injectable } from '@nestjs/common';

interface RateLimitInfo {
  count: number;
  resetAt: Date;
  limit: number;
}

@Injectable()
export class RateLimitService {
  private rateLimits: Map<string, RateLimitInfo> = new Map();

  constructor() {
    setInterval(() => this.cleanupExpiredLimits(), 60 * 1000);
  }

  async checkRateLimit(apiKeyId: string): Promise<{
    isAllowed: boolean;
    limit: number;
    remaining: number;
    resetAt: Date;
  }> {
    const limit = 100;
    const now = new Date();
    const rateLimitInfo = this.rateLimits.get(apiKeyId);

    if (!rateLimitInfo || rateLimitInfo.resetAt < now) {
      const resetAt = new Date(now.getTime() + 60 * 1000);
      this.rateLimits.set(apiKeyId, { count: 1, resetAt, limit });
      return { isAllowed: true, limit, remaining: limit - 1, resetAt };
    }

    if (rateLimitInfo.count >= rateLimitInfo.limit) {
      return {
        isAllowed: false,
        limit: rateLimitInfo.limit,
        remaining: 0,
        resetAt: rateLimitInfo.resetAt,
      };
    }

    rateLimitInfo.count++;
    return {
      isAllowed: true,
      limit: rateLimitInfo.limit,
      remaining: rateLimitInfo.limit - rateLimitInfo.count,
      resetAt: rateLimitInfo.resetAt,
    };
  }

  private cleanupExpiredLimits() {
    const now = new Date();
    for (const [key, info] of this.rateLimits.entries()) {
      if (info.resetAt < now) {
        this.rateLimits.delete(key);
      }
    }
  }
}
