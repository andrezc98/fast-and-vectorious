import { IBM_Plex_Sans, JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google';
import { Provider } from '@/components/provider';
import { lang } from '@/lib/shared';
import './global.css';

const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });
const display = Schibsted_Grotesk({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-code' });

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={lang} className={`${body.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
