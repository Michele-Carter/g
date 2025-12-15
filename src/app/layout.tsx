'use client';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppShell } from '@/components/AppShell';
import { FirebaseProvider, initializeFirebase } from '@/firebase';
import type { FirebaseOptions } from 'firebase/app';
import { useMemo } from 'react';

// We can't use the metadata export in a client component, but we can leave this here
// for SEO purposes. Next.js will handle it correctly.
// export const metadata: Metadata = {
//   title: 'GLP-1 Companion',
//   description: 'Log and track your GLP-1 journey',
// };

// export const viewport: Viewport = {
//   width: 'device-width',
//   initialScale: 1,
//   maximumScale: 1,
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const firebaseServices = useMemo(() => {
    // Define the config object directly in the client component
    // This ensures it uses the browser-available environment variables
    const firebaseConfig: FirebaseOptions = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };

    // Only initialize if the key is present
    if (firebaseConfig.apiKey) {
      return initializeFirebase(firebaseConfig);
    }
    return null;
  }, []);

  if (!firebaseServices) {
    return (
      <html lang="en" className="dark">
        <body>
          <div className="flex h-screen w-full items-center justify-center bg-background">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-destructive">
                Firebase Configuration Missing
              </h1>
              <p className="text-muted-foreground">
                Please make sure your NEXT_PUBLIC_ environment variables are set
                correctly in your .env.local file.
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
        <meta name="description" content="Log and track your GLP-1 journey" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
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
        <FirebaseProvider
          firebaseApp={firebaseServices.firebaseApp}
          auth={firebaseServices.auth}
          firestore={firebaseServices.firestore}
        >
          <AppShell>{children}</AppShell>
          <Toaster />
        </FirebaseProvider>
      </body>
    </html>
  );
}
