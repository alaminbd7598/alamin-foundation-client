import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { betterAuth } from 'better-auth';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { jwt } from 'better-auth/plugins';
import { MongoClient, type Db } from 'mongodb';
import { validateName, validatePassword, validatePhoto } from './validation';

const siteUrl =
  process.env.BETTER_AUTH_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

function createAuth(db: Db) {
  return betterAuth({
    appName: 'Alamin Foundation',
    baseURL: siteUrl,
    database: mongodbAdapter(db),
    emailAndPassword: { enabled: true, minPasswordLength: 6 },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID || '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        prompt: 'select_account',
      },
    },
    hooks: {
      // The forms check these rules too, but a request can skip the form.
      before: createAuthMiddleware(async (ctx) => {
        const signUp = ctx.path === '/sign-up/email';
        const update = ctx.path === '/update-user';
        if (!signUp && !update) return;
        const { name, image, password } = ctx.body ?? {};
        const problem =
          (signUp || name !== undefined ? validateName(String(name ?? '')) : undefined) ||
          (image ? validatePhoto(String(image)) : undefined) ||
          (signUp ? validatePassword(String(password ?? '')).message : undefined);
        if (problem) throw new APIError('BAD_REQUEST', { message: problem });
      }),
    },
    plugins: [
      // The Express API verifies this token with the public keys at /api/auth/jwks.
      jwt({
        jwt: {
          issuer: siteUrl,
          audience: siteUrl,
          expirationTime: '15m',
          definePayload: ({ user }) => ({
            email: user.email,
            name: user.name,
            image: user.image ?? '',
          }),
        },
      }),
    ],
  });
}

let auth: Promise<ReturnType<typeof createAuth>> | null = null;

// Connects on first use. A failed attempt is forgotten, so the next request tries again.
export function getAuth() {
  auth ??= (async () => {
    // The password can stay out of the address: write <password> there and set MONGODB_PASSWORD.
    const uri = process.env.MONGODB_URI?.replace('<password>', () =>
      encodeURIComponent(process.env.MONGODB_PASSWORD ?? '')
    );
    if (!uri) throw new Error('MONGODB_URI is not set.');
    const client = await new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    }).connect();
    return createAuth(client.db(process.env.DB_NAME || 'alamin_foundation'));
  })().catch((error) => {
    auth = null;
    throw error;
  });
  return auth;
}
