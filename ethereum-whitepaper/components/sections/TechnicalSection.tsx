'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Code, Shield, Zap, Lock, FileCode, ChevronDown } from 'lucide-react';
import { getEtherscanUrl } from '@/lib/utils';
import { useChainId } from 'wagmi';

export function TechnicalSection() {
  const isVisible = useInSection(35, 60);
  const chainId = useChainId();

  const contracts = [
    {
      name: 'LUDUSCore.sol',
      purpose: 'Main protocol logic and governance',
      badge: 'CertiK Verified',
      color: 'text-blue-400',
    },
    {
      name: 'NodeRegistry.sol',
      purpose: 'Node registration and staking',
      badge: 'OpenZeppelin Verified',
      color: 'text-green-400',
    },
    {
      name: 'JobOrchestrator.sol',
      purpose: 'Job submission and distribution',
      badge: 'Trail of Bits Verified',
      color: 'text-purple-400',
    },
    {
      name: 'RewardDistributor.sol',
      purpose: 'Token rewards and penalties',
      badge: 'Consensys Diligence',
      color: 'text-pink-400',
    },
    {
      name: 'GovernanceDAO.sol',
      purpose: 'On-chain governance using OpenZeppelin Governor',
      badge: 'Multiple Audits',
      color: 'text-yellow-400',
    },
  ];

  const subsections = [
    {
      icon: Code,
      title: 'Node Client',
      description: 'Your device, your rules',
      details: 'Lightweight. Secure. Ethereum-connected.',
      color: 'text-blue-400',
    },
    {
      icon: Lock,
      title: 'Proof of Contribution',
      description: 'Trust through Ethereum',
      details: 'Every computation verified on-chain',
      badge: 'PATENT PENDING',
      color: 'text-green-400',
    },
    {
      icon: Zap,
      title: 'Job Orchestration',
      description: 'Jobs fragment. Encrypt. Execute. Verify.',
      details: 'Watch it happen in real-time on Ethereum',
      color: 'text-purple-400',
    },
    {
      icon: Shield,
      title: 'Privacy Layer',
      description: 'Your data stays yours',
      details: 'ZK proofs verified on Ethereum',
      color: 'text-pink-400',
    },
  ];

  const gasOptimizations = [
    {
      name: 'EIP-4844 Blob Storage',
      savings: '~90% vs calldata',
      description: 'Store compute proofs in blobs',
    },
    {
      name: 'Batch Operations',
      savings: '~60% per additional proof',
      description: 'Batch multiple proofs in single transaction',
    },
    {
      name: 'Merkle Tree Aggregation',
      savings: 'O(log n) verification',
      description: 'Aggregate results using Merkle roots',
    },
    {
      name: 'Layer 2 Integration',
      savings: '~95% gas costs',
      description: 'Optional Arbitrum/Optimism deployment',
    },
  ];

  return (
    <section
      id="technical"
      className="section-container relative bg-gradient-to-b from-black via-ethereum-950/10 to-black py-20"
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
            🔧 Scroll Deeper Into the{' '}
            <span className="gradient-text">Ethereum-Powered Engine Room</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the patent-pending technology optimized for Ethereum's EVM
          </p>
        </motion.div>

        {/* Smart Contract Architecture */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Smart Contract Architecture
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contracts.map((contract, index) => (
              <motion.div
                key={contract.name}
                className="glass-card p-6 hover:scale-105 transition-all cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <FileCode className={`w-6 h-6 ${contract.color}`} />
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                    ✓ Verified
                  </span>
                </div>
                <h4 className="font-mono text-sm mb-2 text-ethereum-400">
                  {contract.name}
                </h4>
                <p className="text-xs text-gray-400 mb-2">{contract.purpose}</p>
                <div className="text-xs text-gray-500">{contract.badge}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technical Subsections */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="grid md:grid-cols-2 gap-6">
            {subsections.map((subsection, index) => (
              <motion.div
                key={subsection.title}
                className="glass-card p-8 hover:scale-105 transition-all"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.15 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <subsection.icon className={`w-8 h-8 ${subsection.color}`} />
                  {subsection.badge && (
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded">
                      {subsection.badge}
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-bold mb-2">{subsection.title}</h4>
                <p className="text-ethereum-400 mb-2">{subsection.description}</p>
                <p className="text-sm text-gray-400">{subsection.details}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gas Optimizations */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center gradient-text">
            Gas Optimization Features
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {gasOptimizations.map((opt, index) => (
              <div key={opt.name} className="border-l-2 border-ethereum-500 pl-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">{opt.name}</h4>
                  <span className="text-green-400 text-sm font-mono">
                    {opt.savings}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{opt.description}</p>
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
            <span className="text-sm">Explore the $LUDUS tokenomics</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
