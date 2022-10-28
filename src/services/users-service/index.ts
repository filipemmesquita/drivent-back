import { cannotEnrollBeforeStartDateError } from '@/errors';
import userRepository from '@/repositories/user-repository';
import { AuthCredential, AuthGithub, User } from '@prisma/client';
import bcrypt from 'bcrypt';
import eventsService from '../events-service';
import { duplicatedEmailError } from './errors';

async function createUser({ email, password }: CreateUserParams) {
  await canEnrollOrFail();

  await validateUniqueEmail(email);

  const hashedPassword = await bcrypt.hash(password, 12);
  const { id } = await userRepository.create({
    email,
    password: hashedPassword,
  });
  return { id, email };
}

async function createGithubUser({ email, githubId }: CreateGithubUserParams) {
  await canEnrollOrFail();

  return await userRepository.createGithubUser({
    email,
    githubId,
  });
}

async function validateUniqueEmail(email: string) {
  const userWithSameEmail = await userRepository.findByEmail(email);
  const githubUserWithSameEmail = await userRepository.findGithubUserByEmail(email);

  if (githubUserWithSameEmail || userWithSameEmail) {
    throw duplicatedEmailError();
  }
}

async function findGithubUserByEmail(email: string) {
  const user = await userRepository.findGithubUserByEmail(email);
  return user;
}

async function canEnrollOrFail() {
  const canEnroll = await eventsService.isCurrentEventActive();

  if (!canEnroll) {
    throw cannotEnrollBeforeStartDateError();
  }
}

export type CreateUserParams = Pick<AuthCredential, 'email' | 'password'>;
export type CreateGithubUserParams = Pick<AuthGithub, 'email' | 'githubId'>;

const userService = {
  createUser,
  createGithubUser,
  findGithubUserByEmail,
};

export * from './errors';
export default userService;
