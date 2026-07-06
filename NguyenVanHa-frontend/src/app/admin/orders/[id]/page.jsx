'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axiosClient from '@/lib/axiosClient';

const STATUS_LABELS = {
    'pending': { label: 'Chờ xử lý', color: 'bg-yellow-100 text-yellow-600' },
    'processing': { label: 'Đang xử lý', color: 'bg-blue-100 text-blue-600' },
    'shipping': { label: 'Đang giao', color: 'bg-purple-100 text-purple-600' },
    'completed': { label: 'Hoàn thành', color: 'bg-green-100 text-green-600' },
    'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-500' },
};

export default function OrderDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [order, setOrder] = useState(null);
    const [details, setDetails] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('admin_token');
                const headers = { Authorization: `Bearer ${token}` };
                const [orderRes, detailRes] = await Promise.all([
                    axiosClient.get(`/orders/${id}`, { headers }),
                    axiosClient.get(`/getByOrderId/${id}`, { headers }),
                ]);
                setOrder(orderRes.data ?? orderRes);
                setDetails(detailRes.data ?? detailRes ?? []);
            } catch (err) {
                console.error('Lỗi lấy chi tiết đơn hàng:', err);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchData();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    if (!order) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Không tìm thấy đơn hàng</p>
        </div>
    );

    const statusInfo = STATUS_LABELS[order.status] ?? { label: order.status, color: 'bg-gray-100 text-gray-500' };

    return (
        <div className="max-w-4xl">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => router.push('/admin/orders')}
                    className="text-sm text-muted hover:text-dark">
                    ← Quay lại
                </button>
                <h1 className="text-xl font-bold text-dark">Chi tiết đơn hàng #{order.id}</h1>
            </div>

            {/* Thông tin đơn hàng */}
            <div className="bg-white rounded-xl border border-borderCustom p-6 mb-6">
                <h2 className="text-sm font-semibold text-dark mb-4">Thông tin đơn hàng</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="text-muted mb-1">Khách hàng</p>
                        <p className="font-medium text-dark">{order.user?.name || order.name || '—'}</p>
                    </div>
                    <div>
                        <p className="text-muted mb-1">Số điện thoại</p>
                        <p className="font-medium text-dark">{order.user?.phone || order.phone || '—'}</p>
                    </div>
                    <div>
                        <p className="text-muted mb-1">Địa chỉ</p>
                        <p className="font-medium text-dark">{order.user?.address || order.address || '—'}</p>
                    </div>
                    <div>
                        <p className="text-muted mb-1">Ngày đặt</p>
                        <p className="font-medium text-dark">
                            {order.created_at ? new Date(order.created_at).toLocaleDateString('vi-VN') : '—'}
                        </p>
                    </div>
                    <div>
                        <p className="text-muted mb-1">Trạng thái</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                            {statusInfo.label}
                        </span>
                    </div>
                    <div>
                        <p className="text-muted mb-1">Tổng tiền</p>
                        <p className="font-bold text-gold text-base">
                            {Number(order.total_price ?? order.total ?? 0).toLocaleString('vi-VN')}đ
                        </p>
                    </div>
                </div>
            </div>

            {/* Danh sách sản phẩm */}
            <div className="bg-white rounded-xl border border-borderCustom overflow-hidden">
                <div className="px-6 py-4 border-b border-borderCustom">
                    <h2 className="text-sm font-semibold text-dark">Sản phẩm trong đơn</h2>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-borderCustom">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Sản phẩm</th>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Đơn giá</th>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Số lượng</th>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Thành tiền</th>
                        </tr>
                    </thead>
                    <tbody>
                        {details.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="text-center py-10 text-muted text-sm">
                                    Không có sản phẩm
                                </td>
                            </tr>
                        ) : (
                            details.map((d, i) => (
                                <tr key={i} className="border-b border-borderCustom hover:bg-gray-50">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {d.product?.image && (
                                                <img
                                                    src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${d.product.image}`}
                                                    alt={d.product?.product_name}
                                                    className="w-10 h-10 object-cover rounded border border-gray-200"
                                                />
                                            )}
                                            <p className="font-medium text-dark">
                                                {d.product?.product_name ?? d.product_name ?? '—'}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-dark">
                                        {Number(d.price ?? 0).toLocaleString('vi-VN')}đ
                                    </td>
                                    <td className="px-4 py-3 text-dark">{d.quantity ?? d.qty ?? 0}</td>
                                    <td className="px-4 py-3 font-medium text-dark">
                                        {Number((d.price ?? 0) * (d.quantity ?? d.qty ?? 0)).toLocaleString('vi-VN')}đ
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}