import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { MongoClient } from 'mongodb';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { initUserBoard } from '../init-user-boards';

const client = new MongoClient(process.env.MONGODB_URL!);
const db = client.db();
export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          if (user.id) {
            await initUserBoard(user.id);
          }
        },
      },
    },
  },
});

export async function getSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
}

export async function signOut() {
  const res = await auth.api.signOut({
    headers: await headers(),
  });

  if (res.success) {
    redirect('/sign-in');
  }
}
