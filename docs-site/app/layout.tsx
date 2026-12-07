import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { Provider } from '@/components/provider';
import { lang } from '@/lib/shared';
import './global.css';

// Archivo's width axis gives the expanded, instrument-panel headings; Plex carries the engineering body and figures
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });
const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-code' });

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={lang} className={`${body.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
