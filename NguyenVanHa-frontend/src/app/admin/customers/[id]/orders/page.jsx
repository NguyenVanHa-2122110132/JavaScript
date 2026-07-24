'use client';
import { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import orderServices from '@/services/orderServices';

const STATUS_LABELS = {
    pending: { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-600' },
    processing: { label: 'Đang xử lý', color: 'bg-blue-100 text-blue-600' },
    shipping: { label: 'Đang giao', color: 'bg-purple-100 text-purple-600' },
    shipped: { label: 'Đang giao', color: 'bg-purple-100 text-purple-600' },
    delivered: { label: 'Đã giao', color: 'bg-green-100 text-green-600' },
    completed: { label: 'Hoàn thành', color: 'bg-green-100 text-green-600' },
    cancelled: { label: 'Đã hủy', color: 'bg-red-100 text-red-500' },
};

function CustomerOrdersContent() {
    const { id } = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const customerName = searchParams.get('name') || '';

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [total, setTotal] = useState(0);
    const pageSize = 10;

    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            try {
                const data = await orderServices.getOrdersByUserAdmin(id, page, pageSize);
                setOrders(data.data ?? []);
                setTotal(data.pagination?.total ?? 0);
                const size = data.pagination?.pageSize ?? pageSize;
                const totalCount = data.pagination?.total ?? 0;
                setTotalPage(Math.max(1, Math.ceil(totalCount / size)));
            } catch (error) {
                console.error('Lỗi lấy đơn hàng của khách hàng:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [id, page]);

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => router.push('/admin/customers')}
                    className="text-sm text-muted hover:text-dark">
                    ← Quay lại
                </button>
                <h1 className="text-xl font-bold text-dark">
                    Đơn hàng của khách hàng{customerName ? `: ${customerName}` : ` #${id}`}
                </h1>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <p className="text-muted text-sm">Đang tải...</p>
                </div>
            ) : (
                <>
                    <p className="text-sm text-muted mb-3">Tổng: {total} đơn hàng</p>
                    <div className="bg-white rounded-xl border border-borderCustom overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b border-borderCustom">
                                <tr>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Mã đơn</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Ngày đặt</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Tổng tiền</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Trạng thái</th>
                                    <th className="px-4 py-3"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-10 text-muted text-sm">
                                            Khách hàng này chưa có đơn hàng nào
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map((o) => {
                                        const statusInfo = STATUS_LABELS[o.status] ?? { label: o.status, color: 'bg-gray-100 text-gray-500' };
                                        return (
                                            <tr key={o.id} className="border-b border-borderCustom hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium text-dark">#{o.id}</td>
                                                <td className="px-4 py-3 text-muted">
                                                    {o.created_at ? new Date(o.created_at).toLocaleDateString('vi-VN') : '—'}
                                                </td>
                                                <td className="px-4 py-3 font-medium text-gold">
                                                    {Number(o.total_price ?? o.total ?? 0).toLocaleString('vi-VN')}đ
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                                                        {statusInfo.label}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button
                                                        onClick={() => router.push(`/admin/orders/${o.id}`)}
                                                        className="text-blue-500 hover:underline text-xs">
                                                        Xem chi tiết
                                                    </button>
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

export default function CustomerOrdersPage() {
    return (
        <Suspense fallback={
            <div className="flex justify-center py-20">
                <p className="text-muted text-sm">Đang tải...</p>
            </div>
        }>
            <CustomerOrdersContent />
        </Suspense>
    );
}
