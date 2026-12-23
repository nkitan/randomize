import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import '@/app/globals.css';
import { ThemeProvider } from "@/components/theme-provider"
import { Settings } from '@/components/Settings';

const geistSans = localFont({
    src: './fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900'
});
const geistMono = localFont({
    src: './fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900'
});

export const metadata: Metadata = {
    title: 'Randomizer — Pick random items from any list',
    description:
        'Paste a list, choose how many items to pick, and get a fair random selection. Works entirely in your browser.',
    applicationName: 'Randomizer'
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#f5f3ff' },
        { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' }
    ]
};

const Layout = ({ children }: Readonly<{ children: ReactNode }>) => {
    return (
        <html suppressHydrationWarning lang='en'>
            <body
                className={`${geistSans.variable} ${geistMono.variable} font-sans bg-background text-foreground overscroll-none antialiased`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                >
                    <div className="absolute top-4 right-4">
                        <Settings />
                    </div>
                    <main className="w-full min-h-screen flex flex-col items-center justify-center">
                        {children}
                    </main>
                </ThemeProvider>
            </body>
        </html>
    );
};

export default Layout;
