"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
function getDirectDatabaseUrl(databaseUrl) {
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
        }
        catch (e) {
            console.warn('Failed to parse prisma+postgres URL, using as-is:', e);
        }
    }
    return databaseUrl;
}
let PrismaService = class PrismaService extends client_1.PrismaClient {
    pool;
    constructor() {
        console.log('[PrismaService] Initializing...');
        const connectionString = process.env.DATABASE_URL || '';
        const directUrl = getDirectDatabaseUrl(connectionString);
        console.log('[PrismaService] Using connection string:', directUrl.replace(/:[^:@]*@/, ':****@'));
        const pool = new pg_1.Pool({ connectionString: directUrl });
        const adapter = new adapter_pg_1.PrismaPg(pool);
        super({ adapter });
        this.pool = pool;
    }
    async onModuleInit() {
        console.log('[PrismaService] Connecting to database...');
        try {
            await this.$connect();
            console.log('[PrismaService] Connected successfully');
        }
        catch (error) {
            console.error('[PrismaService] Connection failed:', error);
            throw error;
        }
    }
    async onModuleDestroy() {
        await this.$disconnect();
        await this.pool.end();
    }
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], PrismaService);
//# sourceMappingURL=prisma.service.js.map