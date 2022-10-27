import qs from 'query-string';
import axios from 'axios';
import { createGithubUser } from '..';
import userRepository from '@/repositories/user-repository';
import { unauthorizedError } from '@/errors';
import authenticationService from '.';

export async function createOrSignInWithGithub(code: string) {
  const tokenGithub = await exchangeCodeForAccessToken(code);
  const { email, id } = await fetchUser(tokenGithub as string);

  if (!email || !id) {
    throw unauthorizedError();
  }

  let githubUser = await userRepository.findGithubUserByEmail(email);
  if (!githubUser) {
    githubUser = await createGithubUser({ email, githubId: id });
  }

  const token = await authenticationService.createSession(githubUser.userId);

  const dataUser = {
    token,
    email,
    userId: githubUser.userId,
  };
  const queryStrings = qs.stringify(dataUser);
  const urlCallback = `http://localhost:3000/dashboard?${queryStrings}`;

  return urlCallback;
}

async function exchangeCodeForAccessToken(code: string) {
  const body = {
    grant_type: 'authorization_code',
    client_id: process.env.CLIENT_ID,
    client_secret: process.env.CLIENT_SECRET,
    code,
  };
  const { data } = await axios.post('https://github.com/login/oauth/access_token', body, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const parsedData = qs.parse(data);
  return parsedData.access_token;
}

async function fetchUser(token: string) {
  const response = await axios.get('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

export async function getUrlGithub() {
  const GITHUB_AUTH_URL = 'https://github.com/login/oauth/authorize';

  const params = {
    response_type: 'code',
    scope: 'user public_repo',
    client_id: process.env.CLIENT_ID,
    redirect_uri: process.env.REDIRECT_URL,
    state: 'driventss',
  };

  const queryStrings = qs.stringify(params);
  const authorizationUrl = `${GITHUB_AUTH_URL}?${queryStrings}`;

  return authorizationUrl;
}
