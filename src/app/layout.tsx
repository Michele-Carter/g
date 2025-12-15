'use client';

import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppShell } from '@/components/AppShell';
import { FirebaseClientProvider } from '@/firebase';

// Since this is now a client component, metadata needs to be handled differently
// or moved to a parent server component if needed. For now, we can remove it
// as the app shell will likely handle the title.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      <html lang="en" className="dark">
        <body>
          <div className="flex h-screen w-full items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-destructive">
                Firebase Configuration Missing
              </h1>
              <p className="text-muted-foreground">
                Please make sure your environment variables are set correctly.
              </p>
            </div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en" className="dark">
      <head>
        <title>GLP-1 Companion</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider config={firebaseConfig}>
            <AppShell>{children}</AppShell>
            <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
