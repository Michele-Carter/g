import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppShell } from '@/components/AppShell';
import { FirebaseLoader } from '@/components/FirebaseLoader';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'GLP-1 Companion',
  description: 'Log and track your GLP-1 journey',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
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
        <FirebaseLoader>
          <FirebaseClientProvider>
            <AppShell>{children}</AppShell>
            <Toaster />
          </FirebaseClientProvider>
        </FirebaseLoader>
      </body>
    </html>
  );
}
