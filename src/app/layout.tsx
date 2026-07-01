import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ReDirect - URL Redirect Manager',
  description: 'Manage URL redirects with customizable timing and options',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
