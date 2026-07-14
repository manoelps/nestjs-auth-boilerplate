import { PrismaService } from 'src/prisma/prisma.service';

const prisma = new PrismaService();

async function main() {
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'emailexemplo@gmail.com' },
      update: { firstName: 'Email' },
      create: {
        email: 'emailexemplo@gmail.com',
        firstName: 'Email',
        lastName: 'Exemplo',
        role: 'ADMIN',
      },
    }),
  ]);

  console.log(`Seeded ${users.length} users.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
