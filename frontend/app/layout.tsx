import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { getProfile } from '@/lib/api';
import './globals.css';
import 'react-quill/dist/quill.snow.css';

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const name = profile.name.trim() || 'Portfolio';
  const role = profile.role.trim();
  const title = role ? `${name} — ${role}` : name;
  const cleanBio = profile.bio.replace(/\s+/g, ' ').trim();
  const description =
    cleanBio.length > 160 ? `${cleanBio.slice(0, 157).trimEnd()}...` : cleanBio || `${name} — ${role}.`;

  return {
    title: {
      default: title,
      template: `%s — ${name}`,
    },
    description,
    authors: [{ name }],
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: name,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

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
