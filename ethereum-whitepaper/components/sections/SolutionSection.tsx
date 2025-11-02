'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Shield, Network, Zap, ChevronDown } from 'lucide-react';

export function SolutionSection() {
  const isVisible = useInSection(25, 35);

  const features = [
    {
      icon: Shield,
      title: 'Trustless',
      description: 'Immutable proof-of-contribution records on Ethereum',
    },
    {
      icon: Network,
      title: 'Permissionless',
      description: 'Anyone can join as a provider or consumer',
    },
    {
      icon: Zap,
      title: 'Ethereum-Secured',
      description: 'Smart contract-enforced payments and verification',
    },
  ];

  return (
    <section
      id="solution"
      className="section-container relative bg-gradient-to-b from-black to-ethereum-950/20"
    >
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            ✨ Enter LUDUS:{' '}
            <span className="gradient-text">Trustless, Permissionless, Ethereum-Secured</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            A decentralized marketplace connecting compute demand with global
            supply—verified on-chain
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="glass-card p-8 ethereum-glow"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <feature.icon className="w-12 h-12 text-ethereum-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Ethereum benefits */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center gradient-text">
            Ethereum Benefits
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Immutable proof-of-contribution records',
              'Smart contract-enforced payments',
              'Composability with DeFi ecosystem',
              'EIP-4844 blob storage for cost optimization',
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              >
                <div className="w-2 h-2 bg-ethereum-500 rounded-full mt-2" />
                <p className="text-gray-300">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-12"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-ethereum-400">
            <span className="text-sm">Dive into the architecture</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
