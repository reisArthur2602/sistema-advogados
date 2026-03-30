import { cn } from '@/lib/utils';
import { Providers } from '@/providers';
import type { Metadata } from 'next';
import { Geist, Geist_Mono, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Gestão de processos juridicos',
    description: 'Gestão de processos juridicos',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <Providers>
            <html
                lang="pt-br"
                className={cn(
                    geistSans.variable,
                    geistMono.variable,
                    inter.variable
                )}
            >
                <body>{children}</body>
            </html>
        </Providers>
    );
}
