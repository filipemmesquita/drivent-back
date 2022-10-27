import qs from 'query-string';

export async function signInWithGithub(code: string) {
  return {
    user: 'example',
    token: 'example',
  };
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
