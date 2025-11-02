'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Rocket, Wallet, Server, TrendingUp, FileText, Zap, Users, BarChart } from 'lucide-react';
import { WalletButton } from '@/components/WalletButton';
import { useAccount } from 'wagmi';
import { generateMockStats, formatNumber, formatEther } from '@/lib/utils';
import { useMemo } from 'react';

export function CTASection() {
  const isVisible = useInSection(95, 100);
  const { isConnected } = useAccount();
  const mockData = useMemo(() => generateMockStats(), []);

  const ctaButtons = [
    {
      icon: Users,
      text: 'Connect Wallet & Join DAO',
      style: 'primary',
      requiresWallet: true,
    },
    {
      icon: Server,
      text: 'Run a Node (Earn $LUDUS)',
      style: 'secondary',
      requiresWallet: true,
    },
    {
      icon: TrendingUp,
      text: 'Buy $LUDUS on Uniswap',
      style: 'secondary',
      requiresWallet: true,
      external: true,
    },
    {
      icon: BarChart,
      text: 'View Contracts on Etherscan',
      style: 'tertiary',
      requiresWallet: false,
      external: true,
    },
    {
      icon: FileText,
      text: 'Read Full Whitepaper (PDF)',
      style: 'tertiary',
      requiresWallet: false,
    },
    {
      icon: Zap,
      text: 'Stake LUDUS Now',
      style: 'accent',
      requiresWallet: true,
    },
  ];

  const partnerLogos = ['Chainlink', 'The Graph', 'Uniswap', 'OpenZeppelin'];

  return (
    <section
      id="cta"
      className="section-container relative min-h-screen bg-gradient-to-b from-black via-ethereum-950/20 to-black"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(98,126,234,0.1),transparent_50%)]" />
      </div>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-block mb-6">
            <Rocket className="w-20 h-20 text-ethereum-400 animate-pulse-slow" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            🚀 You've Reached the Future—
            <br />
            <span className="gradient-text">Built on Ethereum</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Now it's time to build it together, on the world's most secure smart
            contract platform
          </p>
        </motion.div>

        {/* Network Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { label: 'Total Value Locked', value: `${formatEther(mockData.totalValueLocked)} ETH` },
            { label: 'Active Proposals', value: mockData.activeProposals.toString() },
            { label: 'Compute Jobs', value: formatNumber(mockData.jobsCompleted) },
            { label: 'Network Nodes', value: formatNumber(mockData.totalNodes) },
          ].map((stat, index) => (
            <div key={stat.label} className="glass-card p-4 text-center">
              <div className="text-2xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {ctaButtons.map((button, index) => {
            const Icon = button.icon;
            const isDisabled = button.requiresWallet && !isConnected;

            return (
              <motion.button
                key={button.text}
                className={`
                  relative overflow-hidden p-6 rounded-xl font-semibold transition-all
                  ${button.style === 'primary'
                    ? 'bg-ethereum-gradient text-white hover:scale-105'
                    : button.style === 'accent'
                    ? 'bg-ludus-gradient text-white hover:scale-105'
                    : button.style === 'secondary'
                    ? 'glass-card hover:bg-white/10'
                    : 'border border-white/20 hover:border-white/40'
                  }
                  ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                whileHover={!isDisabled ? { y: -5 } : {}}
                disabled={isDisabled}
              >
                <div className="flex items-center justify-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{button.text}</span>
                </div>
                {button.external && (
                  <span className="absolute top-2 right-2 text-xs">↗</span>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Wallet Connection Benefits */}
        {!isConnected && (
          <motion.div
            className="glass-card p-8 mb-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <h3 className="text-xl font-bold mb-4 text-center">
              Connect Your Wallet to Unlock:
            </h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {[
                'View your LUDUS balance and staking rewards',
                'Participate in governance votes',
                'Track your node performance',
                'Access exclusive DAO member features',
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-ethereum-500 rounded-full mt-2" />
                  <p className="text-sm text-gray-300">{benefit}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <WalletButton />
            </div>
          </motion.div>
        )}

        {/* Partners */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <p className="text-sm text-gray-400 mb-4">Powered by</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {partnerLogos.map((partner) => (
              <div
                key={partner}
                className="text-gray-500 hover:text-ethereum-400 transition-colors font-semibold"
              >
                {partner}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <p className="text-sm text-gray-500">
            © 2025 LUDUS Network. Built on Ethereum.
          </p>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-400">
            <a href="#" className="hover:text-ethereum-400 transition-colors">
              Documentation
            </a>
            <a href="#" className="hover:text-ethereum-400 transition-colors">
              GitHub
            </a>
            <a href="#" className="hover:text-ethereum-400 transition-colors">
              Discord
            </a>
            <a href="#" className="hover:text-ethereum-400 transition-colors">
              Twitter
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
