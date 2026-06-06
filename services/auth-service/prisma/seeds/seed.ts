import { PrismaClient, Role } from '@prisma/client';
import { password } from '@boiferi/shared';

const prisma = new PrismaClient();

async function main() {
  const adminExists = await prisma.user.findUnique({
    where: { email: 'admin@boiferi.com' }
  });

  if (!adminExists) {
    await prisma.user.create({
      data: {
        email: 'admin@boiferi.com',
        password: await password.hash('Admin@123'),
        role: Role.SUPER_ADMIN,
        isActive: true,
        isEmailVerified: true
      }
    });
    console.log('Super Admin seeded successfully');
  }

  const customerExists = await prisma.user.findUnique({
    where: { email: 'customer@boiferi.com' }
  });

  if (!customerExists) {
    await prisma.user.create({
      data: {
        email: 'customer@boiferi.com',
        password: await password.hash('Customer@123'),
        role: Role.CUSTOMER,
        isActive: true,
        isEmailVerified: true
      }
    });
    console.log('Customer seeded successfully');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
