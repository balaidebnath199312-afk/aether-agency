import type {Metadata} from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css'; // Global styles

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'AETHER | Next-Gen Creative Agency',
  description: 'Designing Digital Experiences That People Remember. We build premium brands, immersive websites, and high-performance digital experiences.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-[#050816] text-white font-sans antialiased selection:bg-[#6C63FF]/30 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

