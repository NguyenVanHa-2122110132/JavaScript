'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCart, clearCart } from '@/utils/cart';
import axiosClient from '@/lib/axiosClient';

export default function CheckoutPage() {
    const router = useRouter();
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [errors, setErrors] = useState({});
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
    });

    useEffect(() => {
        // Kiểm tra đăng nhập
        const stored = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (!stored) {
            router.push('/login');
            return;
        }

        // Kiểm tra giỏ hàng
        const cartData = getCart();
        if (cartData.length === 0) {
            router.push('/cart');
            return;
        }
        setCart(cartData);

        // Tự điền thông tin
        try {
            const user = JSON.parse(stored);
            setForm(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || '',
            }));
        } catch (_) { }
    }, []);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Họ tên không được để trống.';
        if (!form.email.trim()) newErrors.email = 'Email không được để trống.';
        else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email không đúng định dạng.';
        if (!form.phone.trim()) newErrors.phone = 'Số điện thoại không được để trống.';
        if (!form.address.trim()) newErrors.address = 'Địa chỉ không được để trống.';
        return newErrors;
    };

    const handleSubmit = async () => {
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setErrors({});
        setLoading(true);
        setError('');
        try {
            const stored = localStorage.getItem('user') || sessionStorage.getItem('user');
            const user = stored ? JSON.parse(stored) : null;
            if (!user) { router.push('/login'); return; }

            const token = localStorage.getItem('token') || sessionStorage.getItem('token');
            await axiosClient.post('/saveOrder', {
                user_id: user.id,
                items: cart.map(item => ({
                    product_id: item.id,
                    qty: item.quantity,
                    price: item.price,
                    discount: 0,
                })),
            }, {
                headers: { Authorization: `Bearer ${token}` },
            });

            clearCart();
            router.push('/checkout/success');
        } catch (err) {
            setError(err?.response?.data?.message || 'Đặt hàng thất bại, vui lòng thử lại!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            <h1 className="text-2xl font-bold text-dark mb-8">Thanh toán</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Thông tin giao hàng */}
                <div className="bg-white rounded-xl border border-borderCustom p-6">
                    <h2 className="text-sm font-semibold text-dark mb-4">Thông tin giao hàng</h2>
                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="text-xs text-muted mb-1 block">Họ tên</label>
                            <input value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.name ? 'border-red-400' : 'border-borderCustom focus:border-gold'
                                    }`} />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-muted mb-1 block">Email</label>
                            <input type="email" value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.email ? 'border-red-400' : 'border-borderCustom focus:border-gold'
                                    }`} />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-muted mb-1 block">Số điện thoại</label>
                            <input value={form.phone}
                                onChange={e => setForm({ ...form, phone: e.target.value })}
                                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.phone ? 'border-red-400' : 'border-borderCustom focus:border-gold'
                                    }`} />
                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                        </div>
                        <div>
                            <label className="text-xs text-muted mb-1 block">Địa chỉ</label>
                            <textarea value={form.address}
                                onChange={e => setForm({ ...form, address: e.target.value })}
                                rows={3}
                                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.address ? 'border-red-400' : 'border-borderCustom focus:border-gold'
                                    }`} />
                            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                        </div>
                    </div>
                </div>

                {/* Tóm tắt đơn hàng */}
                <div>
                    <div className="bg-white rounded-xl border border-borderCustom p-6 mb-4">
                        <h2 className="text-sm font-semibold text-dark mb-4">Đơn hàng</h2>
                        <div className="flex flex-col gap-3">
                            {cart.map(item => (
                                <div key={item.id} className="flex items-center gap-3">
                                    {item.image && (
                                        <img
                                            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${item.image}`}
                                            alt={item.product_name}
                                            className="w-10 h-10 object-cover rounded border border-gray-200"
                                        />
                                    )}
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-dark">{item.product_name}</p>
                                        <p className="text-xs text-muted">x{item.quantity}</p>
                                    </div>
                                    <p className="text-sm font-medium text-dark">
                                        {Number(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-borderCustom mt-4 pt-4 flex justify-between">
                            <span className="text-sm text-muted">Tổng tiền</span>
                            <span className="text-lg font-bold text-gold">
                                {Number(total).toLocaleString('vi-VN')}đ
                            </span>
                        </div>
                    </div>

                    <button onClick={handleSubmit} disabled={loading}
                        className="w-full bg-gold text-white py-3 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50">
                        {loading ? 'Đang đặt hàng...' : 'Xác nhận đặt hàng'}
                    </button>

                    <button onClick={() => router.push('/cart')}
                        className="w-full mt-3 border border-borderCustom py-3 rounded-lg text-sm hover:bg-gray-50">
                        ← Quay lại giỏ hàng
                    </button>
                </div>
            </div>
        </div>
    );
}