import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mitch Carsale',
  description: 'Premium car sales with a stunning experience and modern digital showroom.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
