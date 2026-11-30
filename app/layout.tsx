import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pastel Music — ฟังเพลงในแบบของคุณ',
  description: 'A responsive music streaming app prototype inspired by the supplied design.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
