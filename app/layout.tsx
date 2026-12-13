import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import NavBar from './_components/Navbar';
import { Analytics } from '@vercel/analytics/next';

const inter = localFont({
  src: './fonts/Inter-Variable.ttf',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Abhishek',
  description:
    'Just vibin’ through code, shipping small PRs and building cool stuff 🚀✨',
  openGraph: {
    siteName: "Abhishek's Portfolio",
    images: [
      {
        url: 'https://i.abhiifour.xyz/ossv1.png?v=2',
        width: 1200,
        height: 630,
        alt: 'Abhishek Portfolio OG Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://i.abhiifour.xyz/ossv1.png?v=2'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.className} ${inter.variable}`}>
      <body className="mx-auto w-full max-w-[500px] bg-[#FEFFFF] pb-40 antialiased sm:px-6">
        <NavBar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
