# Safdo Shield MVP - Functional Documentation

## 1. Executive Summary
Safdo Shield is a privacy-first, non-custodial security layer for the Polkadot ecosystem. It provides real-time threat detection, smart contract scanning, and transaction monitoring without ever accessing user private keys. This MVP demonstrates the core web interface, wallet integration, and mobile app distribution flow.

## 2. User Flow Diagram
```mermaid
graph TD
    A[Landing Page] -->|Click 'Log In'| B(Login Modal)
    A -->|Click 'Download App'| C(Mobile Download Modal)
    A -->|Scroll| D(Features & News)
    
    B -->|Enter Test Credentials| E[Dashboard (Demo Mode)]
    B -->|Connect Wallet| F[Dashboard (Live Mode)]
    
    E -->|View Stats| G[Real-time Monitoring]
    E -->|Check Alerts| H[Security Scanner]
    E -->|Sign Out| A
    
    F -->|View Wallet Data| G
    F -->|Sign Out| A
```

## 3. Key Features Breakdown

### 3.1 Landing Page
The entry point for all users, designed to build trust and explain the value proposition.
- **Hero Section:** High-impact visuals with a clear "Get Started" call to action.
- **Interactive Preview:** A simulated dashboard view that engages users immediately.
- **Session Persistence:** Users who navigate away (e.g., to "Features") are remembered and can return to the dashboard instantly.
- **Auto-Logout:** For security, sessions automatically expire after 30 minutes of inactivity.

### 3.2 Authentication System
A dual-mode authentication system catering to both new users and crypto-natives.
- **Test User Login:** Allows investors and new users to explore the platform without a wallet.
    - *Credentials:* Any username/password (e.g., `demo`/`demo`).
    - *Result:* Redirects to a simulated dashboard environment.
- **Wallet Connection:** Supports Polkadot.js and Talisman wallets.
    - *Result:* Connects to the real Polkadot blockchain and displays actual account data.

### 3.3 Security Dashboard
The command center for user security.
- **Real-Time Stats:** Displays "Total Value Protected" and current "Risk Score".
- **Live Transaction Feed:** A scrolling list of recent network activities (simulated in demo mode).
- **Security Scanner:**
    - **Contract Scanning:** Analyzes smart contracts for vulnerabilities (Reentrancy, Overflow, etc.).
    - **Risk Scoring:** Assigns a score (0-100) based on findings.
    - **Active Alerts:** Highlights critical issues requiring immediate attention.

### 3.4 Mobile App Distribution
- **Dedicated Modal:** A "Download App" button opens a modal with QR codes for iOS and Android.
- **Direct Links:** Provides direct access to TestFlight (iOS) and APK download (Android).

## 4. Technical Architecture
- **Frontend:** Next.js 14 (React) with TypeScript and Tailwind CSS.
- **State Management:** React Hooks (`useState`, `useEffect`) and `localStorage` for session persistence.
- **Blockchain Integration:** `@polkadot/api` for connecting to the Polkadot relay chain.
- **Monorepo:** Managed via Turborepo, sharing core logic between Web and Mobile apps.

## 5. Security Logic
The platform employs a heuristic scanning engine:
- **Critical (30pts):** Missing access controls.
- **High (20pts):** Unchecked external calls, Reentrancy.
- **Medium (10pts):** Integer overflows, Insecure randomness.
- **Low (5pts):** Storage exhaustion.
- **Info (1pt):** General code quality notices.
*Total Score is capped at 100 (High Risk).*
