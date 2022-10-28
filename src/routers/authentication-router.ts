import { singInPost, redirectToGithub, signInWithGithub } from '@/controllers';
import { validateBody } from '@/middlewares';
import { signInSchema } from '@/schemas';
import { Router } from 'express';

const authenticationRouter = Router();

authenticationRouter.post('/sign-in', validateBody(signInSchema), singInPost);
authenticationRouter.get('/github', redirectToGithub);
authenticationRouter.get('/github/sign-in', signInWithGithub);

export { authenticationRouter };
