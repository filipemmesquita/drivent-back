import { prisma } from '@/config';
import { CreateUserParams } from '@/services';
import { Prisma } from '@prisma/client';

async function findByEmail(email: string, select?: Prisma.AuthCredentialSelect) {
  const params: Prisma.AuthCredentialFindUniqueArgs = {
    where: {
      email,
    },
  };
  if (select) {
    params.select = select;
  }

  return prisma.authCredential.findUnique(params);
}

async function create(user: CreateUserParams) {
  return await prisma.user.create({
    data: {
      AuthCredential: {
        create: {
          email: user.email,
          password: user.password,
        },
      },
    },
  });
}

const userRepository = {
  findByEmail,
  create,
};

export default userRepository;
