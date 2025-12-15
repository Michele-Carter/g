'use server';

import { FirebaseClientProvider } from '@/firebase/client-provider';
import type { FirebaseOptions } from 'firebase/app';

export async function FirebaseLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const firebaseConfig: FirebaseOptions = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  if (!firebaseConfig.apiKey) {
     return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">
            Firebase Configuration Missing
          </h1>
          <p className="text-muted-foreground">
            Server environment variables are not set correctly.
          </p>
        </div>
      </div>
    );
  }

  return <FirebaseClientProvider config={firebaseConfig}>{children}</FirebaseClientProvider>;
}
