import { prisma } from '@/config';
import { CreateGithubUserParams, CreateUserParams } from '@/services';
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

async function findGithubUserByEmail(email: string, select?: Prisma.AuthGithubSelect) {
  const params: Prisma.AuthGithubFindUniqueArgs = {
    where: {
      email,
    },
  };
  if (select) {
    params.select = select;
  }
  return prisma.authGithub.findUnique(params);
}

async function findGithubUserById(userId: number) {
  const params: Prisma.AuthGithubFindFirstArgs = {
    where: {
      userId,
    },
  };
  return prisma.authGithub.findFirst(params);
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

async function createGithubUser(user: CreateGithubUserParams) {
  const { id } = await prisma.user.create({
    data: {
      AuthGithub: {
        create: {
          email: user.email,
          githubId: user.githubId,
        },
      },
    },
  });

  return await findGithubUserById(id);
}

const userRepository = {
  findByEmail,
  create,
  createGithubUser,
  findGithubUserByEmail,
};

export default userRepository;
