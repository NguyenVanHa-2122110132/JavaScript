'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axiosClient from '@/lib/axiosClient';

export default function CustomersPage() {
    const router = useRouter();
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [total, setTotal] = useState(0);
    const pageSize = 10;

    useEffect(() => {
        fetchCustomers(page);
    }, [page]);

    const fetchCustomers = async (p) => {
        setLoading(true);
        try {
            const token = localStorage.getItem('admin_token');
            const res = await axiosClient.get('/customersByPageSize', {
                params: {
                    'pagination[page]': p,
                    'pagination[pageSize]': pageSize,
                },
                headers: { Authorization: `Bearer ${token}` },
            });
            setCustomers(res.data ?? []);
            setTotal(res.pagination?.total ?? 0);
            setTotalPage(res.pagination?.pageCount ?? 1);
        } catch (err) {
            console.error('Lỗi lấy danh sách khách hàng:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-dark">Quản lý khách hàng</h1>
                <span className="text-sm text-muted">Tổng: {total} khách hàng</span>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <p className="text-muted text-sm">Đang tải...</p>
                </div>
            ) : (
                <>
                    <div className="bg-white rounded-xl border border-borderCustom overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b border-borderCustom">
                                <tr>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">ID</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Khách hàng</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Email</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Số điện thoại</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Địa chỉ</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Ngày sinh</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Ngày tạo</th>
                                    <th className="px-4 py-3"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="text-center py-10 text-muted text-sm">
                                            Không có khách hàng nào
                                        </td>
                                    </tr>
                                ) : (
                                    customers.map((c) => (
                                        <tr key={c.id} className="border-b border-borderCustom hover:bg-gray-50">
                                            <td className="px-4 py-3 text-muted">{c.id}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    {c.image ? (
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${c.image}`}
                                                            alt={c.name}
                                                            className="w-8 h-8 rounded-full object-cover border border-gray-200"
                                                        />
                                                    ) : (
                                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">👤</div>
                                                    )}
                                                    <div>
                                                        <p className="font-medium text-dark">{c.name}</p>
                                                        <p className="text-xs text-muted">{c.username}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-dark">{c.email}</td>
                                            <td className="px-4 py-3 text-dark">{c.phone || '—'}</td>
                                            <td className="px-4 py-3 text-dark">{c.address || '—'}</td>
                                            <td className="px-4 py-3 text-muted">{c.birthday || '—'}</td>
                                            <td className="px-4 py-3 text-muted">
                                                {c.created_at ? new Date(c.created_at).toLocaleDateString('vi-VN') : '—'}
                                            </td>
                                            <td className="px-4 py-3">
                                                <button
                                                    onClick={() => router.push(`/admin/customers/${c.id}/orders?name=${encodeURIComponent(c.name || '')}`)}
                                                    className="text-blue-500 hover:underline text-xs whitespace-nowrap">
                                                    Xem đơn hàng
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {totalPage > 1 && (
                        <div className="flex justify-center gap-2 mt-6">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="px-3 py-1 border border-borderCustom rounded text-sm disabled:opacity-40 hover:bg-gray-50">
                                ← Trước
                            </button>
                            {Array.from({ length: totalPage }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={`px-3 py-1 rounded text-sm border ${page === p ? 'bg-dark text-white border-dark' : 'border-borderCustom hover:bg-gray-50'}`}>
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(totalPage, p + 1))} disabled={page === totalPage}
                                className="px-3 py-1 border border-borderCustom rounded text-sm disabled:opacity-40 hover:bg-gray-50">
                                Sau →
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
