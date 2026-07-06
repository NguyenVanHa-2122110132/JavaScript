'use client';
import { useState, useEffect } from 'react';
import AdminTable from '@/components/admin/table/AdminTable';
import brandServices from '@/services/brandServices';

const columns = [
    { key: 'stt', label: 'STT' },
    { key: 'name', label: 'Tên thương hiệu' },
    { key: 'slug', label: 'Slug' },
    { key: 'status', label: 'Status' },
];

export default function AdminBrandsPage() {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const data = await brandServices.getBrands();
                setBrands(data);
            } catch (error) {
                console.error('Lỗi load thương hiệu:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchBrands();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    const displayData = brands.map((b, index) => ({
        ...b,
        stt: index + 1,
        status: (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${b.status === 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                {b.status === 1 ? 'Hiển thị' : 'Ẩn'}
            </span>
        ),
    }));

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý thương hiệu</h1>
                <button className="bg-gold text-white px-4 py-2 rounded-lg text-sm hover:opacity-90">
                    + Thêm
                </button>
            </div>
            <div className="overflow-x-auto">
                <AdminTable columns={columns} data={displayData} />
            </div>
        </div>
    );
}