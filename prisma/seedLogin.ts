import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedLoginType() {
  await prisma.loginType.upsert({
    where: {
      name: 'Login With Credentials',
    },
    update: {},
    create: {
      name: 'Login With Credentials',
    },
  });
  await prisma.loginType.upsert({
    where: {
      name: 'Login With Github',
    },
    update: {},
    create: {
      name: 'Login With Github',
    },
  });
}
