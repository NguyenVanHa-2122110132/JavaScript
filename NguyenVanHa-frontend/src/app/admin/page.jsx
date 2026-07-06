'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axiosClient from '@/lib/axiosClient';

const STATUS_LABELS = {
  'pending': { label: 'Chờ xử lý', color: 'bg-yellow-100 text-yellow-700' },
  'processing': { label: 'Đang xử lý', color: 'bg-blue-100 text-blue-700' },
  'shipping': { label: 'Đang giao', color: 'bg-purple-100 text-purple-700' },
  'completed': { label: 'Hoàn thành', color: 'bg-green-100 text-green-700' },
  'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-500' },
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({ products: 0, orders: 0, customers: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        const headers = { Authorization: `Bearer ${token}` };

        const [productsRes, ordersRes, customersRes] = await Promise.all([
          axiosClient.get('/productsByPageSize', {
            params: { 'pagination[page]': 1, 'pagination[pageSize]': 1 }
          }),
          axiosClient.get('/ordersByPageSize', {
            params: {
              'pagination[page]': 1,
              'pagination[pageSize]': 5,
              'populate[0]': 'user',
            },
            headers,
          }),
          axiosClient.get('/customersByPageSize', {
            params: { 'pagination[page]': 1, 'pagination[pageSize]': 1 },
            headers,
          }),
        ]);

        setStats({
          products: productsRes.pagination?.total ?? 0,
          orders: ordersRes.pagination?.total ?? 0,
          customers: customersRes.pagination?.total ?? 0,
        });
        setRecentOrders(ordersRes.data ?? []);
      } catch (err) {
        console.error('Lỗi load dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { label: 'Tổng sản phẩm', value: stats.products, icon: '👗', color: 'bg-blue-50 text-blue-600' },
    { label: 'Tổng đơn hàng', value: stats.orders, icon: '📦', color: 'bg-green-50 text-green-600' },
    { label: 'Khách hàng', value: stats.customers, icon: '👤', color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-dark mb-8">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-6 shadow-sm">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4 ${s.color}`}>
              {s.icon}
            </div>
            <p className="text-muted text-sm">{s.label}</p>
            <p className="text-2xl font-bold text-dark mt-1">
              {loading ? '...' : s.value.toLocaleString('vi-VN')}
            </p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-dark">Đơn hàng gần đây</h2>
          <button onClick={() => router.push('/admin/orders')}
            className="text-xs text-gold hover:underline">
            Xem tất cả →
          </button>
        </div>
        {loading ? (
          <p className="text-muted text-sm text-center py-6">Đang tải...</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted border-b">
                <th className="text-left pb-3">Mã đơn</th>
                <th className="text-left pb-3">Khách hàng</th>
                <th className="text-left pb-3">Tổng tiền</th>
                <th className="text-left pb-3">Ngày đặt</th>
                <th className="text-left pb-3">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-muted">
                    Chưa có đơn hàng nào
                  </td>
                </tr>
              ) : (
                recentOrders.map((o) => {
                  const statusInfo = STATUS_LABELS[o.status] ?? { label: o.status, color: 'bg-gray-100 text-gray-500' };
                  return (
                    <tr key={o.id} className="border-b last:border-0 hover:bg-gray-50 cursor-pointer"
                      onClick={() => router.push(`/admin/orders/${o.id}`)}>
                      <td className="py-3 font-medium text-gold">#{o.id}</td>
                      <td className="py-3">{o.user?.name || '—'}</td>
                      <td className="py-3 font-medium">
                        {Number(o.total ?? 0).toLocaleString('vi-VN')}đ
                      </td>
                      <td className="py-3 text-muted">
                        {o.created_at ? new Date(o.created_at).toLocaleDateString('vi-VN') : '—'}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}