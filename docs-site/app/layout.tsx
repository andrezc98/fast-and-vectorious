import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import { Provider } from '@/components/provider';
import { lang } from '@/lib/shared';
import './global.css';

const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' });
const display = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz', 'wdth'], variable: '--font-display' });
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
