'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminTable from '@/components/admin/table/AdminTable';
import postServices from '@/services/postServices';

const columns = [
    { key: 'stt', label: 'STT' },
    { key: 'title', label: 'Tiêu đề' },
    { key: 'category', label: 'Danh mục' },
    { key: 'status', label: 'Status' },
    { key: 'created_at', label: 'Ngày tạo' },
];

export default function AdminPostsPage() {
    const router = useRouter();
    const [posts, setPosts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const pageSize = 10;

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                const data = await postServices.getPostsByPageSize(currentPage, pageSize);
                setPosts(data.data);
                setTotalPage(data.pagination.pageCount);
            } catch (error) {
                console.error('Lỗi load bài viết:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, [currentPage]);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    const displayData = posts.map((p, index) => ({
        ...p,
        stt: (currentPage - 1) * pageSize + index + 1,
        status: (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.status === 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                {p.status === 1 ? 'Hiển thị' : 'Ẩn'}
            </span>
        ),
        created_at: new Date(p.created_at).toLocaleDateString('vi-VN'),
    }));

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý bài viết</h1>
                <button
                    onClick={() => router.push('/admin/posts/create')}
                    className="bg-gold text-white px-4 py-2 rounded-lg text-sm hover:opacity-90"
                >
                    + Thêm mới
                </button>
            </div>

            <div className="overflow-x-auto">
                <AdminTable columns={columns} data={displayData} />
            </div>

            <div className="flex justify-center items-center gap-2 mt-6">
                <button
                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded border text-sm disabled:opacity-40 hover:bg-gray-100"
                >
                    ← Trước
                </button>

                {Array.from({ length: totalPage }, (_, i) => i + 1).map(page => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-4 py-2 rounded border text-sm ${currentPage === page ? 'bg-gold text-white border-gold' : 'hover:bg-gray-100'}`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPage))}
                    disabled={currentPage === totalPage}
                    className="px-4 py-2 rounded border text-sm disabled:opacity-40 hover:bg-gray-100"
                >
                    Sau →
                </button>
            </div>
        </div>
    );
}