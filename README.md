# **Safdo Crypto Shield**

**👤 Owner Developer:** **Deepak Raghunath Raut**  
**Support Developer:** Devansh Deepak Raut  
**⚖️ License:** MIT — See `LICENSE`  
**Date/Year:** 2025

**📜 Legal Disclaimer:**  
This project, including all source code, architecture, documentation and assets, is completely and exclusively owned by **Deepak Raghunath Raut**. You are permitted to use, modify, and distribute the source code only under the terms of the MIT License. No warranty, financial advice, or liability is provided. Use at your own risk.

---

## 🏗 **System Architecture**

```mermaid
graph TD
    subgraph "Client Layer"
        Web[Next.js Web App<br/>Port 3000]
        Mobile[React Native Mobile<br/>Expo]
    end

    subgraph "Backend Layer"
        API[NestJS API Gateway<br/>Port 3001]
        Auth[Auth Service]
        Scanner[Security Scanner Engine]
        IPFS_Proxy[IPFS Proxy Service]
    end

    subgraph "External Services"
        Polkadot[Polkadot Relay Chain<br/>RPC Endpoint]
        IPFS[IPFS / Web3.Storage]
    end

    Web -->|REST/GraphQL| API
    Mobile -->|REST/GraphQL| API
    Web -->|Direct RPC| Polkadot
    Mobile -->|Direct RPC| Polkadot
    
    API --> Auth
    API --> Scanner
    API --> IPFS_Proxy
    Scanner -->|Analyze Contracts| Polkadot
    IPFS_Proxy -->|Store Metadata| IPFS
```

---

## 🔄 **User Functional Flow**

```mermaid
graph LR
    A[User Visits App] -->|Lands On| B(Landing Page)
    B -->|Clicks Login| C{Authentication Type}
    C -->|Demo Mode| D[Simulated Dashboard]
    C -->|Wallet Connect| E[Live Dashboard]
    
    D -->|View Mock Data| F[Demo Stats & Alerts]
    E -->|View Real Data| G[Live Wallet Assets]
    
    E -->|Scan Contract| H[Security Scanner]
    H -->|Analyze| I{Risk Assessment}
    I -->|Safe| J[✓ Approve Transaction]
    I -->|Risky| K[⚠️ Alert User]
    
    E -->|Sign Out| B
    D -->|Connect Wallet| C
```

---

## 📊 **Data Flow Architecture**

```mermaid
sequenceDiagram
    participant User
    participant WebApp
    participant API
    participant Polkadot
    participant IPFS

    User->>WebApp: Connect Wallet
    WebApp->>Polkadot: Request Account Data
    Polkadot-->>WebApp: Return Balance & Metadata
    
    User->>WebApp: Scan Smart Contract
    WebApp->>API: POST /security/scan
    API->>Polkadot: Fetch Contract Code
    Polkadot-->>API: Contract Bytecode
    API->>API: Analyze Vulnerabilities
    API-->>WebApp: Risk Score & Findings
    
    User->>WebApp: Upload Contract Metadata
    WebApp->>API: POST /ipfs/upload
    API->>IPFS: Store File
    IPFS-->>API: CID Hash
    API-->>WebApp: Success + CID
```

---

## ⚠️ **Contribution Policy & Anti-Spam Disclaimer**

### **Simple Explanation and User Features**

Safdo Crypto Shield is a secure, easy-to-use Web3 app that helps Polkadot and multi-chain crypto users monitor and protect their wallets. By connecting your Polkadot-compatible wallet extension, you can instantly view your balances, track transactions, and scan for potential risks—all while keeping your private keys safe on your device. The app also enables decentralized storage of smart contract data via IPFS, ensuring your data is secure and tamper-proof. Built with **Next.js** and a secure **NestJS** backend, Safdo Crypto Shield combines modern blockchain technology with user-centric design to make crypto safer and more transparent for everyone.

### **Safdo Crypto Shield — Your Polkadot Web3 Security Companion**

**Key Features:**

*   **Secure Wallet Connect:** Integrates with popular Polkadot browser wallets (Polkadot.js, Talisman, SubWallet) without exposing private keys.
*   **Multi-Chain Balance & Transaction Viewer:** See your crypto assets and activities across several blockchains from one dashboard.
*   **Risk Detection:** Scan transactions for suspicious or risky behavior using live on-chain data.
*   **Decentralized Data Storage:** Upload and manage smart contract metadata safely on IPFS via a secure backend proxy.
*   **On-Chain Verification:** Directly verify wallet and transaction data with Polkadot RPC endpoints to ensure trustworthiness.
*   **Cross-Platform Access:** Use the app on any modern browser or mobile device.

**Why It Matters:**

Cryptocurrency users often face risks like phishing, scams, and opaque contract interactions. Safdo Crypto Shield empowers users with transparency and security tools that are easy to access and understand. It brings peace of mind through on-chain verification and safe decentralized storage, encouraging safer participation in the Polkadot ecosystem.

**Ideal For:**

*   Everyday crypto holders wanting enhanced security
*   Developers needing safe contract storage and verification
*   Blockchain enthusiasts exploring Polkadot and Web3 tech
*   Hackathon judges seeking innovative, user-friendly blockchain tools

---

### **Contribution Rules**

To support project growth, contributions are welcome, but with strict rules to protect the project and the owner.

**✔ Allowed:**

*   Bug fixes
*   Feature improvements
*   Documentation updates
*   Security enhancements
*   UI/UX improvements
*   New chain integrations

**❌ Absolutely Not Allowed:**

*   Spammy or irrelevant pull requests
*   Promotion of scam tokens, fraudulent projects, or high-risk financial schemes
*   Malware, phishing code, or any attempt to inject harmful dependencies
*   Auto-generated meaningless PRs (common during Hacktoberfest)

