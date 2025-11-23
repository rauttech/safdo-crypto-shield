'use client';

import Link from 'next/link';
import { newsData } from '@/lib/news-data';

export default function NewsPage() {
    return (
        <div className="min-h-screen bg-[#0f0f23] text-white font-sans selection:bg-purple-500/30">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-[#0f0f23]/80 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/20">
                            🛡️
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                            Safdo Shield
                        </span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/"
                            className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-medium transition-all"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Header */}
            <section className="pt-32 pb-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Insights</span>
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto">
                        The latest updates on Crypto, Blockchain, Web3, and Artificial Intelligence.
                    </p>
                </div>
            </section>

            {/* News Grid */}
            <section className="pb-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {newsData.map((item) => (
                            <Link href={`/news/${item.id}`} key={item.id} className="group">
                                <div className="bg-[#1a1a3e] rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300 h-full flex flex-col">
                                    {/* Image Placeholder */}
                                    <div className={`h-48 w-full ${item.image} relative overflow-hidden`}>
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                                        <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
                                            {item.category}
                                        </div>
                                    </div>

                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 text-xs text-white/40 mb-3">
                                            <span>{item.date}</span>
                                            <span>•</span>
                                            <span>{item.author}</span>
                                        </div>
                                        <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors line-clamp-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-white/60 text-sm line-clamp-3 mb-4 flex-1">
                                            {item.excerpt}
                                        </p>
                                        <div className="flex items-center text-purple-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                                            Read Article →
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-white/10 bg-[#0a0a1a]">
                <div className="max-w-7xl mx-auto px-6 text-center text-white/40 text-sm">
                    <p>© 2025 Safdo Shield. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}
