import {
  Controller,
  Get,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiKeyService } from './api-key.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Request } from 'express';
import { Public } from './public.decorator';

@ApiTags('API Keys')
@Controller('api-keys')
export class ApiKeyController {
  constructor(private readonly apiKeyService: ApiKeyService) {}

  @Get('validate')
  @Public()
  @ApiOperation({ summary: 'Validate an API key' })
  @ApiResponse({ status: 200, description: 'API key is valid' })
  async validateApiKey(@Req() req: Request) {
    const apiKey = this.extractApiKey(req);
    if (!apiKey) {
      throw new UnauthorizedException('API key is required');
    }
    return this.apiKeyService.validateApiKey(apiKey, req);
  }

  private extractApiKey(request: Request): string | undefined {
    const authHeader = request.header('Authorization');
    if (authHeader?.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }
    const queryApiKey = request.query['api_key'];
    if (queryApiKey && typeof queryApiKey === 'string') {
      return queryApiKey;
    }
    return request.header('X-API-Key');
  }
}
