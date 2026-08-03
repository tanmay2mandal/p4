import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {

    constructor(){
        const adapter= new PrismaMariaDb({
            user:"admin",
            host:"192.168.3.11",
            password:"admin@123",
            database:"placement_cycle",
            port:3306
        })
        super({adapter})
    }

    async onModuleInit() {
        await this.$connect();
    }
}
