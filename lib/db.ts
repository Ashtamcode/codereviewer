import { PrismaClient } from "./generated/prisma/client";
import {PrismaPg} from "@prisma/adapter-pg";


const adapter = new PrismaPg({
    connectionString:process.env.DATABASE_URL
})

const primsaClientSinglton = () =>{
    return new PrismaClient({adapter});
}

declare const globalThis:{
    prismaGlobal:ReturnType<typeof primsaClientSinglton>;
} & typeof global;

const prisma = globalThis.prismaGlobal || primsaClientSinglton();

if(process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;

export default prisma;