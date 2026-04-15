import type { Metadata } from 'next';
import { Barlow_Condensed, Barlow } from 'next/font/google';
import 'flag-icons/css/flag-icons.min.css';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  style: ['normal'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-barlow',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Predicciones Mundial 2026',
  description: 'Predecí los resultados del FIFA World Cup 2026 · USA · México · Canadá',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${barlowCondensed.variable} ${barlow.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
