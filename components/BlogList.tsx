import React from 'react';
import { BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';

interface BlogListProps {
    onSelectPost: (post: BlogPost) => void;
    onBack: () => void;
}

const BlogList: React.FC<BlogListProps> = ({ onSelectPost, onBack }) => {
    return (
        <div className="min-h-screen bg-white text-zinc-950 animate-fade-in pt-[50px]">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
                <button onClick={onBack} className="mb-6 group inline-flex items-center space-x-3 text-zinc-400 font-bold uppercase tracking-widest text-[11px] hover:text-zinc-950 transition-all">
                    <i className="fa-solid fa-arrow-left-long group-hover:-translate-x-2 transition-transform"></i>
                    <span>Back to Home</span>
                </button>

                <div className="text-center mb-10 md:mb-16">
                    <h1 className="text-hero text-6xl md:text-8xl font-black mb-4 tracking-tighter leading-[0.9]">
                        Enterprise <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 to-zinc-500">Insights.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-500 leading-relaxed font-medium mb-8 max-w-3xl mx-auto">
                        Deep dives into the future of autonomous commerce, sovereign infrastructure, and enterprise orchestration.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-20">
                    {BLOG_POSTS.map((post) => (
                        <div
                            key={post.id}
                            onClick={() => onSelectPost(post)}
                            className="group cursor-pointer flex flex-col h-full"
                        >
                            <div className="relative overflow-hidden rounded-[2.5rem] mb-8 border border-zinc-100 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay"></div>
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-950 z-20">
                                    {post.category}
                                </div>
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center space-x-4 mb-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                                    <span>{post.date}</span>
                                    <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h2 className="text-3xl font-black mb-4 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-zinc-500 font-medium leading-relaxed mb-6 line-clamp-3">
                                    {post.excerpt}
                                </p>
                            </div>
                            <div className="inline-flex items-center space-x-2 text-zinc-950 font-bold uppercase tracking-widest text-xs mt-auto group-hover:translate-x-2 transition-transform">
                                <span>Read Article</span>
                                <i className="fa-solid fa-arrow-right-long"></i>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogList;
