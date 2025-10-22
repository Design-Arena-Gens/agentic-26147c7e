import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IIFS — Indian Institute of Future Skills',
  description: 'Reimagining Indian education with future-ready skills, AI literacy, and industry-aligned programs.',
  metadataBase: new URL('https://agentic-26147c7e.vercel.app'),
  openGraph: {
    title: 'IIFS — Indian Institute of Future Skills',
    description: 'Reimagining Indian education with future-ready skills, AI literacy, and industry-aligned programs.',
    url: 'https://agentic-26147c7e.vercel.app',
    siteName: 'IIFS',
    images: [],
    locale: 'en_IN',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IIFS — Indian Institute of Future Skills',
    description: 'Reimagining Indian education with future-ready skills, AI literacy, and industry-aligned programs.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
