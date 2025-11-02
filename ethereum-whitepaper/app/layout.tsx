import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Web3Provider } from '@/components/providers/Web3Provider';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LUDUS - Ethereum-Powered Decentralized Compute Network',
  description: 'Join the revolution: Turn idle devices into earning nodes on Ethereum\'s most secure infrastructure',
  keywords: 'ethereum, web3, decentralized computing, blockchain, DeFi, DAO',
  authors: [{ name: 'LUDUS Network' }],
  openGraph: {
    title: 'LUDUS - Ethereum-Powered Decentralized Compute Network',
    description: 'Transform your idle devices into powerful contributors to a global supercomputer—secured by Ethereum',
    type: 'website',
    siteName: 'LUDUS Network',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUDUS - Ethereum-Powered Decentralized Compute Network',
    description: 'Transform your idle devices into powerful contributors to a global supercomputer—secured by Ethereum',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Web3Provider>
          <ScrollProgressBar />
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}
