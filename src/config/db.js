import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
    log: 
    process.env.NODE_ENV 
    ? ["query", "error", "warn"]
    : ["error"] 
});

const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Connected to Database via Prisma")
    } catch (error) {
        console.error(`Error connecting to database: ${error.message}`);
        process.exit(1);
    }
};

const disconnectDB = async () => {
    await prisma.$disconnect();
}

export {prisma, connectDB, disconnectDB};