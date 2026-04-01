import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
    constructor() {
        const databaseUrl = process.env.DATABASE_URL;
        if (!databaseUrl) {
            throw new Error('DATABASE_URL is required to initialize Prisma');
        }

        super({
            adapter: new PrismaPg({
                connectionString: databaseUrl,
            }),
        });
    }

    async onModuleInit() {
        await this.$connect();
    }
}
