/**
 * Safdo Crypto Shield - Dashboard Page
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { polkadotWallet } from '@/lib/polkadot/wallet-service';
import { useRouter } from 'next/navigation';

import { useSearchParams } from 'next/navigation';

export default function Dashboard() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isDemo = searchParams.get('demo') === 'true';

    const [isWalletConnected, setIsWalletConnected] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState<any>(null);
    const [blockNumber, setBlockNumber] = useState<number>(18452901);
    const [networkStatus, setNetworkStatus] = useState('Connecting...');

    // Real-time Data State
    const [balance, setBalance] = useState('0.0000');
    const [chainName, setChainName] = useState('Polkadot');

    const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);

    useEffect(() => {
        // Check for persistent session or demo mode
        const sessionData = localStorage.getItem('safdo_session');
        let isSessionValid = false;
        let sessionUser = null;

        if (sessionData) {
            try {
                const session = JSON.parse(sessionData);
                const now = new Date().getTime();
                if (now < session.expiry) {
                    isSessionValid = true;
                    sessionUser = session.user;
                    // Refresh session expiry (extend by 30 mins)
                    const newExpiry = now + 30 * 60 * 1000;
                    localStorage.setItem('safdo_session', JSON.stringify({ ...session, expiry: newExpiry }));
                } else {
                    localStorage.removeItem('safdo_session');
                }
            } catch (e) {
                localStorage.removeItem('safdo_session');
            }
        }

        const isDemoMode = isDemo || sessionUser === 'test_user';

        if (isDemoMode) {
            // Initialize Demo/Test User Mode
            setIsWalletConnected(true);
            setSelectedAccount({
                address: '5FHneW46xGXgs5mMXobLx3rqBaUGJWMVbG3FQoRUasxxYzQ2',
                meta: { name: 'Demo User', source: 'simulation' }
            });
            setNetworkStatus('Connected');
            setBalance('1,247.89');
            setChainName('Polkadot (Simulated)');

            // Start Simulation Loop
            const interval = setInterval(() => {
                setBlockNumber(prev => prev + 1);
                if (Math.random() > 0.7) {
                    setBalance(prev => (parseFloat(prev.replace(',', '')) + (Math.random() - 0.5)).toFixed(2));
                }
            }, 6000);

            return () => clearInterval(interval);
        }

        // Check for existing wallet connection
        const account = polkadotWallet.getSelectedAccount();
        if (account) {
            setIsWalletConnected(true);
            setSelectedAccount(account);
            initializeRealTimeData(account.address);
        } else if (!isSessionValid) {
            // If no valid session and no wallet, redirect to home
            router.push('/');
        }
    }, [isDemo, router]);

    const handleConnect = async () => {
        try {
            const accounts = await polkadotWallet.connectWallet();
            if (accounts.length > 0) {
                polkadotWallet.selectAccount(accounts[0]);
                setIsWalletConnected(true);
                setSelectedAccount(accounts[0]);
                initializeRealTimeData(accounts[0].address);
                setIsConnectModalOpen(false);
                // Persist wallet session if needed, or rely on extension
            }
        } catch (error) {
            console.error(error);
            alert('Failed to connect wallet');
        }
    };

    const initializeRealTimeData = async (address: string) => {
        try {
            setNetworkStatus('Syncing...');
            const api = await polkadotWallet.connectToNetwork('wss://rpc.polkadot.io');
            setNetworkStatus('Connected');
            const chain = await api.rpc.system.chain();
            setChainName(chain.toString());
            await polkadotWallet.subscribeToBlocks((blockNum) => setBlockNumber(blockNum));
            const bal = await polkadotWallet.getBalance(address);
            setBalance(bal);
        } catch (error) {
            console.error('Failed to sync with network:', error);
            setNetworkStatus('Error');
        }
    };

    return (
        <div className="min-h-screen bg-[#0f0f23] text-white font-sans">
            {/* Header */}
            <header className="border-b border-white/10 bg-[#1a1a3e]/50 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">🛡️</div>
                        <span className="font-bold text-lg">Safdo Shield</span>
                        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/20 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            {networkStatus}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <nav className="hidden md:flex items-center gap-6 mr-4 text-sm font-medium text-white/60">
                            <Link href="/#news" className="hover:text-white transition-colors">News</Link>
                            <Link href="/#features" className="hover:text-white transition-colors">Features</Link>
                            <Link href="/#contact" className="hover:text-white transition-colors">Contact</Link>
                        </nav>

                        <div className="hidden md:flex items-center gap-2 text-sm text-white/60 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                            <span>Block:</span>
                            <span className="text-purple-400 font-mono">#{blockNumber.toLocaleString()}</span>
                        </div>

                        {isWalletConnected && selectedAccount?.meta?.source !== 'simulation' ? (
                            <div className="flex items-center gap-3 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/10 transition-colors cursor-pointer group relative">
                                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold">
                                    {selectedAccount?.meta?.name?.slice(0, 2).toUpperCase() || 'US'}
                                </div>
                                <div className="text-sm">
                                    <p className="font-medium">{selectedAccount?.meta?.name || 'User Wallet'}</p>
                                    <p className="text-xs text-white/40 font-mono">
                                        {selectedAccount?.address?.slice(0, 6)}...{selectedAccount?.address?.slice(-4)}
                                    </p>
                                </div>

                                {/* Sign Out Dropdown */}
                                <div className="absolute top-full right-0 mt-2 w-48 bg-[#1a1a3e] border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                                    <button
                                        onClick={() => {
                                            polkadotWallet.disconnect();
                                            localStorage.removeItem('safdo_session');
                                            setIsWalletConnected(false);
                                            setSelectedAccount(null);
                                            router.push('/');
                                        }}
                                        className="w-full text-left px-4 py-3 hover:bg-white/5 text-red-400 flex items-center gap-2"
                                    >
                                        <span>🚪</span> Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                {selectedAccount?.meta?.source === 'simulation' && (
                                    <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10 opacity-60">
                                        <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">
                                            DE
                                        </div>
                                        <div className="text-sm">
                                            <p className="font-medium">Demo User</p>
                                            <button
                                                onClick={() => {
                                                    localStorage.removeItem('safdo_session');
                                                    router.push('/');
                                                }}
                                                className="text-xs text-red-400 hover:underline"
                                            >
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                                <button
                                    onClick={() => setIsConnectModalOpen(true)}
                                    className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-purple-500/25 flex items-center gap-2"
                                >
                                    <span>🔗</span> Connect Wallet
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Portfolio Value"
                        value={`${balance} DOT`}
                        change="+12.5%"
                        isPositive={true}
                        icon="💰"
                    />
                    <StatCard
                        title="Security Score"
                        value="94/100"
                        change="Excellent"
                        isPositive={true}
                        icon="🛡️"
                    />
                    <StatCard
                        title="Active Alerts"
                        value="2"
                        change="Low Risk"
                        isPositive={true}
                        icon="🔔"
                    />
                    <StatCard
                        title="Contracts Scanned"
                        value="47"
                        change="+3 today"
                        isPositive={true}
                        icon="📝"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Security Alerts */}
                        <div className="bg-[#1a1a3e] rounded-2xl border border-white/10 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <span className="text-2xl">🚨</span> Security Alerts
                                </h2>
                                <button className="text-sm text-purple-400 hover:text-purple-300">View All</button>
                            </div>

                            <div className="space-y-4">
                                <AlertItem
                                    severity="high"
                                    title="Suspicious Contract Interaction"
                                    desc="Contract 0x7f...3a9 attempting unauthorized token approval."
                                    time="2 mins ago"
                                />
                                <AlertItem
                                    severity="medium"
                                    title="High Gas Fee Detected"
                                    desc="Transaction fee is 300% higher than network average."
                                    time="15 mins ago"
                                />
                            </div>
                        </div>

                        {/* Real-Time Transactions */}
                        <div className="bg-[#1a1a3e] rounded-2xl border border-white/10 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <span className="text-2xl">⚡</span> Live Transactions
                                </h2>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded">Safe</span>
                                    <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 text-xs rounded">Warning</span>
                                    <span className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded">Critical</span>
                                </div>
                            </div>

                            <div className="space-y-0">
                                <TransactionRow
                                    hash="0x3a...9f21"
                                    type="Transfer"
                                    amount="150.00 DOT"
                                    risk="low"
                                    time="Just now"
                                />
                                <TransactionRow
                                    hash="0x8b...1c4d"
                                    type="Contract Call"
                                    amount="0.00 DOT"
                                    risk="high"
                                    time="12s ago"
                                />
                                <TransactionRow
                                    hash="0x2e...5a7b"
                                    type="Staking"
                                    amount="500.00 DOT"
                                    risk="medium"
                                    time="45s ago"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Network Status */}
                        <div className="bg-[#1a1a3e] rounded-2xl border border-white/10 p-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <span className="text-xl">🌐</span> Network Status
                            </h3>
                            <div className="space-y-4">
                                <NetworkRow name="Polkadot" status="Operational" latency="45ms" color="bg-pink-500" />
                                <NetworkRow name="Kusama" status="Operational" latency="32ms" color="bg-black" />
                                <NetworkRow name="Moonbeam" status="Congested" latency="120ms" color="bg-purple-500" />
                                <NetworkRow name="Acala" status="Operational" latency="55ms" color="bg-red-500" />
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-[#1a1a3e] rounded-2xl border border-white/10 p-6">
                            <h3 className="font-bold mb-4">Quick Actions</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <ActionButton icon="🔍" label="Scan Contract" color="bg-blue-600" />
                                <ActionButton icon="📤" label="Upload to IPFS" color="bg-purple-600" />
                                <ActionButton icon="⏸️" label="Emergency Pause" color="bg-red-600" />
                                <ActionButton icon="⚙️" label="Settings" color="bg-gray-600" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            {/* Connect Wallet Modal */}
            {isConnectModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        onClick={() => setIsConnectModalOpen(false)}
                    />
                    <div className="relative bg-[#1a1a3e] border border-white/10 rounded-2xl p-0 max-w-md w-full shadow-2xl animate-scale-in overflow-hidden">
                        <div className="p-8 border-b border-white/10 bg-white/5">
                            <h3 className="text-2xl font-bold mb-2">Connect Wallet</h3>
                            <p className="text-white/60">Select your preferred Polkadot wallet.</p>
                        </div>

                        <div className="p-8 space-y-4">
                            <WalletOption
                                name="Polkadot.js"
                                icon="🟠"
                                onClick={handleConnect}
                            />
                            <WalletOption
                                name="Talisman"
                                icon="🟣"
                                onClick={handleConnect}
                            />
                            <WalletOption
                                name="SubWallet"
                                icon="🔵"
                                onClick={handleConnect}
                            />
                        </div>

                        <button
                            onClick={() => setIsConnectModalOpen(false)}
                            className="absolute top-4 right-4 text-white/40 hover:text-white"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// Components
function WalletOption({ name, icon, onClick, loading }: any) {
    return (
        <button
            onClick={onClick}
            disabled={loading}
            className="w-full flex items-center justify-between p-4 bg-black/20 hover:bg-purple-500/20 border border-white/5 hover:border-purple-500/50 rounded-xl transition-all group disabled:opacity-50"
        >
            <div className="flex items-center gap-3">
                <span className="text-xl">{icon}</span>
                <span className="font-medium group-hover:text-white transition-colors">{name}</span>
            </div>
            {loading ? (
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
                <span className="text-white/20 group-hover:text-white transition-colors">→</span>
            )}
        </button>
    );
}

function StatCard({ title, value, change, isPositive, icon }: any) {
    return (
        <div className="bg-[#1a1a3e] p-6 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
                <div className="text-white/60 text-sm font-medium">{title}</div>
                <div className="p-2 bg-white/5 rounded-lg text-xl">{icon}</div>
            </div>
            <div className="text-2xl font-bold mb-2">{value}</div>
            <div className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'} flex items-center gap-1`}>
                {isPositive ? '↑' : '↓'} {change}
            </div>
        </div>
    );
}

function AlertItem({ severity, title, desc, time }: any) {
    const colors = {
        high: 'border-red-500/50 bg-red-500/10',
        medium: 'border-yellow-500/50 bg-yellow-500/10',
        low: 'border-green-500/50 bg-green-500/10'
    };

    return (
        <div className={`p-4 rounded-xl border ${colors[severity as keyof typeof colors]} flex gap-4`}>
            <div className="mt-1">
                {severity === 'high' && '🔴'}
                {severity === 'medium' && '🟡'}
                {severity === 'low' && '🟢'}
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm">{title}</h4>
                    <span className="text-xs text-white/40">{time}</span>
                </div>
                <p className="text-xs text-white/60 mt-1">{desc}</p>
            </div>
        </div>
    );
}

function TransactionRow({ hash, type, amount, risk, time }: any) {
    const riskColors = {
        high: 'bg-red-500 text-white',
        medium: 'bg-yellow-500 text-black',
        low: 'bg-green-500 text-white'
    };

    return (
        <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-colors border-b border-white/5 last:border-0">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-lg">
                    {type === 'Transfer' ? '💸' : type === 'Contract Call' ? '📝' : '🔒'}
                </div>
                <div>
                    <div className="font-medium text-sm">{type}</div>
                    <div className="text-xs text-white/40 font-mono">{hash}</div>
                </div>
            </div>
            <div className="text-right">
                <div className="font-bold text-sm">{amount}</div>
                <div className="flex items-center justify-end gap-2 mt-1">
                    <span className="text-xs text-white/40">{time}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${riskColors[risk as keyof typeof riskColors]}`}>
                        {risk}
                    </span>
                </div>
            </div>
        </div>
    );
}

function NetworkRow({ name, status, latency, color }: any) {
    return (
        <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
            <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${color}`}></div>
                <span className="font-medium text-sm">{name}</span>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-xs text-green-400">{status}</span>
                <span className="text-xs text-white/40 font-mono">{latency}</span>
            </div>
        </div>
    );
}

function ActionButton({ icon, label, color }: any) {
    return (
        <button className={`${color} hover:opacity-90 p-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all`}>
            <span className="text-2xl">{icon}</span>
            <span className="text-xs font-bold">{label}</span>
        </button>
    );
}
