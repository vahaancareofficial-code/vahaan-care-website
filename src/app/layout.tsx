import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import { VahaanProvider } from '@/components/VahaanProvider';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VAHAAN CARE — Fix It Fast, Fix It Right | Roadside Assistance & Servicing',
  description:
    'VAHAAN CARE connects riders and vehicle owners with nearby independent mechanics and local service partners for emergency roadside assistance and scheduled two-wheeler servicing.',
  openGraph: {
    title: 'VAHAAN CARE — Fix It Fast, Fix It Right',
    description:
      'Request emergency scooter & two-wheeler breakdown help or schedule vehicle servicing with independent local service partners.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/assets/aistudio/Vahaan_Care_Teal_V_Icon_249732ba.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <VahaanProvider>{children}</VahaanProvider>
      </body>
    </html>
  );
}