### **Anti-Spam / Anti-Fraud Disclaimer (Strong Legal Protection)**

By contributing or using this code, you agree to the following:

*   This project does not endorse or promote any cryptocurrency, token, investment, or financial platform.
*   The owner is not liable for spam, scams, malicious contributions, or fraudulent use of this repository.
*   Any attempts to submit spam, harmful code, or deceptive material will be permanently banned, reported, and removed.
*   This tool is provided strictly for educational and security research purposes.
*   The project must not be used to mislead users, trick investors, or run any unauthorized financial operation.

---

## 🚀 **Overview**

**Safdo Crypto Shield** is a lightweight, Polkadot-compatible Web3 security and wallet utility toolkit designed for modern blockchain ecosystems. It includes a **Next.js Web frontend**, a **React Native Mobile App**, a **NestJS backend**, and a **secure Web3 storage proxy** for IPFS uploads.

**Built for:**

*   Web3 hackathons
*   Blockchain developer competitions
*   Security-focused multi-chain tooling
*   Educational showcase projects

---

## 🏗 **Tech Stack ("Built With")**

*   **Frontend (Web):** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui
*   **Mobile:** React Native (Expo)
*   **Backend:** NestJS (Node.js), GraphQL, Prisma ORM
*   **Blockchain:** Polkadot.js API
*   **Storage:** IPFS (via Web3.Storage)
*   **Monorepo:** Turborepo
*   **Testing:** Vitest, Jest
*   **CI/CD:** GitHub Actions

---

## � **Project Structure**

```
safdo-shield/
├── apps/
│   ├── web/                 # Next.js Web Application
│   │   ├── src/
│   │   │   ├── app/         # App Router pages
│   │   │   ├── lib/         # Utilities & services
│   │   │   └── components/  # React components
│   │   └── public/          # Static assets
│   │
│   ├── mobile/              # React Native Mobile App
│   │   ├── App.tsx
│   │   └── app.json
│   │
│   └── api/                 # NestJS Backend
│       ├── src/
│       │   ├── modules/     # Feature modules
│       │   │   ├── auth/
│       │   │   ├── polkadot/
│       │   │   ├── security/
│       │   │   └── ipfs/
│       │   └── main.ts
│       └── prisma/
│
├── packages/
│   └── core/                # Shared utilities
│
├── safdo-docs/              # Documentation
│   ├── mvp_functional_documentation.md
│   ├── presentation_slides.md
│   └── demo_transcript.md
│
└── turbo.json               # Turborepo config
```

---

## ⚙️ **Quick Start (Development Setup)**

### **Prerequisites**

*   Node.js 20+
*   npm 9+
*   Chrome browser (for wallet extensions)

### **1) Installation**

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/safdo-crypto-shield.git
cd safdo-shield

# Install dependencies
npm install
```

### **2) Environment Setup**

```bash
# Backend environment
cd apps/api
cp .env.example .env
# Edit .env and add your configuration
```

### **3) Run Development Server**

```bash
# From root directory - starts all apps concurrently
npm run dev
```

**Access Points:**

*   **Web App:** `http://localhost:3000`
*   **API:** `http://localhost:3001`
*   **Mobile:** Scan QR code in Expo Go app

---

## 🚢 **Deployment Guide**

### **Frontend (Web)**

**Vercel (Recommended):**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd apps/web
vercel
```

**Alternative Platforms:**

*   Netlify
*   GitHub Pages
*   Firebase Hosting

### **Backend (API)**

**Railway.app (Recommended):**

1.  Connect your GitHub repository
2.  Select `apps/api` as root directory
3.  Add environment variables
4.  Deploy

**Alternative Platforms:**

*   Render.com
*   Heroku
*   AWS / Azure / GCP

### **Mobile (React Native)**

```bash
# Build for iOS/Android
cd apps/mobile
eas build --platform all
```

---

## 🧪 **Testing**

```bash
# Run all tests
npm run test

# Run unit tests only
npm run test:unit

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e
```

---

## 🔐 **Security & Disclaimer**

*   **No private keys are ever handled or stored** by the application.
*   This tool **does not provide financial or investment advice**.
*   All blockchain operations are **user-signed through browser extensions only**.
*   You are **responsible for keeping your wallet and environment secure**.
*   This is **educational software** — use at your own risk.

---

## 🎯 **Why This Project Fits Web3 Competition Criteria**

*   **Security-focused** (critical theme in 2024–2025 Web3 hackathons)
*   **Multi-chain** (cross-ecosystem compatibility)
*   **User-centric** (non-custodial by design)
*   **Lightweight + auditable** (ideal for judges)
*   **Production-ready structure** for scaling
*   **MIT License** for open innovation

---

## 📚 **Documentation**

Comprehensive documentation is available in the `safdo-docs/` directory:

*   **[MVP Functional Documentation](safdo-docs/mvp_functional_documentation.md)** - Technical specifications
*   **[Presentation Slides](safdo-docs/presentation_slides.md)** - Pitch deck content
*   **[Demo Transcript](safdo-docs/demo_transcript.md)** - Live demo script
*   **[API Documentation](safdo-docs/api_documentation.md)** - API reference
*   **[Deployment Guide](safdo-docs/deployment_guide.md)** - Production deployment

---

## 🙏 **Thank You**

Thank you for exploring **Safdo Crypto Shield**!

This project is a labor of passion and commitment to building a safer, more transparent Web3 ecosystem.

If you found this project useful, inspiring, or want to contribute, support, or sponsor its further development, please get in touch:

**📧 Email:**

*   rautdeepak55@gmail.com
*   rautdeepak505@gmail.com

Your support helps drive innovation and keep the crypto space secure and accessible for everyone.

---

## � **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

**Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.**
