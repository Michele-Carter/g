'use client';

import React, { useMemo, type ReactNode } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import type { FirebaseOptions } from 'firebase/app';

interface FirebaseClientProviderProps {
  children: ReactNode;
  config: FirebaseOptions;
}

export function FirebaseClientProvider({
  children,
  config,
}: FirebaseClientProviderProps) {
  const firebaseServices = useMemo(() => {
    // Initialize Firebase on the client side, once per component mount.
    // The config is passed from a server component that reads process.env
    return initializeFirebase(config);
  }, [config]);

  if (!firebaseServices) {
    // This can happen if the config is not provided.
    // You might want to show a loading spinner or an error message here.
    return (
       <div className="flex h-screen w-full items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">
            Firebase Not Initialized
          </h1>
          <p className="text-muted-foreground">
            The Firebase configuration is missing or invalid.
          </p>
        </div>
      </div>
    );
  }

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
