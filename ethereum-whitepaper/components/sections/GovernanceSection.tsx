'use client';

import { motion } from 'framer-motion';
import { useInSection } from '@/lib/hooks/useScrollProgress';
import { Vote, Users, FileText, Check, X, ChevronDown } from 'lucide-react';
import { useAccount } from 'wagmi';
import { WalletButton } from '@/components/WalletButton';

export function GovernanceSection() {
  const isVisible = useInSection(75, 85);
  const { isConnected } = useAccount();

  const governanceParams = [
    { label: 'Proposal Threshold', value: '100,000 LUDUS (0.01%)' },
    { label: 'Voting Period', value: '7 days (50,400 blocks)' },
    { label: 'Quorum', value: '4% of supply (40M LUDUS)' },
    { label: 'Timelock Delay', value: '2 days minimum' },
  ];

  const mockProposals = [
    {
      id: 1,
      title: 'Increase Node Rewards by 15%',
      status: 'Active',
      forVotes: 45600000,
      againstVotes: 12300000,
      endBlock: 19234567,
    },
    {
      id: 2,
      title: 'Deploy LUDUS on Arbitrum Layer 2',
      status: 'Passed',
      forVotes: 52100000,
      againstVotes: 8900000,
      endBlock: 19123456,
    },
    {
      id: 3,
      title: 'Integrate Chainlink Price Feeds',
      status: 'Queued',
      forVotes: 41200000,
      againstVotes: 7800000,
      endBlock: 19100000,
    },
  ];

  const lifecycle = [
    { stage: 'Creation', icon: FileText, description: 'Propose with 100k LUDUS' },
    { stage: 'Voting', icon: Vote, description: '7-day voting period' },
    { stage: 'Queued', icon: Check, description: '2-day timelock delay' },
    { stage: 'Execution', icon: Users, description: 'Automatic execution' },
  ];

  return (
    <section
      id="governance"
      className="section-container relative bg-gradient-to-b from-black via-purple-950/10 to-black py-20"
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
            🏛️ Power to the People:{' '}
            <span className="gradient-text">On-Chain DAO Governance</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Token holders propose. The community votes. Smart contracts
            execute—all on Ethereum.
          </p>
        </motion.div>

        {/* Governance Parameters */}
        <motion.div
          className="grid md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {governanceParams.map((param, index) => (
            <div key={param.label} className="glass-card p-6">
              <div className="text-sm text-gray-400 mb-2">{param.label}</div>
              <div className="text-lg font-bold text-ethereum-400">
                {param.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Proposal Lifecycle */}
        <motion.div
          className="glass-card p-8 mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            DAO Mechanics: Proposals → Voting → Execution
          </h3>

          <div className="grid md:grid-cols-4 gap-6">
            {lifecycle.map((step, index) => (
              <div key={step.stage} className="text-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-ethereum-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <step.icon className="w-8 h-8 text-ethereum-400" />
                  </div>
                  {index < lifecycle.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-ethereum-500/30" />
                  )}
                </div>
                <h4 className="font-semibold mb-2">{step.stage}</h4>
                <p className="text-sm text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Active Proposals */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-6">Active Proposals</h3>

          {!isConnected ? (
            <div className="glass-card p-12 text-center">
              <p className="text-gray-400 mb-4">
                Connect your wallet to view and vote on proposals
              </p>
              <WalletButton />
            </div>
          ) : (
            <div className="space-y-4">
              {mockProposals.map((proposal, index) => {
                const totalVotes = proposal.forVotes + proposal.againstVotes;
                const forPercentage = (proposal.forVotes / totalVotes) * 100;
                const againstPercentage = (proposal.againstVotes / totalVotes) * 100;

                return (
                  <motion.div
                    key={proposal.id}
                    className="glass-card p-6 hover:scale-[1.02] transition-all cursor-pointer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold mb-2">
                          {proposal.title}
                        </h4>
                        <p className="text-sm text-gray-400">
                          Proposal #{proposal.id} • Ends at block #{proposal.endBlock.toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          proposal.status === 'Active'
                            ? 'bg-green-500/20 text-green-400'
                            : proposal.status === 'Passed'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {proposal.status}
                      </span>
                    </div>

                    {/* Vote bars */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-green-400" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm">For</span>
                            <span className="text-sm font-mono">
                              {(proposal.forVotes / 1e6).toFixed(1)}M ({forPercentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500"
                              style={{ width: `${forPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <X className="w-4 h-4 text-red-400" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm">Against</span>
                            <span className="text-sm font-mono">
                              {(proposal.againstVotes / 1e6).toFixed(1)}M ({againstPercentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-red-500"
                              style={{ width: `${againstPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {proposal.status === 'Active' && (
                      <div className="flex gap-3">
                        <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition-all">
                          Vote For
                        </button>
                        <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-all">
                          Vote Against
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-ethereum-400">
            <span className="text-sm">Understand the legal framework</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
