'use client';

import { useScrollProgress } from '@/lib/hooks/useScrollProgress';
import { motion } from 'framer-motion';
import { useAccount, useChainId } from 'wagmi';

const SECTIONS = [
  { name: 'Intro', start: 0, end: 15 },
  { name: 'Problem', start: 15, end: 25 },
  { name: 'Solution', start: 25, end: 35 },
  { name: 'Tech', start: 35, end: 60 },
  { name: 'Token', start: 60, end: 75 },
  { name: 'DAO', start: 75, end: 85 },
  { name: 'Legal', start: 85, end: 95 },
  { name: 'CTA', start: 95, end: 100 },
];

const CHAIN_NAMES: Record<number, string> = {
  1: 'Ethereum Mainnet',
  11155111: 'Sepolia Testnet',
  42161: 'Arbitrum One',
  10: 'Optimism',
};

export function ScrollProgressBar() {
  const scrollProgress = useScrollProgress();
  const { isConnected } = useAccount();
  const chainId = useChainId();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      {/* Progress bar */}
      <div className="h-1 bg-gray-800">
        <motion.div
          className="h-full bg-ethereum-gradient"
          style={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Navigation and status */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo and sections */}
        <div className="flex items-center gap-6">
          <div className="text-xl font-bold gradient-text">LUDUS</div>

          <div className="hidden md:flex items-center gap-2 text-xs">
            {SECTIONS.map((section) => {
              const isActive = scrollProgress >= section.start && scrollProgress < section.end;
              return (
                <button
                  key={section.name}
                  onClick={() => {
                    const target = (section.start / 100) * (document.documentElement.scrollHeight - window.innerHeight);
                    window.scrollTo({ top: target, behavior: 'smooth' });
                  }}
                  className={`px-2 py-1 rounded transition-all ${
                    isActive
                      ? 'bg-ethereum-500 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {section.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Network status */}
        <div className="flex items-center gap-4">
          {isConnected && (
            <div className="network-status text-xs text-gray-300">
              {CHAIN_NAMES[chainId] || 'Unknown Network'}
            </div>
          )}
          <div className="text-xs text-gray-400">
            {Math.round(scrollProgress)}%
          </div>
        </div>
      </div>
    </div>
  );
}
