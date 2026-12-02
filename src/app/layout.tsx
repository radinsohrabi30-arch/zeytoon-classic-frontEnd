import './globals.css';
import { Vazirmatn } from 'next/font/google';

const vazir = Vazirmatn({
  subsets: ['arabic'],
  display: 'swap',
  variable: '--font-vazir',
});

export const metadata = {
  title: 'Zeytoon Classic | رستوران زیتون کلاسیک',
  description: 'رستوران لوکس زیتون کلاسیک',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${vazir.className}`}>
      <body className={`${vazir.className} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
