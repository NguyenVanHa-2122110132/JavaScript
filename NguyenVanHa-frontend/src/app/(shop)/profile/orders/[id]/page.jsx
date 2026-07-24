'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import orderServices from '@/services/orderServices';

function OrderStatusBadge({ status }) {
    const map = {
        pending: { label: 'Chờ xác nhận', className: 'bg-yellow-50 text-yellow-600' },
        processing: { label: 'Đang xử lý', className: 'bg-blue-50 text-blue-600' },
        shipped: { label: 'Đang giao', className: 'bg-purple-50 text-purple-600' },
        delivered: { label: 'Đã giao', className: 'bg-green-50 text-green-600' },
        completed: { label: 'Hoàn thành', className: 'bg-green-50 text-green-600' },
        cancelled: { label: 'Đã hủy', className: 'bg-red-50 text-red-500' },
    };
    const info = map[status] ?? { label: status, className: 'bg-gray-100 text-gray-500' };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${info.className}`}>
            {info.label}
        </span>
    );
}

export default function OrderDetailPage() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [orderData, itemsData] = await Promise.all([
                    orderServices.getOrderById(id),
                    orderServices.getOrderItems(id),
                ]);
                setOrder(orderData.data ?? orderData);
                setItems(itemsData.data ?? itemsData ?? []);
            } catch (err) {
                console.error('Lỗi khi lấy chi tiết đơn hàng:', err);
                setError('Không tải được chi tiết đơn hàng.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    if (error) return (
        <div className="max-w-2xl mx-auto py-10">
            <p className="text-red-500 text-sm">{error}</p>
        </div>
    );

    return (
        <ProtectedRoute>
            <div className="max-w-2xl mx-auto py-10">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold text-dark">Chi tiết đơn hàng #{order?.id}</h1>
                    <Link href="/profile" className="text-sm text-gold hover:underline">
                        ← Quay lại
                    </Link>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col gap-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">Ngày đặt</span>
                            <span className="text-sm text-dark font-medium">
                                {new Date(order?.created_at).toLocaleDateString('vi-VN')}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">Trạng thái</span>
                            <OrderStatusBadge status={order?.status} />
                        </div>
                        <div className="flex flex-col gap-1 col-span-2">
                            <span className="text-xs text-gray-400">Tổng tiền</span>
                            <span className="text-lg text-gold font-bold">
                                {Number(order?.total).toLocaleString('vi-VN')} đ
                            </span>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                        <h2 className="text-sm font-semibold text-dark mb-4">Sản phẩm trong đơn</h2>
                        <div className="flex flex-col gap-4">
                            {items.map((item) => (
                                <div key={item.id} className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-0">
                                    {item.product?.image && (
                                        <img
                                            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${item.product.image}`}
                                            alt={item.product.product_name}
                                            className="w-14 h-14 rounded-lg object-cover border border-gray-100"
                                        />
                                    )}
                                    <div className="flex-1 flex items-center justify-between">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm font-medium text-dark">
                                                {item.product?.product_name}
                                            </span>
                                            <span className="text-xs text-gray-400">
                                                SL: {item.qty} × {Number(item.price).toLocaleString('vi-VN')} đ
                                            </span>
                                        </div>
                                        <span className="text-sm font-semibold text-dark">
                                            {Number(item.total).toLocaleString('vi-VN')} đ
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}