import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, sepolia, arbitrum, optimism } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'LUDUS Network',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID',
  chains: [mainnet, sepolia, arbitrum, optimism],
  ssr: true,
});
