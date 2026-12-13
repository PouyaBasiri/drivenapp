import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from './index';

const adapter = new PrismaPg(config.databaseUrl);
const prisma = new PrismaClient({ adapter });

export default prisma;