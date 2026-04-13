import { PrismaClient } from "@prisma/client";

const globalForPrisma = global;

// Force clear cached local instance to attach to new Atlas Cloud URL
if (globalForPrisma.prisma) {
  // Re-instantiate explicitly
  globalForPrisma.prisma = undefined;
}

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "mongodb+srv://career:cg1234@cluster0.jvkpao6.mongodb.net/careerguru?retryWrites=true&w=majority",
    },
  },
});

if (process.env.NODE_ENV !== "production")
  globalForPrisma.prisma = prisma;
