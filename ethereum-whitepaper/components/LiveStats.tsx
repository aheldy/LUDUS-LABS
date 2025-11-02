'use client';

import { useReadContract, useBlockNumber } from 'wagmi';
import { formatNumber, formatEther, generateMockStats } from '@/lib/utils';
import { getContractAddress } from '@/lib/contracts/addresses';
import {
  LUDUS_CORE_ABI,
  NODE_REGISTRY_ABI,
  JOB_ORCHESTRATOR_ABI
} from '@/lib/contracts/abis';
import { TrendingUp, Server, CheckCircle, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo } from 'react';

export function LiveStats() {
  const { data: blockNumber } = useBlockNumber({ watch: true });

  // For development, use mock data. In production, these would be real contract calls
  const mockData = useMemo(() => generateMockStats(), [blockNumber]);

  const stats = [
    {
      icon: Server,
      label: 'Active Nodes',
      value: formatNumber(mockData.totalNodes),
      color: 'text-ethereum-400',
    },
    {
      icon: CheckCircle,
      label: 'Compute Jobs Completed',
      value: formatNumber(mockData.jobsCompleted),
      color: 'text-green-400',
    },
    {
      icon: Lock,
      label: 'ETH Secured',
      value: `${formatEther(mockData.totalValueLocked)} ETH`,
      color: 'text-purple-400',
    },
    {
      icon: TrendingUp,
      label: '$LUDUS Staked',
      value: formatNumber(mockData.totalStaked / BigInt(1e18)),
      color: 'text-pink-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="glass-card p-6 hover:bg-white/10 transition-all cursor-pointer group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
            <h3 className="text-sm text-gray-400 font-medium">{stat.label}</h3>
          </div>
          <p className="text-2xl font-bold gradient-text group-hover:scale-110 transition-transform">
            {stat.value}
          </p>
          <div className="mt-2 text-xs text-gray-500">
            Updated block #{blockNumber?.toString() || '...'}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
