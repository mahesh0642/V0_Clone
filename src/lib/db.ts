import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient} from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as{
    prisma: PrismaClient | undefined
};

function createPrismaClient(){
    const uri = process.env.DATABASE_URL;
    if(!uri){
        throw new Error("DATABASE_URL is not set");
    }
    const adapter = new PrismaPg({connectionString: uri});
    return new PrismaClient({adapter});
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if(process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;