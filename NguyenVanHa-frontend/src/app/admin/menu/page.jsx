'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminTable from '@/components/admin/table/AdminTable';
import menuServices from '@/services/menuServices';

const POSITION_LABELS = {
    mainmenu: 'Menu chính',
    footermenu: 'Menu chân trang',
};

const columns = [
    { key: 'stt', label: 'STT' },
    { key: 'name', label: 'Tên menu' },
    { key: 'link', label: 'Đường dẫn' },
    { key: 'position', label: 'Vị trí' },
    { key: 'sort_order', label: 'Thứ tự' },
    { key: 'status', label: 'Status' },
];

export default function AdminMenuPage() {
    const router = useRouter();
    const [menus, setMenus] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const pageSize = 10;

    const fetchMenus = async () => {
        setLoading(true);
        try {
            const data = await menuServices.getMenusByPageSize(currentPage, pageSize);
            setMenus(data.data ?? []);
            setTotalPage(data.pagination?.pageCount ?? 1);
        } catch (error) {
            console.error('Lỗi load menu:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMenus(); }, [currentPage]);

    const handleEdit = (row) => {
        router.push(`/admin/menu/${row.id}/edit`);
    };

    const handleDelete = async (id) => {
        if (!confirm('Bạn có chắc muốn xóa menu này?')) return;
        try {
            await menuServices.softDeleteMenu(id);
            fetchMenus();
        } catch (error) {
            alert('Xóa menu thất bại.');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    const displayData = menus.map((m, index) => ({
        ...m,
        stt: (currentPage - 1) * pageSize + index + 1,
        position: POSITION_LABELS[m.position] ?? m.position,
        status: (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${m.status === 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                }`}>
                {m.status === 1 ? 'Hiển thị' : 'Ẩn'}
            </span>
        ),
    }));

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý menu</h1>
                <button onClick={() => router.push('/admin/menu/new')}
                    className="bg-gold text-white px-4 py-2 rounded-lg text-sm hover:opacity-90">
                    + Thêm
                </button>
            </div>

            <div className="overflow-x-auto">
                <AdminTable columns={columns} data={displayData}
                    onEdit={handleEdit} onDelete={handleDelete} />
            </div>

            {totalPage > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                    <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded border text-sm disabled:opacity-40 hover:bg-gray-100">
                        ← Trước
                    </button>
                    {Array.from({ length: totalPage }, (_, i) => i + 1).map(page => (
                        <button key={page} onClick={() => setCurrentPage(page)}
                            className={`px-4 py-2 rounded border text-sm ${currentPage === page ? 'bg-gold text-white border-gold' : 'hover:bg-gray-100'
                                }`}>
                            {page}
                        </button>
                    ))}
                    <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPage))}
                        disabled={currentPage === totalPage}
                        className="px-4 py-2 rounded border text-sm disabled:opacity-40 hover:bg-gray-100">
                        Sau →
                    </button>
                </div>
            )}
        </div>
    );
}
