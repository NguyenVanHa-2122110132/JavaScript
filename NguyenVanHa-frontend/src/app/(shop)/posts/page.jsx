'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import postServices from '@/services/postServices';

export default function PostsPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await postServices.getPosts();
                setPosts(data);
            } catch (error) {
                console.error('Lỗi load bài viết:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    return (
        <div>
            <h1 className="text-2xl font-bold text-dark mb-8">Bài viết</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.map(post => (
                    <Link key={post.id} href={`/posts/${post.slug}`}>
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                            <div className="bg-cream h-48 flex items-center justify-center overflow-hidden">
                                {post.image
                                    ? <img src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${post.image}`} alt={post.title} className="w-full h-full object-cover" />
                                    : <span className="text-5xl">📝</span>
                                }
                            </div>
                            <div className="p-4">
                                <span className="text-xs text-gold font-medium">{post.category}</span>
                                <h2 className="font-semibold text-dark mt-1 mb-2">{post.title}</h2>
                                <p className="text-sm text-muted mb-3">{post.description}</p>
                                <span className="text-xs text-muted">
                                    {new Date(post.created_at).toLocaleDateString('vi-VN')}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}