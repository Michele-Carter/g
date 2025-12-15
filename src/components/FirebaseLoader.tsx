
'use client';

import React from 'react';
import { FirebaseClientProvider } from '@/firebase/client-provider';

/**
 * This component acts as a client-side entry point to load Firebase configuration
 * from environment variables and pass it to the FirebaseClientProvider.
 * This ensures that `process.env` is only accessed on the client, avoiding build errors.
 */
export function FirebaseLoader({ children }: { children: React.ReactNode }) {
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  // Basic validation to ensure config is loaded
  if (!firebaseConfig.apiKey) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-destructive">Firebase Configuration Missing</h1>
                <p className="text-muted-foreground">
                    Please make sure your environment variables are set correctly.
                </p>
            </div>
        </div>
    );
  }

  return <FirebaseClientProvider config={firebaseConfig}>{children}</FirebaseClientProvider>;
}
