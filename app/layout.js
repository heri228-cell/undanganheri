import { Cormorant_Garamond, Poppins } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-poppins',
});

export const metadata = {
  title: 'Undangan Pernikahan Heri & Risca',
  description: 'Kami mengundang Anda untuk merayakan hari bahagia kami.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${cormorant.variable} ${poppins.variable} font-serif`}>
        {children}
      </body>
    </html>
  );
}
