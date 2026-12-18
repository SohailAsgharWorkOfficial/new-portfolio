import type { Metadata } from 'next';

import Layout from '@/components/Layout';

import '@/styles/globals.css';
import '@/styles/themes.css';

export const metadata: Metadata = {
  title: {
    default: 'Sohail Asghar | Portfolio',
    template: 'Sohail Asghar | %s',
  },
  description:
    "Sohail Asghar is an avid full stack web developer building websites and applications you'd love to use",
  keywords: [
    'sohail asghar',
    'sohail',
    'asghar',
    'web developer portfolio',
    'sohail web developer',
    'sohail developer',
    'mern stack',
    'sohail asghar portfolio',
    'vscode-portfolio',
  ],
  openGraph: {
    title: "Sohail Asghar's Portfolio",
    description:
      "A full-stack developer building websites that you'd like to use.",
    images: ['https://imgur.com/4zi5KkQ.png'],
    url: 'https://sohailasghar.site',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

const themeScript = `
  (function() {
    const theme = localStorage.getItem('theme');
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body suppressHydrationWarning>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
