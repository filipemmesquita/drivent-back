import bcrypt from 'bcrypt';
import faker from '@faker-js/faker';
import { AuthCredential } from '@prisma/client';
import { prisma } from '@/config';

export async function createUser(params: Partial<AuthCredential> = {}): Promise<AuthCredential> {
  const incomingPassword = params.password || faker.internet.password(6);
  const hashedPassword = await bcrypt.hash(incomingPassword, 10);
  const user = await prisma.user.create({
    data:{}
  })

  return prisma.authCredential.create({
    data: {
      userId: user.id,
      email: params.email || faker.internet.email(),
      password: hashedPassword,
    },
  });
}
