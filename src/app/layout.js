import { Playfair_Display } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const titleFont = Playfair_Display({ subsets: ['latin'], variable: '--font-title' });

export const metadata = {
  title: 'TurfTime',
  description: 'Book a turf by the hour',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={titleFont.variable}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
