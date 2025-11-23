export interface NewsItem {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    category: 'Crypto' | 'AI' | 'Web3' | 'Blockchain';
    date: string;
    image: string;
    author: string;
}

export const newsData: NewsItem[] = [
    {
        id: '1',
        title: 'The Convergence of AI and Blockchain',
        excerpt: 'How artificial intelligence is optimizing smart contract execution and security.',
        content: 'Artificial Intelligence and Blockchain are two of the most transformative technologies of our time. When combined, they have the potential to revolutionize industries by enhancing security, optimizing processes, and creating new business models. AI can analyze blockchain data to detect anomalies, while blockchain can provide a secure, immutable ledger for AI data training...',
        category: 'AI',
        date: '2 hours ago',
        image: 'bg-gradient-to-br from-blue-600 to-purple-600',
        author: 'Sarah Connor'
    },
    {
        id: '2',
        title: 'Polkadot 2.0: The Future of Interoperability',
        excerpt: 'Deep dive into the new coretime allocation model and what it means for parachains.',
        content: 'Polkadot 2.0 represents a significant shift in the network\'s architecture. By moving away from the auction model to a more flexible coretime allocation system, Polkadot is lowering the barrier to entry for projects. This change is expected to explode the number of applications building on the ecosystem...',
        category: 'Crypto',
        date: '5 hours ago',
        image: 'bg-gradient-to-br from-pink-600 to-rose-600',
        author: 'Gavin Wood'
    },
    {
        id: '3',
        title: 'Web3 Gaming: Beyond Play-to-Earn',
        excerpt: 'The next generation of blockchain games focuses on gameplay first, tokenomics second.',
        content: 'The initial wave of Play-to-Earn games proved that the model was unsustainable without fun gameplay. Now, a new wave of AAA-quality Web3 games is emerging. These games use NFTs for asset ownership but prioritize the player experience, aiming to bridge the gap between traditional gaming and crypto...',
        category: 'Web3',
        date: '1 day ago',
        image: 'bg-gradient-to-br from-green-600 to-emerald-600',
        author: 'Ready Player One'
    },
    {
        id: '4',
        title: 'Zero-Knowledge Proofs Explained',
        excerpt: 'Why ZK-Rollups are the holy grail of Ethereum scaling and privacy.',
        content: 'Zero-Knowledge Proofs (ZKPs) allow one party to prove to another that a statement is true without revealing any information beyond the validity of the statement itself. In the context of blockchain, this technology is enabling massive scalability through ZK-Rollups, which bundle thousands of transactions into a single proof...',
        category: 'Blockchain',
        date: '1 day ago',
        image: 'bg-gradient-to-br from-indigo-600 to-blue-600',
        author: 'Vitalik B.'
    },
    {
        id: '5',
        title: 'AI Agents in DeFi',
        excerpt: 'Autonomous agents are managing portfolios and executing arbitrage strategies.',
        content: 'The rise of autonomous AI agents is changing the landscape of Decentralized Finance (DeFi). These agents can monitor market conditions 24/7, execute complex trading strategies, and manage liquidity positions with a speed and efficiency that human traders cannot match...',
        category: 'AI',
        date: '2 days ago',
        image: 'bg-gradient-to-br from-purple-600 to-indigo-600',
        author: 'Satoshi AI'
    },
    {
        id: '6',
        title: 'The Rise of Modular Blockchains',
        excerpt: 'Separating execution, settlement, and data availability layers.',
        content: 'Monolithic blockchains like Bitcoin and Ethereum (originally) handle everything on a single layer. Modular blockchains break these functions apart. Celestia, for example, focuses solely on data availability, allowing other layers to handle execution. This specialization allows for much greater scalability...',
        category: 'Blockchain',
        date: '2 days ago',
        image: 'bg-gradient-to-br from-yellow-600 to-orange-600',
        author: 'Modular Mike'
    },
    {
        id: '7',
        title: 'NFTs in 2025: Utility Over Hype',
        excerpt: 'From digital art to real-world asset tokenization and digital identity.',
        content: 'The NFT market has matured significantly. While profile pictures (PFPs) still exist, the real value is shifting towards utility. We are seeing NFTs used for ticketing, real estate deeds, intellectual property rights, and digital identity verification. The technology is becoming the standard for digital ownership...',
        category: 'Web3',
        date: '3 days ago',
        image: 'bg-gradient-to-br from-red-600 to-orange-600',
        author: 'Beeple Fan'
    },
    {
        id: '8',
        title: 'Regulatory Landscape for Crypto',
        excerpt: 'Global frameworks are emerging to provide clarity for digital assets.',
        content: 'Governments around the world are finally establishing clear regulatory frameworks for cryptocurrencies. The EU\'s MiCA regulation is setting a standard, while the US is still debating the classification of tokens. This regulatory clarity is essential for institutional adoption...',
        category: 'Crypto',
        date: '3 days ago',
        image: 'bg-gradient-to-br from-teal-600 to-cyan-600',
        author: 'Legal Eagle'
    },
    {
        id: '9',
        title: 'Generative AI for Metaverse Content',
        excerpt: 'Creating infinite worlds with procedural generation and AI tools.',
        content: 'Building the Metaverse is a massive undertaking. Generative AI is speeding up the process by allowing developers to create vast, detailed worlds with minimal manual effort. From textures to 3D models and even NPC dialogue, AI is the engine powering the next generation of virtual experiences...',
        category: 'AI',
        date: '4 days ago',
        image: 'bg-gradient-to-br from-fuchsia-600 to-pink-600',
        author: 'Meta Builder'
    },
    {
        id: '10',
        title: 'Decentralized Social Media',
        excerpt: 'Taking back control of your data with protocols like Lens and Farcaster.',
        content: 'Web2 social media platforms own your data and your audience. Decentralized social media (DeSo) protocols allow you to own your social graph. If a platform bans you, you can take your followers and content to another interface. This is true digital freedom...',
        category: 'Web3',
        date: '4 days ago',
        image: 'bg-gradient-to-br from-lime-600 to-green-600',
        author: 'Jack D.'
    },
    {
        id: '11',
        title: 'Bitcoin Halving: Post-Event Analysis',
        excerpt: 'How the network hash rate and miner profitability have adjusted.',
        content: 'The recent Bitcoin halving reduced the block reward by 50%. Historically, this leads to a supply shock and a price increase. We analyze the on-chain data to see how miners are coping with the reduced revenue and what it means for network security...',
        category: 'Crypto',
        date: '5 days ago',
        image: 'bg-gradient-to-br from-amber-600 to-yellow-600',
        author: 'Satoshi N.'
    },
    {
        id: '12',
        title: 'Machine Learning on the Edge',
        excerpt: 'Running AI models locally on devices for privacy and speed.',
        content: 'Cloud-based AI has latency and privacy concerns. Edge AI involves running models directly on user devices (phones, IoT). This ensures data never leaves the device and allows for real-time processing even without an internet connection...',
        category: 'AI',
        date: '5 days ago',
        image: 'bg-gradient-to-br from-sky-600 to-blue-600',
        author: 'Edge Runner'
    },
    {
        id: '13',
        title: 'Tokenization of Real World Assets (RWA)',
        excerpt: 'Bringing trillions of dollars of traditional assets on-chain.',
        content: 'BlackRock and other financial giants are betting big on RWA tokenization. By representing stocks, bonds, and real estate as tokens on a blockchain, we can achieve 24/7 trading, instant settlement, and fractional ownership. This is the bridge between TradFi and DeFi...',
        category: 'Blockchain',
        date: '6 days ago',
        image: 'bg-gradient-to-br from-violet-600 to-purple-600',
        author: 'Larry F.'
    },
    {
        id: '14',
        title: 'The State of DAO Governance',
        excerpt: 'Moving beyond simple token voting to more robust governance models.',
        content: 'Decentralized Autonomous Organizations (DAOs) are evolving. Simple "1 token = 1 vote" systems are prone to plutocracy. New models like quadratic voting, optimistic governance, and reputation-based voting are being tested to create more fair and effective organizations...',
        category: 'Web3',
        date: '1 week ago',
        image: 'bg-gradient-to-br from-rose-600 to-red-600',
        author: 'DAOist'
    },
    {
        id: '15',
        title: 'Quantum Computing vs. Cryptography',
        excerpt: 'Preparing blockchains for the post-quantum era.',
        content: 'Quantum computers pose a theoretical threat to current encryption standards (RSA, ECC). Blockchains are already preparing by researching quantum-resistant algorithms (Post-Quantum Cryptography) to ensure user funds remain safe in the future...',
        category: 'Crypto',
        date: '1 week ago',
        image: 'bg-gradient-to-br from-slate-600 to-gray-600',
        author: 'Schrodinger'
    },
    {
        id: '16',
        title: 'AI-Generated Code Security',
        excerpt: 'The risks and benefits of using LLMs to write smart contracts.',
        content: 'Developers are increasingly using AI to write code. While this boosts productivity, it introduces risks if the AI hallucinates vulnerabilities. Security audits are more important than ever, and new tools are emerging to specifically check AI-generated code...',
        category: 'AI',
        date: '1 week ago',
        image: 'bg-gradient-to-br from-emerald-600 to-teal-600',
        author: 'Code Ninja'
    },
    {
        id: '17',
        title: 'Layer 2 Wars: Optimism vs. Arbitrum',
        excerpt: 'Comparing the leading optimistic rollup ecosystems.',
        content: 'The battle for Ethereum scaling dominance is heating up. Arbitrum leads in TVL, but Optimism\'s "Superchain" vision is attracting major players like Coinbase (Base). We compare their technical architectures, ecosystems, and future roadmaps...',
        category: 'Blockchain',
        date: '8 days ago',
        image: 'bg-gradient-to-br from-cyan-600 to-blue-600',
        author: 'L2 Beat'
    },
    {
        id: '18',
        title: 'Web3 Identity & Privacy',
        excerpt: 'Self-Sovereign Identity (SSI) and the end of passwords.',
        content: 'Web3 offers a solution to the fragmented identity problem of Web2. With a crypto wallet, you can log in to any service without a password. Zero-Knowledge proofs allow you to prove you are over 18 without revealing your birthdate. This is the future of digital identity...',
        category: 'Web3',
        date: '9 days ago',
        image: 'bg-gradient-to-br from-indigo-600 to-violet-600',
        author: 'Anon'
    },
    {
        id: '19',
        title: 'Stablecoins: The Killer App',
        excerpt: 'How stablecoins are solving real-world payment problems.',
        content: 'While volatile assets grab headlines, stablecoins are finding product-market fit in payments, remittances, and inflation hedging. In developing nations, USDT and USDC are becoming de facto currencies. The volume settled on stablecoins is now rivaling Visa and Mastercard...',
        category: 'Crypto',
        date: '10 days ago',
        image: 'bg-gradient-to-br from-green-600 to-lime-600',
        author: 'Circle Fan'
    },
    {
        id: '20',
        title: 'Neural Networks on Blockchain',
        excerpt: 'Decentralized training and inference networks.',
        content: 'Projects like Bittensor are incentivizing the creation of decentralized intelligence. By rewarding nodes for contributing compute or data to machine learning models, we can create an open-source AI ecosystem that rivals centralized giants like OpenAI...',
        category: 'AI',
        date: '11 days ago',
        image: 'bg-gradient-to-br from-orange-600 to-amber-600',
        author: 'Neural Net'
    },
    {
        id: '21',
        title: 'Cross-Chain Messaging Protocols',
        excerpt: 'LayerZero, Wormhole, and the end of insecure bridges.',
        content: 'Asset bridges have been the biggest security weakness in crypto. New generalized messaging protocols allow chains to communicate arbitrary data securely. This enables "omnichain" applications that can live on multiple blockchains simultaneously...',
        category: 'Blockchain',
        date: '12 days ago',
        image: 'bg-gradient-to-br from-pink-600 to-purple-600',
        author: 'Bridge Builder'
    },
    {
        id: '22',
        title: 'DePIN: Decentralized Physical Infra',
        excerpt: 'Using crypto incentives to build real-world networks.',
        content: 'DePIN projects are building physical infrastructure (WiFi hotspots, dashcams, weather sensors) by rewarding users with tokens. This bottom-up approach allows networks to scale much faster and cheaper than centralized alternatives like Telcos...',
        category: 'Web3',
        date: '2 weeks ago',
        image: 'bg-gradient-to-br from-blue-600 to-cyan-600',
        author: 'Helium Fan'
    },
    {
        id: '23',
        title: 'Institutional Custody Solutions',
        excerpt: 'How banks are preparing to hold digital assets.',
        content: 'With the approval of ETFs, traditional banks need secure ways to hold crypto. MPC (Multi-Party Computation) technology is becoming the standard for institutional custody, removing the single point of failure of a private key...',
        category: 'Crypto',
        date: '2 weeks ago',
        image: 'bg-gradient-to-br from-gray-600 to-slate-600',
        author: 'Banker Joe'
    },
    {
        id: '24',
        title: 'The Ethics of AI Alignment',
        excerpt: 'Ensuring superintelligent AI acts in humanity\'s best interest.',
        content: 'As AI becomes more powerful, the "alignment problem" becomes more urgent. How do we define human values mathematically? How do we ensure an AI doesn\'t misinterpret its goals? Researchers are racing to solve these philosophical and technical challenges...',
        category: 'AI',
        date: '3 weeks ago',
        image: 'bg-gradient-to-br from-red-600 to-rose-600',
        author: 'Eliezer Y.'
    }
];
