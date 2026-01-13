import { PrismaClient } from '@prisma/client';

// 1. Extend the global scope to include a prisma client instance
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

// 2. Reuse the existing instance or create a new one
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient();

// 3. In development, store the prisma instance globally
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// 4. Export the single instance for use throughout your application
export default prisma;
