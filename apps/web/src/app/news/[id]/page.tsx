'use client';

import Link from 'next/link';
import { newsData } from '@/lib/news-data';
import { notFound } from 'next/navigation';

export default function NewsDetailPage({ params }: { params: { id: string } }) {
    const item = newsData.find(n => n.id === params.id);

    if (!item) {
        return notFound();
    }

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
                            href="/news"
                            className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-medium transition-all"
                        >
                            Back to News
                        </Link>
                    </div>
                </div>
            </nav>

            <article className="pt-32 pb-24 px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="inline-block px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm font-bold mb-6">
                            {item.category}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                            {item.title}
                        </h1>
                        <div className="flex items-center justify-center gap-4 text-white/60 text-sm">
                            <span>{item.date}</span>
                            <span>•</span>
                            <span>By {item.author}</span>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className={`w-full h-64 md:h-96 rounded-2xl mb-12 ${item.image} shadow-2xl shadow-purple-500/10`} />

                    {/* Content */}
                    <div className="prose prose-invert prose-lg max-w-none">
                        <p className="text-xl text-white/80 leading-relaxed mb-8 font-medium">
                            {item.excerpt}
                        </p>
                        <div className="space-y-6 text-white/70">
                            <p>{item.content}</p>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <p>
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                            <h3>The Impact on the Ecosystem</h3>
                            <p>
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                            </p>
                            <blockquote>
                                &ldquo;This technology is not just an evolution, it&rsquo;s a revolution in how we perceive digital ownership and intelligence.&rdquo;
                            </blockquote>
                            <p>
                                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                            </p>
                        </div>
                    </div>
                </div>
            </article>

            {/* Footer */}
            <footer className="py-12 border-t border-white/10 bg-[#0a0a1a]">
                <div className="max-w-7xl mx-auto px-6 text-center text-white/40 text-sm">
                    <p>© 2025 Safdo Shield. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}
