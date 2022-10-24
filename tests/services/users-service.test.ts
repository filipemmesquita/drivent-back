import { init } from '@/app';
import { prisma } from '@/config';
import userService, { duplicatedEmailError } from '@/services/users-service';
import eventsService from '@/services/events-service';
import faker from '@faker-js/faker';
import bcrypt from 'bcrypt';
import { createUser as createUserSeed } from '../factories';
import { cleanDb } from '../helpers';

beforeAll(async () => {
  await init();
  await cleanDb();
});

describe('createUser', () => {
  it('should throw duplicatedUserError if there is a user with given email', async () => {
    const existingUser = await createUserSeed();

    try {
      await userService.createUser({
        email: existingUser.email,
        password: faker.internet.password(6),
      });
      fail('should throw duplicatedUserError');
    } catch (error) {
      const TypeError = {
        name: 'DuplicatedEmailError',
        message: 'There is already an user with given email',
      };
      expect(TypeError).toEqual(duplicatedEmailError());
    }
  });

  it('should create user when given email is unique', async () => {

    jest.spyOn(eventsService, 'isCurrentEventActive').mockImplementationOnce(():any => {
      return true
    })

    const user = await userService.createUser({
      email: faker.internet.email(),
      password: faker.internet.password(6),
    });

    
    const dbUser = await prisma.user.findUnique({
      where: {
        id: user.id,
      },
    });

    expect(user).toEqual(
      expect.objectContaining({
        id: dbUser.id,
        email: dbUser.email,
      }),
    );
  });

  it('should hash user password', async () => {
    const rawPassword = faker.internet.password(6);
    jest.spyOn(eventsService, 'isCurrentEventActive').mockImplementationOnce(():any => {
      return true
    })

    const user = await userService.createUser({
      email: faker.internet.email(),
      password: rawPassword,
    });

    const dbUser = await prisma.user.findUnique({
      where: {
        id: user.id,
      },
    });
    expect(dbUser.password).not.toBe(rawPassword);
    expect(await bcrypt.compare(rawPassword, dbUser.password)).toBe(true);
  });
});
