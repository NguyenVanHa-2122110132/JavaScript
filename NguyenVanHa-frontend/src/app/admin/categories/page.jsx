'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminTable from '@/components/admin/table/AdminTable';
import categoryServices from '@/services/categoryServices';

const columns = [
    { key: 'stt', label: 'STT' },
    { key: 'category_name', label: 'Tên danh mục' },
    { key: 'slug', label: 'Slug' },
    { key: 'status', label: 'Status' },
];

export default function AdminCategoriesPage() {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const pageSize = 20;

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const data = await categoryServices.getCategoriesByPageSize(currentPage, pageSize);
            setCategories(data.data);
            setTotalPage(data.pagination.pageCount);
        } catch (error) {
            console.error('Lỗi load danh mục:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [currentPage]);

    const handleEdit = (row) => {
        router.push(`/admin/categories/edit?id=${row.id}`);
    };

    const handleDelete = async (id) => {
        if (!confirm('Bạn có chắc muốn xóa danh mục này?')) return;
        try {
            await categoryServices.softDeleteCategory(id);
            fetchCategories();
        } catch (error) {
            console.error('Lỗi xóa danh mục:', error);
            alert('Xóa danh mục thất bại.');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    const displayData = categories.map((c, index) => ({
        ...c,
        stt: (currentPage - 1) * pageSize + index + 1,
        status: (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${c.status === 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                }`}>
                {c.status === 1 ? 'Hiển thị' : 'Ẩn'}
            </span>
        ),
    }));

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý danh mục</h1>
                <button
                    onClick={() => router.push('/admin/categories/new')}
                    className="bg-gold text-white px-4 py-2 rounded-lg text-sm hover:opacity-90"
                >
                    + Thêm
                </button>
            </div>

            <div className="overflow-x-auto">
                <AdminTable
                    columns={columns}
                    data={displayData}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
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
                        className={`px-4 py-2 rounded border text-sm ${currentPage === page ? 'bg-gold text-white border-gold' : 'hover:bg-gray-100'
                            }`}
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