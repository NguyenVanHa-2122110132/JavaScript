'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminTable from '@/components/admin/table/AdminTable';
import productServices from '@/services/productServices';

const columns = [
    { key: 'stt', label: 'STT' },
    { key: 'image', label: 'Ảnh' },
    { key: 'name', label: 'Tên sản phẩm' },
    { key: 'price', label: 'Giá' },
    { key: 'status', label: 'Status' },
];

export default function AdminProductsPage() {
    const router = useRouter();
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const pageSize = 10;

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await productServices.getProductsByPageSize(currentPage, pageSize);
            setProducts(data.data);
            setTotalPage(data.pagination.pageCount);
        } catch (error) {
            console.error('Lỗi load sản phẩm:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [currentPage]);

    const handleEdit = (row) => {
        router.push(`/admin/products/${row.id}/edit`);
    };

    const handleDelete = async (id) => {
        if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;
        try {
            await productServices.softDeleteProduct(id);
            await fetchProducts();
        } catch (error) {
            console.error('Lỗi xóa sản phẩm:', error);
            alert('Xóa thất bại.');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    const displayData = products.map((p, index) => ({
        ...p,
        stt: (currentPage - 1) * pageSize + index + 1,
        name: p.product_name,
        image: (
            <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${p.image}`}
                alt={p.product_name}
                className="w-12 h-12 object-cover rounded"
            />
        ),
        price: Number(p.price).toLocaleString('vi-VN') + 'đ',
        status: (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.status === 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                }`}>
                {p.status === 1 ? 'Hiển thị' : 'Ẩn'}
            </span>
        ),
    }));

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý sản phẩm</h1>
                <button
                    onClick={() => router.push('/admin/products/new')}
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

            {/* Phân trang */}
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