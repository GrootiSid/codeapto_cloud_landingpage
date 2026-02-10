import React from 'react';
import { BlogPost } from '../types';

interface BlogPostProps {
    post: BlogPost;
    onBack: () => void;
    onRequestDemo: (title?: string) => void;
}

const BlogPostView: React.FC<BlogPostProps> = ({ post, onBack, onRequestDemo }) => {
    return (
        <div className="min-h-screen bg-white text-zinc-950 animate-fade-in pt-[50px]">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10 pb-32">

                {/* Editorial Header */}
                {/* Editorial Header */}
                <div className="max-w-5xl mb-12">
                    <div className="flex items-center space-x-6 mb-8">
                        <button onClick={onBack} className="group inline-flex items-center space-x-3 text-zinc-500 font-bold uppercase tracking-widest text-[11px] hover:text-zinc-950 transition-all">
                            <i className="fa-solid fa-arrow-left-long group-hover:-translate-x-2 transition-transform"></i>
                            <span>Back to Blog</span>
                        </button>

                        <div className="h-4 w-px bg-zinc-200"></div>

                        <div className="border border-zinc-200 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-500">
                            {post.category}
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter leading-[0.9] text-zinc-950">
                        {post.title}
                    </h1>

                    <p className="text-2xl md:text-3xl text-zinc-500 font-medium leading-relaxed max-w-3xl">
                        {post.excerpt}
                    </p>
                </div>

                {/* Meta Row (Mobile/Desktop Unified) */}
                <div className="flex flex-wrap items-center gap-8 border-y border-zinc-100 py-8 mb-16">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-zinc-950 text-white rounded-full flex items-center justify-center font-bold text-xs">
                            {post.author.charAt(0)}
                        </div>
                        <div>
                            <div className="font-bold text-sm text-zinc-950">{post.author}</div>
                            <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Editor</div>
                        </div>
                    </div>
                    <div className="h-8 w-px bg-zinc-100 hidden sm:block"></div>
                    <div>
                        <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-0.5">Published</div>
                        <div className="font-bold text-sm text-zinc-950">{post.date}</div>
                    </div>
                    <div className="h-8 w-px bg-zinc-100 hidden sm:block"></div>
                    <div>
                        <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-0.5">Read Time</div>
                        <div className="font-bold text-sm text-zinc-950">{post.readTime}</div>
                    </div>
                </div>

                {/* Cinematic Hero Image - Clean */}
                <div className="relative mb-24">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="relative w-full h-[400px] md:h-[600px] object-cover rounded-2xl shadow-sm"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Minimal Sidebar - Table of Contents / Shares */}
                    <aside className="lg:col-span-3 lg:col-start-1 hidden lg:block">
                        <div className="sticky top-40">
                            <h4 className="text-xs font-black uppercase tracking-widest mb-6">Article Actions</h4>
                            <div className="space-y-4">
                                <button className="w-full text-left group flex items-center justify-between p-4 rounded-xl hover:bg-zinc-50 transition-all border border-transparent hover:border-zinc-100">
                                    <span className="font-bold text-sm text-zinc-500 group-hover:text-zinc-950">Share Article</span>
                                    <i className="fa-solid fa-share-nodes text-zinc-300 group-hover:text-zinc-950"></i>
                                </button>
                                <button className="w-full text-left group flex items-center justify-between p-4 rounded-xl hover:bg-zinc-50 transition-all border border-transparent hover:border-zinc-100">
                                    <span className="font-bold text-sm text-zinc-500 group-hover:text-zinc-950">Save for Later</span>
                                    <i className="fa-regular fa-bookmark text-zinc-300 group-hover:text-zinc-950"></i>
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content - Centered but Left Aligned in Grid */}
                    <div className="lg:col-span-8 lg:col-start-5">
                        <div
                            className="prose prose-xl prose-gray max-w-none 
                            prose-headings:font-black prose-headings:tracking-tight prose-headings:text-zinc-950 
                            prose-p:text-zinc-600 prose-p:leading-loose prose-p:font-medium 
                            prose-strong:text-zinc-950 
                            prose-a:text-blue-600 prose-a:font-bold prose-a:no-underline hover:prose-a:underline 
                            prose-li:text-zinc-600 prose-li:font-medium mb-24"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Integrated CTA - Clean Minimalist */}
                        <div className="bg-zinc-50 border border-zinc-100 rounded-3xl p-12 text-center">
                            <h3 className="text-3xl font-black mb-6 tracking-tight">Ready to orchestrate your enterprise?</h3>
                            <p className="text-zinc-500 text-lg font-medium mb-10 max-w-xl mx-auto">
                                Deploy CodeApto's sovereign cloud mesh today.
                            </p>
                            <button onClick={() => onRequestDemo()} className="bg-zinc-950 text-white px-12 py-5 rounded-full text-sm font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl">
                                Initialize Genesis
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BlogPostView;
