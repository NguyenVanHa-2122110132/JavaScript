'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import orderServices from '@/services/orderServices';

const STATUS_LABELS = {
    'pending': { label: 'Chờ xử lý', color: 'bg-yellow-100 text-yellow-600' },
    'processing': { label: 'Đang xử lý', color: 'bg-blue-100 text-blue-600' },
    'shipping': { label: 'Đang giao', color: 'bg-purple-100 text-purple-600' },
    'completed': { label: 'Hoàn thành', color: 'bg-green-100 text-green-600' },
    'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-500' },
};

export default function AdminOrdersPage() {
    const router = useRouter();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [total, setTotal] = useState(0);
    const pageSize = 10;

    useEffect(() => { fetchOrders(page); }, [page]);

    const fetchOrders = async (p) => {
        setLoading(true);
        try {
            const res = await orderServices.getOrdersByPageSize(p, pageSize);
            setOrders(res.data ?? []);
            setTotal(res.pagination?.total ?? 0);
            setTotalPage(res.pagination?.pageCount ?? 1);
        } catch (err) {
            console.error('Lỗi lấy đơn hàng:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            await orderServices.updateOrderStatus(id, status);
            fetchOrders(page);
        } catch (err) {
            alert('Cập nhật trạng thái thất bại!');
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-dark">Quản lý đơn hàng</h1>
                <span className="text-sm text-muted">Tổng: {total} đơn hàng</span>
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
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Tổng tiền</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Trạng thái</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Ngày tạo</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-10 text-muted text-sm">
                                            Không có đơn hàng nào
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map((o) => {
                                        const statusInfo = STATUS_LABELS[o.status] ?? { label: o.status, color: 'bg-gray-100 text-gray-500' };
                                        return (
                                            <tr key={o.id} className="border-b border-borderCustom hover:bg-gray-50">
                                                <td className="px-4 py-3 text-muted">#{o.id}</td>
                                                <td className="px-4 py-3 text-dark">
                                                    <p className="font-medium">{o.user?.name || '—'}</p>
                                                    <p className="text-xs text-muted">{o.user?.email || '—'}</p>
                                                </td>
                                                <td className="px-4 py-3 text-dark font-medium">
                                                    {Number(o.total ?? 0).toLocaleString('vi-VN')}đ
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                                                        {statusInfo.label}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-muted">
                                                    {o.created_at ? new Date(o.created_at).toLocaleDateString('vi-VN') : '—'}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <select
                                                            value={o.status}
                                                            onChange={e => handleStatusChange(o.id, e.target.value)}
                                                            className="border border-borderCustom rounded px-2 py-1 text-xs focus:outline-none focus:border-gold">
                                                            {Object.entries(STATUS_LABELS).map(([val, { label }]) => (
                                                                <option key={val} value={val}>{label}</option>
                                                            ))}
                                                        </select>
                                                        <button onClick={() => router.push(`/admin/orders/${o.id}`)}
                                                            className="px-3 py-1 text-xs rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                                                            Xem
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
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