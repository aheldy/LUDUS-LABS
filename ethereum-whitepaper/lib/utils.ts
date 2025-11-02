import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number | bigint, decimals: number = 2): string {
  const numValue = typeof num === 'bigint' ? Number(num) : num;

  if (numValue >= 1e9) {
    return `${(numValue / 1e9).toFixed(decimals)}B`;
  } else if (numValue >= 1e6) {
    return `${(numValue / 1e6).toFixed(decimals)}M`;
  } else if (numValue >= 1e3) {
    return `${(numValue / 1e3).toFixed(decimals)}K`;
  }

  return numValue.toFixed(decimals);
}

export function formatEther(wei: bigint, decimals: number = 4): string {
  const ether = Number(wei) / 1e18;
  return ether.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function formatUSD(amount: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function shortenAddress(address: string, chars: number = 4): string {
  if (!address) return '';
  return `${address.substring(0, chars + 2)}...${address.substring(42 - chars)}`;
}

export function getEtherscanUrl(chainId: number, address: string, type: 'address' | 'tx' = 'address'): string {
  const baseUrls: Record<number, string> = {
    1: 'https://etherscan.io',
    11155111: 'https://sepolia.etherscan.io',
    42161: 'https://arbiscan.io',
    10: 'https://optimistic.etherscan.io',
  };

  const baseUrl = baseUrls[chainId] || baseUrls[1];
  return `${baseUrl}/${type}/${address}`;
}

export function calculateAPY(totalStaked: bigint, rewardRate: bigint): number {
  if (totalStaked === 0n) return 0;

  // Simplified APY calculation
  // APY = (rewardRate / totalStaked) * 365 * 100
  const dailyRate = Number(rewardRate) / Number(totalStaked);
  return dailyRate * 365 * 100;
}

export function getScrollProgress(): number {
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  return (scrollTop / (documentHeight - windowHeight)) * 100;
}

export function getSectionProgress(start: number, end: number): number {
  const progress = getScrollProgress();

  if (progress < start) return 0;
  if (progress > end) return 100;

  return ((progress - start) / (end - start)) * 100;
}

export function isInSection(scrollProgress: number, start: number, end: number): boolean {
  return scrollProgress >= start && scrollProgress <= end;
}

// Mock data generators for development
export function generateMockStats() {
  return {
    totalNodes: BigInt(Math.floor(Math.random() * 10000) + 5000),
    jobsCompleted: BigInt(Math.floor(Math.random() * 1000000) + 500000),
    totalValueLocked: BigInt(Math.floor(Math.random() * 10000000) + 5000000) * BigInt(1e18),
    totalStaked: BigInt(Math.floor(Math.random() * 50000000) + 25000000) * BigInt(1e18),
    activeProposals: Math.floor(Math.random() * 10) + 1,
  };
}
