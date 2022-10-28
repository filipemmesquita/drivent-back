import authenticationService, { SignInParams } from '@/services/authentication-service';
import * as authGithub from '@/services/authentication-service/authGithub';

import { Request, Response } from 'express';
import httpStatus from 'http-status';

export async function singInPost(req: Request, res: Response) {
  const { email, password } = req.body as SignInParams;

  const result = await authenticationService.signIn({ email, password });

  res.status(httpStatus.OK).send(result);
}

export async function redirectToGithub(req: Request, res: Response) {
  const url = await authGithub.getUrlGithub();
  res.redirect(url);
}

export async function signInWithGithub(req: Request, res: Response) {
  const code = req.query.code;

  const userData = await authGithub.createOrSignInWithGithub(code as string);

  res.send(userData);
}
