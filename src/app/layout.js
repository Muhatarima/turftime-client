import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'TurfTime',
  description: 'Book a turf by the hour',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
