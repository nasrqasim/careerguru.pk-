const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "mongodb+srv://career:cg1234@cluster0.jvkpao6.mongodb.net/careerguru?retryWrites=true&w=majority",
    },
  },
});

async function makeAdmin() {
  const email = "careergurupak@gmail.com";
  const password = "Career#9854";
  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      role: "admin",
      password: hashedPassword
    },
    create: {
      name: "Super Admin",
      email,
      password: hashedPassword,
      role: "admin"
    }
  });

  console.log("Super Admin Ready:", admin.email, admin.role);
}

makeAdmin().catch(console.error).finally(() => prisma.$disconnect());
