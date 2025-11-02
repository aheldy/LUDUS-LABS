'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Coins, TrendingUp, Scale, PieChart, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useAccount, useReadContract } from 'wagmi';
import { formatEther, formatNumber } from '@/lib/utils';
import { WalletButton } from '@/components/WalletButton';

export function TokenomicsSection() {
  const isVisible = useInSection(60, 75);
  const { address, isConnected } = useAccount();
  const [stakeAmount, setStakeAmount] = useState('10000');

  const distribution = [
    { label: 'DAO Treasury', percentage: 30, color: 'bg-blue-500' },
    { label: 'Community Rewards', percentage: 35, color: 'bg-green-500' },
    { label: 'Team & Advisors', percentage: 20, color: 'bg-purple-500' },
    { label: 'Staking Pool', percentage: 10, color: 'bg-pink-500' },
    { label: 'Public Sale', percentage: 5, color: 'bg-yellow-500' },
  ];

  const calculateEstimatedAPY = (amount: number) => {
    // Mock calculation - replace with actual logic
    const baseAPY = 15;
    const bonusAPY = Math.min(amount / 100000, 5);
    return baseAPY + bonusAPY;
  };

  const apy = calculateEstimatedAPY(Number(stakeAmount));
  const monthlyRewards = (Number(stakeAmount) * apy) / 100 / 12;

  return (
    <section
      id="tokenomics"
      className="section-container relative bg-gradient-to-b from-black via-ludus-950/10 to-black py-20"
    >
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            💰 The $LUDUS Token:{' '}
            <span className="gradient-text">ERC-20 Utility on Ethereum</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Access. Rewards. Governance. The three pillars powered by Ethereum
            smart contracts.
          </p>
        </motion.div>

        {/* Token Info */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="glass-card p-6">
            <Coins className="w-8 h-8 text-ethereum-400 mb-3" />
            <h3 className="text-sm text-gray-400 mb-2">Total Supply</h3>
            <p className="text-3xl font-bold gradient-text">1B LUDUS</p>
          </div>
          <div className="glass-card p-6">
            <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
            <h3 className="text-sm text-gray-400 mb-2">Current Price</h3>
            <p className="text-3xl font-bold text-green-400">$0.42</p>
            <p className="text-xs text-gray-500 mt-1">+12.5% (24h)</p>
          </div>
          <div className="glass-card p-6">
            <PieChart className="w-8 h-8 text-purple-400 mb-3" />
            <h3 className="text-sm text-gray-400 mb-2">Market Cap</h3>
            <p className="text-3xl font-bold text-purple-400">$420M</p>
          </div>
        </motion.div>

        {/* Token Utility */}
        <motion.div
          className="glass-card p-8 mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Token Utility</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Coins className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="font-semibold mb-2">Pay for Compute</h4>
              <p className="text-sm text-gray-400">
                Use $LUDUS to submit jobs to the network
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h4 className="font-semibold mb-2">Earn by Contributing</h4>
              <p className="text-sm text-gray-400">
                Run a node and earn $LUDUS rewards
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Scale className="w-8 h-8 text-purple-400" />
              </div>
              <h4 className="font-semibold mb-2">Vote On-Chain</h4>
              <p className="text-sm text-gray-400">
                Govern the protocol through DAO proposals
              </p>
            </div>
          </div>
        </motion.div>

        {/* Staking Simulator */}
        <motion.div
          className="glass-card p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Staking Calculator
          </h3>

          {!isConnected ? (
            <div className="text-center py-8">
              <p className="text-gray-400 mb-4">Connect your wallet to use the staking calculator</p>
              <WalletButton />
            </div>
          ) : (
            <>
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">
                  Stake Amount (LUDUS)
                </label>
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-lg"
                  placeholder="10000"
                  min="10000"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimum stake: 10,000 LUDUS
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-ethereum-500/10 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-1">Estimated APY</div>
                  <div className="text-2xl font-bold text-ethereum-400">
                    {apy.toFixed(2)}%
                  </div>
                </div>
                <div className="bg-green-500/10 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-1">Monthly Rewards</div>
                  <div className="text-2xl font-bold text-green-400">
                    {formatNumber(monthlyRewards)} LUDUS
                  </div>
                </div>
                <div className="bg-purple-500/10 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-1">Voting Power</div>
                  <div className="text-2xl font-bold text-purple-400">
                    {(Number(stakeAmount) / 10000000).toFixed(3)}%
                  </div>
                </div>
              </div>

              <button className="ethereum-button w-full">
                Stake {stakeAmount} LUDUS
              </button>
            </>
          )}
        </motion.div>

        {/* Distribution */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Token Distribution
          </h3>

          {/* Visual distribution bar */}
          <div className="flex h-12 rounded-lg overflow-hidden mb-6">
            {distribution.map((item) => (
              <div
                key={item.label}
                className={`${item.color} transition-all hover:opacity-80`}
                style={{ width: `${item.percentage}%` }}
                title={`${item.label}: ${item.percentage}%`}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {distribution.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className={`w-4 h-4 ${item.color} rounded`} />
                <div>
                  <div className="text-sm font-semibold">{item.percentage}%</div>
                  <div className="text-xs text-gray-400">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-12"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-ethereum-400">
            <span className="text-sm">Discover on-chain governance</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
