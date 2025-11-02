'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Cloud, DollarSign, ShieldAlert, ChevronDown } from 'lucide-react';

export function ProblemSection() {
  const isVisible = useInSection(15, 25);

  const problems = [
    {
      icon: Cloud,
      title: 'Centralized',
      description: 'AWS, Google Cloud, and Azure control 66% of the market',
      color: 'text-red-400',
    },
    {
      icon: DollarSign,
      title: 'Expensive',
      description: 'Small businesses pay 3-5x more than enterprises',
      color: 'text-yellow-400',
    },
    {
      icon: ShieldAlert,
      title: 'Censored',
      description: 'Accounts can be suspended without notice or recourse',
      color: 'text-orange-400',
    },
  ];

  return (
    <section
      id="problem"
      className="section-container relative bg-gradient-to-b from-black to-red-950/20"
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
            💔 The Broken Promise of{' '}
            <span className="text-red-400">Cloud Computing</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            Centralized. Expensive. Censored. Three giants control it all—while
            Ethereum enables a better way.
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className="glass-card p-8 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            >
              <problem.icon className={`w-12 h-12 ${problem.color} mb-4`} />
              <h3 className="text-2xl font-bold mb-3">{problem.title}</h3>
              <p className="text-gray-400">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          className="glass-card p-8 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-bold text-red-400 mb-2">66%</div>
              <div className="text-gray-400">Market controlled by 3 companies</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">3-5x</div>
              <div className="text-gray-400">Higher costs for small players</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-400 mb-2">$500B+</div>
              <div className="text-gray-400">Annual cloud market by 2025</div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="text-center mt-12"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-ethereum-400">
            <span className="text-sm">See the LUDUS solution on Ethereum</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
