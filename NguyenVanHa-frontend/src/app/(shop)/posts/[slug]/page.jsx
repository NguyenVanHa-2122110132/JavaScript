'use client';
import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import postServices from '@/services/postServices';

export default function PostDetailPage({ params }) {
    const { slug } = use(params);
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await postServices.getPostBySlug(slug);
                setPost(data);
            } catch (error) {
                console.error('Lỗi load chi tiết bài viết:', error);
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    if (notFound || !post) return (
        <div className="text-center py-20">
            <p className="text-muted text-lg mb-4">Không tìm thấy bài viết</p>
            <Link href="/posts" className="text-gold underline text-sm">← Quay lại danh sách</Link>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            {/* Breadcrumb */}
            <div className="text-sm text-muted mb-6">
                <Link href="/posts" className="hover:text-gold transition-colors">Bài viết</Link>
                <span className="mx-2">›</span>
                <span>{post.category}</span>
            </div>

            {/* Ảnh */}
            <div className="bg-cream h-64 rounded-xl flex items-center justify-center overflow-hidden mb-8">
                {post.image
                    ? <img src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${post.image}`} alt={post.title} className="w-full h-full object-cover" />
                    : <span className="text-7xl">📝</span>
                }
            </div>

            {/* Meta */}
            <span className="text-xs text-gold font-medium">{post.category}</span>
            <h1 className="text-3xl font-bold text-dark mt-2 mb-3">{post.title}</h1>
            <p className="text-sm text-muted mb-6">
                {new Date(post.created_at).toLocaleDateString('vi-VN')}
            </p>

            {/* Nội dung */}
            <p className="text-base text-dark leading-relaxed mb-4">{post.description}</p>
            <p className="text-base text-dark leading-relaxed">{post.content}</p>

            {/* Quay lại */}
            <div className="mt-10 pt-6 border-t border-gray-100">
                <Link href="/posts" className="text-sm text-gold hover:underline">← Quay lại danh sách bài viết</Link>
            </div>
        </div>
    );
}