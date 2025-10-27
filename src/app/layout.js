import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/shared/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'TaxiApp',
  description: 'Your next ride is just a click away',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${inter.className} bg-slate-50 flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}