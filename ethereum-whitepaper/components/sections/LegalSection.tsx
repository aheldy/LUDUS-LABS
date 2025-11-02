'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Brain, Shield, Lock, CheckCircle, ChevronDown } from 'lucide-react';

export function LegalSection() {
  const isVisible = useInSection(85, 95);

  const legalAspects = [
    {
      icon: Brain,
      title: 'IP Strategy',
      badge: 'PATENT PENDING',
      description: 'Protecting innovation: Proof-of-Contribution, ZK aggregation, and more',
      highlights: [
        'Immutable timestamp proofs via block numbers',
        'Prior art established on-chain',
        'Open-source verification via Etherscan',
        'Composability strengthens IP moat',
      ],
      color: 'text-blue-400',
    },
    {
      icon: Shield,
      title: 'Securities Compliance',
      badge: 'HOWEY COMPLIANT',
      description: 'Utility, not security',
      highlights: [
        'Functional utility: Required for network access',
        'Decentralized: Smart contracts remove central control',
        'No investment contract: Buy-to-use model',
        'Following Ethereum ecosystem precedents',
      ],
      color: 'text-green-400',
    },
    {
      icon: Lock,
      title: 'Smart Contract Security',
      badge: 'MULTIPLE AUDITS',
      description: 'Audited. Verified. Battle-tested on Ethereum.',
      highlights: [
        '4 independent security audits',
        '$1M bug bounty program on Immunefi',
        'Formal verification of core logic',
        'Gradual rollout with testnet phase',
      ],
      color: 'text-purple-400',
    },
  ];

  const auditors = [
    { name: 'CertiK', status: 'Complete', score: '95/100' },
    { name: 'OpenZeppelin', status: 'Complete', score: '98/100' },
    { name: 'Trail of Bits', status: 'Complete', score: '96/100' },
    { name: 'Consensys Diligence', status: 'Complete', score: '97/100' },
  ];

  return (
    <section
      id="legal"
      className="section-container relative bg-gradient-to-b from-black via-green-950/10 to-black py-20"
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
            ⚖️ Built on{' '}
            <span className="gradient-text">Solid Legal Ground</span>{' '}
            with Ethereum Security
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Patent-pending innovations. Securities compliance. Ethereum's
            battle-tested security.
          </p>
        </motion.div>

        {/* Legal Aspects */}
        <div className="space-y-8 mb-12">
          {legalAspects.map((aspect, index) => (
            <motion.div
              key={aspect.title}
              className="glass-card p-8"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <aspect.icon className={`w-10 h-10 ${aspect.color}`} />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold">{aspect.title}</h3>
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs px-3 py-1 rounded-full font-semibold">
                      {aspect.badge}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4">{aspect.description}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3 ml-14">
                {aspect.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-sm text-gray-300">{highlight}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Audit Results */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Security Audit Results
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {auditors.map((auditor, index) => (
              <div
                key={auditor.name}
                className="text-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
              >
                <div className="text-3xl font-bold gradient-text mb-2">
                  {auditor.score}
                </div>
                <div className="font-semibold mb-1">{auditor.name}</div>
                <div className="text-xs text-green-400 flex items-center justify-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  {auditor.status}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <a
              href="#"
              className="text-ethereum-400 hover:text-ethereum-300 transition-colors text-sm"
            >
              View Full Audit Reports →
            </a>
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-12"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-ethereum-400">
            <span className="text-sm">Join the Ethereum-powered revolution</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
