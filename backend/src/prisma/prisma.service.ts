import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

/**
 * Extract the direct database URL from a prisma+postgres:// URL
 * The API key contains base64-encoded JSON with the direct database URL
 */
function getDirectDatabaseUrl(databaseUrl: string): string {
  // If it's a prisma+postgres URL, extract the direct connection from the API key
  if (databaseUrl.startsWith('prisma+postgres://')) {
    try {
      const url = new URL(databaseUrl);
      const apiKey = url.searchParams.get('api_key');
      if (apiKey) {
        const decoded = JSON.parse(Buffer.from(apiKey, 'base64').toString());
        if (decoded.databaseUrl) {
          return decoded.databaseUrl;
        }
      }
    } catch (e) {
      console.warn('Failed to parse prisma+postgres URL, using as-is:', e);
    }
  }

  // Return the URL as-is if it's already a direct connection
  return databaseUrl;
}

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private pool: Pool;

  constructor() {
    const directUrl = getDirectDatabaseUrl(process.env.DATABASE_URL || '');
    const pool = new Pool({ connectionString: directUrl });
    const adapter = new PrismaPg(pool);

    super({ adapter });

    this.pool = pool;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
    await this.pool.end();
  }
}
