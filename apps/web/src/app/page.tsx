/**
 * Safdo Crypto Shield - Landing Page
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { polkadotWallet } from '@/lib/polkadot/wallet-service';

export default function LandingPage() {
    const router = useRouter();
    const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Check for active session
        const checkSession = () => {
            const sessionData = localStorage.getItem('safdo_session');
            if (sessionData) {
                try {
                    const session = JSON.parse(sessionData);
                    const now = new Date().getTime();

                    if (now < session.expiry) {
                        setIsLoggedIn(true);
                    } else {
                        // Session expired
                        localStorage.removeItem('safdo_session');
                        setIsLoggedIn(false);
                    }
                } catch (e) {
                    // Invalid session data
                    localStorage.removeItem('safdo_session');
                    setIsLoggedIn(false);
                }
            }
        };

        checkSession();
        // Check every minute for expiry
        const interval = setInterval(checkSession, 60000);
        return () => clearInterval(interval);
    }, []);

    const handleConnect = async () => {
        setIsConnecting(true);
        try {
            const accounts = await polkadotWallet.connectWallet();
            if (accounts.length > 0) {
                polkadotWallet.selectAccount(accounts[0]);
                // Set session with 30 min expiry
                const expiry = new Date().getTime() + 30 * 60 * 1000;
                localStorage.setItem('safdo_session', JSON.stringify({ user: 'wallet_user', expiry }));
                router.push('/dashboard');
            } else {
                alert('No accounts found. Please create an account in your wallet extension.');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to connect wallet. Please install Polkadot.js or Talisman extension.');
        } finally {
            setIsConnecting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f0f23] text-white font-sans selection:bg-purple-500/30">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-[#0f0f23]/80 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/20">
                            🛡️
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                            Safdo Shield
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <Link href="/news" className="hover:text-white transition-colors">Tech News</Link>
                        <a href="#about" className="hover:text-white transition-colors">About Us</a>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    </div>

                    <div className="flex items-center gap-4">
                        {isLoggedIn ? (
                            <button
                                onClick={() => router.push('/dashboard')}
                                className="px-6 py-2.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 text-green-400 rounded-lg font-medium transition-all flex items-center gap-2"
                            >
                                <span>⚡</span> Go to Dashboard
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsConnectModalOpen(true)}
                                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-medium transition-all"
                            >
                                Log In
                            </button>
                        )}
                        <button
                            onClick={() => setIsDownloadModalOpen(true)}
                            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-purple-800 hover:scale-105 rounded-lg font-medium shadow-lg shadow-purple-500/25 transition-all flex items-center gap-2"
                        >
                            <span>📱</span> Download App
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10" />

                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-8 animate-fade-in">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                        </span>
                        Live on Polkadot Ecosystem
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                        Secure Your Web3 Journey <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                            With Real-Time Protection
                        </span>
                    </h1>

                    <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
                        The advanced security layer for Polkadot. Monitor transactions, scan smart contracts,
                        and protect your assets with AI-powered threat detection.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => setIsConnectModalOpen(true)}
                            className="w-full sm:w-auto px-8 py-4 bg-white text-purple-900 rounded-xl font-bold hover:bg-gray-100 transition-all shadow-xl shadow-white/10"
                        >
                            Get Started Now
                        </button>
                        <a
                            href="#features"
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all"
                        >
                            View Features
                        </a>
                    </div>

                    {/* Interactive Dashboard Preview */}
                    <div className="mt-20 relative mx-auto max-w-6xl perspective-1000">
                        {/* Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 animate-pulse"></div>

                        <div className="relative bg-[#0f0f23] rounded-xl border border-white/10 shadow-2xl overflow-hidden transform rotate-x-12 hover:rotate-0 transition-transform duration-700 ease-out">
                            {/* Mock Browser Header */}
                            <div className="bg-[#1a1a3e] px-4 py-3 border-b border-white/10 flex items-center gap-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                </div>
                                <div className="flex-1 bg-black/20 rounded-md px-4 py-1 text-xs text-white/30 font-mono text-center">
                                    safdo-shield.app/dashboard
                                </div>
                            </div>

                            {/* Dashboard Content */}
                            <div className="flex h-[500px] text-left">
                                {/* Sidebar */}
                                <div className="w-64 bg-[#1a1a3e]/50 border-r border-white/10 p-6 hidden md:block">
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">🛡️</div>
                                        <span className="font-bold">Safdo</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="p-3 bg-purple-500/20 text-purple-300 rounded-xl font-medium flex items-center gap-3 cursor-default">
                                            <span>📊</span> Overview
                                        </div>
                                        <div className="p-3 text-white/60 hover:bg-white/5 rounded-xl font-medium flex items-center gap-3 transition-colors cursor-default">
                                            <span>🔍</span> Scanner
                                        </div>
                                        <div className="p-3 text-white/60 hover:bg-white/5 rounded-xl font-medium flex items-center gap-3 transition-colors cursor-default">
                                            <span>⚡</span> Activity
                                        </div>
                                        <div className="p-3 text-white/60 hover:bg-white/5 rounded-xl font-medium flex items-center gap-3 transition-colors cursor-default">
                                            <span>⚙️</span> Settings
                                        </div>
                                    </div>
                                </div>

                                {/* Main Area */}
                                <div className="flex-1 p-8 overflow-hidden bg-[#0f0f23]">
                                    {/* Header */}
                                    <div className="flex justify-between items-center mb-8">
                                        <div>
                                            <h3 className="text-2xl font-bold">Dashboard</h3>
                                            <p className="text-white/40 text-sm">Welcome back, Demo User</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/20 animate-pulse">
                                                ● Connected
                                            </span>
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="grid grid-cols-3 gap-6 mb-8">
                                        <div className="bg-[#1a1a3e] p-5 rounded-xl border border-white/10">
                                            <p className="text-white/40 text-xs mb-1">Total Value Protected</p>
                                            <p className="text-2xl font-bold">$124,592.00</p>
                                            <p className="text-green-400 text-xs mt-2">↑ 12.5% this week</p>
                                        </div>
                                        <div className="bg-[#1a1a3e] p-5 rounded-xl border border-white/10">
                                            <p className="text-white/40 text-xs mb-1">Risk Score</p>
                                            <p className="text-2xl font-bold text-green-400">98/100</p>
                                            <p className="text-white/40 text-xs mt-2">Excellent Security</p>
                                        </div>
                                        <div className="bg-[#1a1a3e] p-5 rounded-xl border border-white/10">
                                            <p className="text-white/40 text-xs mb-1">Active Alerts</p>
                                            <p className="text-2xl font-bold">0</p>
                                            <p className="text-white/40 text-xs mt-2">All systems normal</p>
                                        </div>
                                    </div>

                                    {/* Recent Activity */}
                                    <div className="bg-[#1a1a3e] rounded-xl border border-white/10 overflow-hidden">
                                        <div className="p-4 border-b border-white/10 flex justify-between items-center">
                                            <h4 className="font-bold text-sm">Live Transactions</h4>
                                            <span className="text-xs text-purple-400">Real-time Feed</span>
                                        </div>
                                        <div className="divide-y divide-white/5">
                                            {[1, 2, 3].map((_, i) => (
                                                <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i === 0 ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                                                            {i === 0 ? '⬇️' : '⬆️'}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium">{i === 0 ? 'Received DOT' : 'Contract Interaction'}</p>
                                                            <p className="text-xs text-white/40">0x{Math.random().toString(16).slice(2, 8)}...</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-bold">{i === 0 ? '+150.00' : '-25.50'} DOT</p>
                                                        <p className="text-xs text-white/40">Just now</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-24 bg-[#0a0a1a]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise-Grade Security</h2>
                        <p className="text-white/60">Everything you need to stay safe in the Polkadot ecosystem</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon="🔍"
                            title="Smart Contract Scanning"
                            desc="Automated vulnerability detection for ink! and EVM contracts before you interact."
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Real-Time Monitoring"
                            desc="Live transaction feed with AI-powered risk scoring and anomaly detection."
                        />
                        <FeatureCard
                            icon="🔐"
                            title="Non-Custodial"
                            desc="Your keys, your crypto. We never access your private keys or funds."
                        />
                        <FeatureCard
                            icon="🌐"
                            title="Multi-Chain Support"
                            desc="Unified security dashboard for Polkadot, Kusama, Moonbeam, and Acala."
                        />
                        <FeatureCard
                            icon="📱"
                            title="Wallet Integration"
                            desc="Seamlessly connects with Polkadot.js, Talisman, SubWallet, and Enkrypt."
                        />
                        <FeatureCard
                            icon="🔔"
                            title="Instant Alerts"
                            desc="Get notified immediately about suspicious activity on your watched addresses."
                        />
                    </div>
                </div>
            </section>

            {/* Tech News Section */}
            <section id="news" className="py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-bold">Latest Tech Insights</h2>
                        <Link href="/news" className="text-purple-400 hover:text-purple-300 text-sm font-medium">View All Updates →</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* We import newsData dynamically here to avoid circular deps if we were in same file, but we are not. 
                            However, we need to import it at the top. I will add the import in a separate tool call or assume it's added. 
                            Wait, I need to add the import first. 
                            Actually, I can just use the NewsCard component but I need to pass data.
                            Let's assume I will add the import.
                        */}
                        <NewsCard
                            category="AI"
                            date="2 hours ago"
                            title="The Convergence of AI and Blockchain"
                            image="bg-gradient-to-br from-blue-600 to-purple-600"
                            id="1"
                        />
                        <NewsCard
                            category="Crypto"
                            date="5 hours ago"
                            title="Polkadot 2.0: The Future of Interoperability"
                            image="bg-gradient-to-br from-pink-600 to-rose-600"
                            id="2"
                        />
                        <NewsCard
                            category="Web3"
                            date="1 day ago"
                            title="Web3 Gaming: Beyond Play-to-Earn"
                            image="bg-gradient-to-br from-green-600 to-emerald-600"
                            id="3"
                        />
                    </div>
                </div>
            </section>

            {/* Contact & About */}
            <section id="contact" className="py-24 bg-gradient-to-b from-[#0a0a1a] to-[#0f0f23]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                            <p className="text-white/60 mb-8">
                                Have questions about Safdo Shield? Our security experts are here to help you 24/7.
                            </p>

                            <div className="space-y-6">
                                <ContactItem icon="📧" label="Email Us" value="support@safdoshield.com" />
                                <ContactItem icon="🐦" label="Twitter" value="@SafdoShield" />
                                <ContactItem icon="💬" label="Discord" value="Join Community" />
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <h3 className="text-xl font-bold mb-6">Send us a message</h3>
                            <form className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="Name" className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors" />
                                    <input type="email" placeholder="Email" className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors" />
                                </div>
                                <textarea placeholder="Your Message" rows={4} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"></textarea>
                                <button className="w-full py-4 bg-white text-purple-900 font-bold rounded-lg hover:bg-gray-100 transition-colors">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-white/10 bg-[#0a0a1a]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">🛡️</div>
                                <span className="text-lg font-bold">Safdo Shield</span>
                            </div>
                            <p className="text-white/40 max-w-sm">
                                The most advanced security layer for the Polkadot ecosystem.
                                Protecting assets, verifying contracts, and securing the future of Web3.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-bold mb-6">Platform</h4>
                            <ul className="space-y-4 text-white/60">
                                <li><a href="#" className="hover:text-white">Features</a></li>
                                <li><a href="#" className="hover:text-white">Security</a></li>
                                <li><a href="#" className="hover:text-white">Pricing</a></li>
                                <li><a href="#" className="hover:text-white">Roadmap</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-6">Resources</h4>
                            <ul className="space-y-4 text-white/60">
                                <li><a href="#" className="hover:text-white">Documentation</a></li>
                                <li><a href="#" className="hover:text-white">API Reference</a></li>
                                <li><a href="#" className="hover:text-white">Blog</a></li>
                                <li><a href="#" className="hover:text-white">Community</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-white/40 text-sm">
                            © 2025 Deepak Raghunath Raut. All Rights Reserved.
                        </p>
                        <div className="flex gap-6 text-sm text-white/40">
                            <a href="#" className="hover:text-white">Privacy Policy</a>
                            <a href="#" className="hover:text-white">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Login Modal */}
            {isConnectModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        onClick={() => setIsConnectModalOpen(false)}
                    />
                    <div className="relative bg-[#1a1a3e] border border-white/10 rounded-2xl p-0 max-w-md w-full shadow-2xl animate-scale-in overflow-hidden">
                        <div className="p-8 border-b border-white/10 bg-white/5">
                            <h3 className="text-2xl font-bold mb-2">Welcome Back</h3>
                            <p className="text-white/60">Sign in to access your dashboard.</p>
                        </div>

                        <div className="p-8 space-y-6">
                            {/* Test User Login */}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    // Set session with 30 min expiry
                                    const expiry = new Date().getTime() + 30 * 60 * 1000;
                                    localStorage.setItem('safdo_session', JSON.stringify({ user: 'test_user', expiry }));
                                    router.push('/dashboard');
                                }}
                                className="space-y-4"
                            >
                                <p className="text-xs font-bold text-white/40 uppercase tracking-wider">Test User Login</p>
                                <input
                                    type="text"
                                    placeholder="Username (any)"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                                />
                                <input
                                    type="password"
                                    placeholder="Password (any)"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                                />
                                <button
                                    type="submit"
                                    className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-purple-500/25"
                                >
                                    Sign In
                                </button>
                            </form>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-white/10"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-[#1a1a3e] text-white/40">or connect wallet</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <WalletOption
                                    name="Polkadot.js"
                                    icon="🟠"
                                    onClick={handleConnect}
                                    loading={isConnecting}
                                />
                                <WalletOption
                                    name="Talisman"
                                    icon="🟣"
                                    onClick={handleConnect}
                                    loading={isConnecting}
                                />
                            </div>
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

            {/* Download Modal */}
            {isDownloadModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        onClick={() => setIsDownloadModalOpen(false)}
                    />
                    <div className="relative bg-[#1a1a3e] border border-white/10 rounded-2xl p-0 max-w-4xl w-full shadow-2xl animate-scale-in overflow-hidden max-h-[90vh] overflow-y-auto">
                        <div className="p-8 border-b border-white/10 bg-white/5 text-center">
                            <h3 className="text-2xl font-bold mb-2">Download Mobile App</h3>
                            <p className="text-white/60">Scan the QR code to install on your device.</p>
                        </div>

                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* iOS Section */}
                            <div className="flex flex-col items-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-colors group">
                                <div className="w-16 h-16 bg-[#007AFF] text-white rounded-full flex items-center justify-center text-3xl mb-6 shadow-lg shadow-blue-500/20">
                                    🍎
                                </div>
                                <h4 className="text-xl font-bold mb-2">Download for iOS</h4>
                                <p className="text-white/40 text-sm mb-6">Requires iOS 15.0+</p>

                                <div className="bg-white p-4 rounded-xl mb-6 group-hover:scale-105 transition-transform duration-300">
                                    <img
                                        src="/safdo_qr_code_ios.png"
                                        alt="iOS QR Code"
                                        className="w-48 h-48 object-contain"
                                    />
                                </div>
                                <button className="w-full px-6 py-3 bg-[#007AFF] text-white font-bold rounded-lg hover:bg-[#0066CC] transition-colors flex items-center justify-center gap-2">
                                    <span>✈️</span> Join TestFlight
                                </button>
                            </div>

                            {/* Android Section */}
                            <div className="flex flex-col items-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-green-500/50 transition-colors group">
                                <div className="w-16 h-16 bg-[#3DDC84] text-white rounded-full flex items-center justify-center text-3xl mb-6 shadow-lg shadow-green-500/20">
                                    🤖
                                </div>
                                <h4 className="text-xl font-bold mb-2">Download for Android</h4>
                                <p className="text-white/40 text-sm mb-6">Compatible with Android 10+</p>

                                <div className="bg-white p-4 rounded-xl mb-6 group-hover:scale-105 transition-transform duration-300">
                                    <img
                                        src="/safdo_qr_code_android.png"
                                        alt="Android QR Code"
                                        className="w-48 h-48 object-contain"
                                    />
                                </div>
                                <button className="w-full px-6 py-3 bg-[#3DDC84] text-black font-bold rounded-lg hover:bg-[#32b36b] transition-colors flex items-center justify-center gap-2">
                                    <span>📥</span> Download APK
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsDownloadModalOpen(false)}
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

function FeatureCard({ icon, title, desc }: any) {
    return (
        <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-white/60 leading-relaxed">{desc}</p>
        </div>
    );
}

function NewsCard({ category, date, title, image, id }: any) {
    return (
        <Link href={`/news/${id}`} className="group cursor-pointer">
            <div className={`h-48 rounded-xl mb-4 overflow-hidden ${image} relative`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                <div className="w-full h-full bg-white/5 hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="flex items-center gap-3 text-xs font-medium mb-3">
                <span className="text-purple-400">{category}</span>
                <span className="text-white/30">•</span>
                <span className="text-white/40">{date}</span>
            </div>
            <h3 className="text-lg font-bold group-hover:text-purple-400 transition-colors">
                {title}
            </h3>
        </Link>
    );
}

function ContactItem({ icon, label, value }: any) {
    return (
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                {icon}
            </div>
            <div>
                <p className="text-sm text-white/40">{label}</p>
                <p className="font-medium">{value}</p>
            </div>
        </div>
    );
}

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
