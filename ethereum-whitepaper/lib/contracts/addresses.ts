// Contract addresses for different networks
// Update these after actual deployment

export const CONTRACT_ADDRESSES = {
  mainnet: {
    ludusCore: (process.env.NEXT_PUBLIC_LUDUS_CORE_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
    nodeRegistry: (process.env.NEXT_PUBLIC_NODE_REGISTRY_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
    jobOrchestrator: (process.env.NEXT_PUBLIC_JOB_ORCHESTRATOR_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
    rewardDistributor: (process.env.NEXT_PUBLIC_REWARD_DISTRIBUTOR_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
    governance: (process.env.NEXT_PUBLIC_GOVERNANCE_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
    ludusToken: (process.env.NEXT_PUBLIC_LUDUS_TOKEN_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
  },
  sepolia: {
    ludusCore: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    nodeRegistry: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    jobOrchestrator: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    rewardDistributor: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    governance: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    ludusToken: '0x0000000000000000000000000000000000000000' as `0x${string}`,
  },
  arbitrum: {
    ludusCore: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    nodeRegistry: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    jobOrchestrator: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    rewardDistributor: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    governance: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    ludusToken: '0x0000000000000000000000000000000000000000' as `0x${string}`,
  },
  optimism: {
    ludusCore: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    nodeRegistry: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    jobOrchestrator: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    rewardDistributor: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    governance: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    ludusToken: '0x0000000000000000000000000000000000000000' as `0x${string}`,
  }
} as const;

export type SupportedChainId = keyof typeof CONTRACT_ADDRESSES;

export function getContractAddress(chainId: number, contract: keyof typeof CONTRACT_ADDRESSES.mainnet): `0x${string}` {
  const networkMap: Record<number, SupportedChainId> = {
    1: 'mainnet',
    11155111: 'sepolia',
    42161: 'arbitrum',
    10: 'optimism',
  };

  const network = networkMap[chainId] || 'mainnet';
  return CONTRACT_ADDRESSES[network][contract];
}
