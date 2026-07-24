'use client';
import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import axiosClient from '@/lib/axiosClient';
import orderServices from '@/services/orderServices';
import Link from 'next/link';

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

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [form, setForm] = useState({
        name: '', phone: '', address: '', birthday: '', gender: '1', image: null,
    });
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem('user');
            if (stored && stored !== 'undefined') {
                const u = JSON.parse(stored);
                setUser(u);
                setForm({
                    name: u.name || '',
                    phone: u.phone || '',
                    address: u.address || '',
                    birthday: u.birthday || '',
                    gender: String(u.gender ?? '1'),
                    image: null,
                });
            }
        } catch (_) { }
    }, []);

    useEffect(() => {
        if (!user?.id) return;
        const fetchOrders = async () => {
            setOrdersLoading(true);
            try {
                const data = await orderServices.getOrdersByUser(user.id);
                setOrders(data.data ?? data ?? []);
            } catch (err) {
                console.error('Lỗi khi lấy đơn hàng:', err);
            } finally {
                setOrdersLoading(false);
            }
        };
        fetchOrders();
    }, [user?.id]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image' && files?.[0]) {
            setForm({ ...form, image: files[0] });
            setPreview(URL.createObjectURL(files[0]));
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const token = localStorage.getItem('token');

            // Nếu có ảnh mới thì dùng FormData, không thì dùng JSON
            let res;
            if (form.image) {
                const formData = new FormData();
                formData.append('name', form.name);
                formData.append('phone', form.phone);
                formData.append('address', form.address);
                formData.append('birthday', form.birthday);
                formData.append('gender', form.gender);
                formData.append('image', form.image);
                res = await axiosClient.post('/auth/me?_method=PUT', formData, {
                    headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
                });
            } else {
                res = await axiosClient.put('/auth/me', {
                    name: form.name,
                    email: user.email,
                    username: user.username,
                    phone: form.phone,
                    address: form.address,
                    birthday: form.birthday,
                    gender: form.gender,
                }, {
                    headers: { Authorization: `Bearer ${token}` },
                });
            }

            const updatedUser = { ...user, ...res.data ?? res };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            setSuccess('Cập nhật thông tin thành công!');
            setEditing(false);
            setPreview(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Cập nhật thất bại');
        } finally {
            setLoading(false);
        }
    };

    const imageUrl = preview
        ? preview
        : user?.image
            ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${user.image}`
            : null;

    return (
        <ProtectedRoute>
            <div className="max-w-2xl mx-auto py-10">
                <h1 className="text-2xl font-bold text-dark mb-8">Thông tin tài khoản</h1>

                {success && (
                    <div className="mb-4 bg-green-50 border border-green-200 text-green-600 text-sm rounded-lg px-4 py-3">
                        {success}
                    </div>
                )}
                {error && (
                    <div className="mb-4 bg-red-50 border border-red-200 text-red-500 text-sm rounded-lg px-4 py-3">
                        {error}
                    </div>
                )}

                {user && (
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col gap-6">

                        {/* Avatar */}
                        <div className="flex items-center gap-5">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={user.name}
                                    className="w-20 h-20 rounded-full object-cover border border-gray-200"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                                    👤
                                </div>
                            )}
                            <div>
                                <p className="text-xl font-semibold text-dark">{user.name}</p>
                                <p className="text-sm text-gray-400">
                                    {user.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}
                                </p>
                            </div>
                        </div>

                        {/* Nội dung */}
                        {editing ? (
                            <form onSubmit={handleSubmit} className="border-t border-gray-100 pt-6 flex flex-col gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs text-gray-400">Họ và tên</label>
                                        <input name="name" value={form.name} onChange={handleChange}
                                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gold"
                                            placeholder="Họ và tên" />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs text-gray-400">Số điện thoại</label>
                                        <input name="phone" value={form.phone} onChange={handleChange}
                                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gold"
                                            placeholder="Số điện thoại" />
                                    </div>
                                    <div className="flex flex-col gap-1 col-span-2">
                                        <label className="text-xs text-gray-400">Địa chỉ</label>
                                        <input name="address" value={form.address} onChange={handleChange}
                                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gold"
                                            placeholder="Địa chỉ" />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs text-gray-400">Ngày sinh</label>
                                        <input type="date" name="birthday" value={form.birthday} onChange={handleChange}
                                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gold" />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs text-gray-400">Giới tính</label>
                                        <select name="gender" value={form.gender} onChange={handleChange}
                                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gold">
                                            <option value="1">Nam</option>
                                            <option value="0">Nữ</option>
                                        </select>
                                    </div>
                                    <div className="flex flex-col gap-1 col-span-2">
                                        <label className="text-xs text-gray-400">Ảnh đại diện</label>
                                        <input type="file" name="image" accept="image/*" onChange={handleChange}
                                            className="text-sm text-gray-500" />
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-2">
                                    <button type="submit" disabled={loading}
                                        className="px-6 py-2 bg-gold text-white text-sm rounded-lg hover:opacity-90 disabled:opacity-60">
                                        {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                                    </button>
                                    <button type="button" onClick={() => { setEditing(false); setPreview(null); setError(''); }}
                                        className="px-6 py-2 border border-gray-200 text-sm rounded-lg hover:bg-gray-50">
                                        Hủy
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="border-t border-gray-100 pt-6 grid grid-cols-2 gap-4">
                                    <InfoRow label="Username" value={user.username} />
                                    <InfoRow label="Email" value={user.email} />
                                    <InfoRow label="Số điện thoại" value={user.phone || '—'} />
                                    <InfoRow label="Địa chỉ" value={user.address || '—'} />
                                    <InfoRow label="Ngày sinh" value={user.birthday || '—'} />
                                    <InfoRow label="Giới tính" value={user.gender === 1 ? 'Nam' : 'Nữ'} />
                                </div>

                                <button onClick={() => setEditing(true)}
                                    className="self-start px-6 py-2 bg-gold text-white text-sm rounded-lg hover:opacity-90">
                                    Chỉnh sửa thông tin
                                </button>
                            </>
                        )}
                    </div>
                )}

                {/* Đơn hàng đã đặt */}
                <div className="bg-white border border-gray-100 rounded-2xl p-8 mt-8">
                    <h2 className="text-xl font-bold text-dark mb-6">Đơn hàng đã đặt</h2>

                    {ordersLoading ? (
                        <p className="text-gray-400 text-sm">Đang tải đơn hàng...</p>
                    ) : orders.length === 0 ? (
                        <p className="text-gray-400 text-sm">Bạn chưa có đơn hàng nào.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-100 text-left text-gray-400">
                                        <th className="py-3 px-2 font-medium">Mã đơn</th>
                                        <th className="py-3 px-2 font-medium">Ngày đặt</th>
                                        <th className="py-3 px-2 font-medium">Tổng tiền</th>
                                        <th className="py-3 px-2 font-medium">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                                            <td className="py-3 px-2">
                                                <Link
                                                    href={`/profile/orders/${order.id}`}
                                                    className="text-gold font-medium hover:underline"
                                                >
                                                    #{order.id}
                                                </Link>
                                            </td>
                                            <td className="py-3 px-2 text-gray-500">
                                                {new Date(order.created_at).toLocaleDateString('vi-VN')}
                                            </td>
                                            <td className="py-3 px-2 font-medium text-dark">
                                                {Number(order.total).toLocaleString('vi-VN')} đ
                                            </td>
                                            <td className="py-3 px-2">
                                                <OrderStatusBadge status={order.status} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}

function InfoRow({ label, value }) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400">{label}</span>
            <span className="text-sm text-dark font-medium">{value}</span>
        </div>
    );
}