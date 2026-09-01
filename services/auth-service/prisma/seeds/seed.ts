import { PrismaClient, Role } from '../../generated/prisma';
import { password } from '@boiferi/shared';

const prisma = new PrismaClient();

async function main() {
  const superAdminExists = await prisma.user.findUnique({
    where: { phone: '01700000001' }
  });

  if (!superAdminExists) {
    await prisma.user.create({
      data: {
        name: 'Super Admin',
        email: 'superadmin@boiferi.com',
        phone: '01700000001',
        password: await password.hash('admin123'),
        role: Role.SUPER_ADMIN,
        isActive: true,
        isEmailVerified: true
      }
    });
    console.log('Super Admin seeded successfully (phone: 01700000001, pass: admin123)');
  }

  const adminExists = await prisma.user.findUnique({
    where: { phone: '01700000002' }
  });

  if (!adminExists) {
    await prisma.user.create({
      data: {
        name: 'Admin',
        email: 'admin@boiferi.com',
        phone: '01700000002',
        password: await password.hash('admin123'),
        role: Role.ADMIN,
        isActive: true,
        isEmailVerified: true
      }
    });
    console.log('Admin seeded successfully (phone: 01700000002, pass: admin123)');
  }

  const customerExists = await prisma.user.findUnique({
    where: { phone: '01700000003' }
  });

  if (!customerExists) {
    await prisma.user.create({
      data: {
        name: 'Test Customer',
        email: 'customer@boiferi.com',
        phone: '01700000003',
        password: await password.hash('customer123'),
        role: Role.CUSTOMER,
        isActive: true,
        isEmailVerified: true
      }
    });
    console.log('Customer seeded successfully (phone: 01700000003, pass: customer123)');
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
