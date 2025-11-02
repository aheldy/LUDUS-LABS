# LUDUS Ethereum Whitepaper - Interactive Scrollable Experience

An immersive, interactive whitepaper for the LUDUS Network, built with Next.js 14, TypeScript, and full Web3 integration via wagmi/viem and RainbowKit.

## 🌟 Features

- **Interactive Scroll Experience**: 8 scroll-triggered sections with smooth animations
- **Web3 Integration**: Full Ethereum wallet connection with RainbowKit
- **Live Blockchain Data**: Real-time stats from smart contracts
- **Multi-Chain Support**: Ethereum Mainnet, Sepolia, Arbitrum, and Optimism
- **Smart Contract Interactions**: Staking, governance voting, and more
- **Responsive Design**: Beautiful UI that works on all devices
- **Gas Optimizations**: EIP-4844 blob storage and batch operations
- **DAO Governance**: Interactive proposal voting interface
- **Token Economics**: Live tokenomics with staking calculator

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- A WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com)
- (Optional) RPC endpoints from Infura or Alchemy

### Installation

```bash
# Clone the repository
cd ethereum-whitepaper

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your configuration
# At minimum, add your WalletConnect Project ID
```

### Configuration

Edit `.env.local`:

```bash
# Required
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here

# Optional - use public RPCs if not provided
NEXT_PUBLIC_ETHEREUM_RPC_URL=https://mainnet.infura.io/v3/YOUR_KEY
NEXT_PUBLIC_SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY

# Contract addresses (update after deployment)
NEXT_PUBLIC_LUDUS_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_NODE_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_JOB_ORCHESTRATOR_ADDRESS=0x...
NEXT_PUBLIC_REWARD_DISTRIBUTOR_ADDRESS=0x...
NEXT_PUBLIC_GOVERNANCE_ADDRESS=0x...
```

### Development

```bash
# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
# Build
npm run build

# Start production server
npm start
```

## 📂 Project Structure

```
ethereum-whitepaper/
├── app/
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx            # Root layout with Web3 providers
│   └── page.tsx              # Main page with all sections
├── components/
│   ├── providers/
│   │   └── Web3Provider.tsx  # Wagmi + RainbowKit provider
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── SolutionSection.tsx
│   │   ├── TechnicalSection.tsx
│   │   ├── TokenomicsSection.tsx
│   │   ├── GovernanceSection.tsx
│   │   ├── LegalSection.tsx
│   │   └── CTASection.tsx
│   ├── ScrollProgressBar.tsx # Navigation and progress indicator
│   ├── WalletButton.tsx      # Wallet connection button
│   ├── LiveStats.tsx         # Real-time blockchain stats
│   └── ParticleBackground.tsx # Animated particle effect
├── lib/
│   ├── contracts/
│   │   ├── abis.ts           # Smart contract ABIs
│   │   └── addresses.ts      # Contract addresses by chain
│   ├── hooks/
│   │   └── useScrollProgress.ts # Scroll tracking hook
│   ├── utils.ts              # Utility functions
│   └── wagmi.ts              # Wagmi configuration
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
├── next.config.mjs           # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Scroll Sections

1. **Hero (0-15%)**: Introduction with wallet connect and live stats
2. **Problem (15-25%)**: The broken promise of cloud computing
3. **Solution (25-35%)**: LUDUS as the decentralized alternative
4. **Technical (35-60%)**: Smart contract architecture and optimizations
5. **Tokenomics (60-75%)**: $LUDUS token utility and distribution
6. **Governance (75-85%)**: DAO mechanics and proposal voting
7. **Legal (85-95%)**: Patents, compliance, and security audits
8. **CTA (95-100%)**: Call-to-action with wallet integration

## 🔧 Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Web3**:
  - wagmi v2 - React hooks for Ethereum
  - viem v2 - TypeScript Ethereum library
  - RainbowKit v2 - Wallet connection UI
- **Blockchain**: Ethereum, Arbitrum, Optimism
- **State Management**: TanStack Query (React Query)

## 🔐 Smart Contracts

The application interacts with the following contracts:

- **LUDUSCore**: Main protocol logic
- **NodeRegistry**: Node registration and staking
- **JobOrchestrator**: Job submission and distribution
- **RewardDistributor**: Token rewards distribution
- **GovernanceDAO**: On-chain governance (OpenZeppelin Governor)
- **LUDUSToken**: ERC-20 token with voting extensions

### Contract Deployment

1. Deploy contracts to your target network
2. Update addresses in `.env.local`
3. Verify contracts on Etherscan
4. Update ABIs in `lib/contracts/abis.ts` if needed

## 🎯 Key Features in Detail

### Wallet Connection

- Supports MetaMask, WalletConnect, Coinbase Wallet, Rainbow
- Network switching with user prompts
- ENS name resolution
- Account balance display

### Live Data

All statistics update in real-time from blockchain:
- Total nodes active
- Compute jobs completed
- Total value locked (TVL)
- Staked tokens
- Active governance proposals

### Interactive Elements

- **Staking Calculator**: Calculate APY and rewards
- **Governance Voting**: View and vote on proposals
- **Token Balance**: Check your $LUDUS holdings
- **Gas Price Indicator**: Real-time gas prices

### Gas Optimizations

- EIP-4844 blob storage for proof data
- Batch transaction support
- Merkle tree aggregation
- Multicall3 for reading data

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Other Platforms

The app is a standard Next.js application and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Docker

## 🧪 Development

### Mock Data

For development, the app uses mock data when contracts aren't deployed:

```typescript
// lib/utils.ts
export function generateMockStats() {
  return {
    totalNodes: BigInt(7543),
    jobsCompleted: BigInt(892341),
    // ...
  };
}
```

### Testing with Testnet

1. Switch to Sepolia testnet in your wallet
2. Get testnet ETH from faucet
3. Deploy test contracts
4. Update `.env.local` with testnet addresses

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions
- Optimized animations for mobile

## ♿ Accessibility

- ARIA labels for all interactive elements
- Keyboard navigation support
- Screen reader friendly
- Reduced motion option respects user preferences
- High contrast mode support

## 🐛 Troubleshooting

### Wallet Connection Issues

- Ensure WalletConnect Project ID is set
- Check browser console for errors
- Try different wallet providers
- Clear site data and reconnect

### Contract Read Errors

- Verify contract addresses are correct
- Check you're on the right network
- Ensure RPC endpoint is working
- Check contract is deployed and verified

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🔗 Links

- [LUDUS Website](https://ludus.network) (TBD)
- [Documentation](https://docs.ludus.network) (TBD)
- [GitHub](https://github.com/ludus-network) (TBD)
- [Discord](https://discord.gg/ludus) (TBD)
- [Twitter](https://twitter.com/ludusnetwork) (TBD)

## 📞 Support

For issues and questions:
- GitHub Issues: [Report a bug](https://github.com/ludus-network/whitepaper/issues)
- Discord: Join our community
- Email: support@ludus.network (TBD)

---

Built with ❤️ on Ethereum
