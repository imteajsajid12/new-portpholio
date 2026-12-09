import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import './globals.css';

export const metadata: Metadata = {
  title: 'Alex Morgan — Software Engineer Portfolio',
  description:
    'Alex Morgan — Full-Stack Software Engineer crafting elegant, scalable digital experiences.',
  authors: [{ name: 'Alex Morgan' }],
  openGraph: {
    title: 'Alex Morgan — Software Engineer Portfolio',
    description:
      'Alex Morgan — Full-Stack Software Engineer crafting elegant, scalable digital experiences.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-600-normal.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-700-normal.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-400-normal.css"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
