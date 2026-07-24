'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCart, removeFromCart, updateQuantity, clearCart } from '@/utils/cart';

export default function CartPage() {
    const router = useRouter();
    const [cart, setCart] = useState([]);
    const [checkingAuth, setCheckingAuth] = useState(true);

    useEffect(() => {
        try {
            const stored = localStorage.getItem('user') || sessionStorage.getItem('user');
            if (!stored || stored === 'undefined') {
                router.push('/login?redirect=/cart');
                return;
            }
        } catch (_) {
            router.push('/login?redirect=/cart');
            return;
        }
        setCheckingAuth(false);
    }, []);

    useEffect(() => {
        setCart(getCart());
        const handleUpdate = () => setCart(getCart());
        window.addEventListener('cartUpdated', handleUpdate);
        return () => window.removeEventListener('cartUpdated', handleUpdate);
    }, []);

    if (checkingAuth) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang kiểm tra...</p>
        </div>
    );

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cart.length === 0) return (
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
            <p className="text-4xl mb-4">🛒</p>
            <p className="text-muted text-sm mb-6">Giỏ hàng của bạn đang trống</p>
            <button onClick={() => router.push('/products')}
                className="bg-gold text-white px-6 py-2 rounded-lg text-sm hover:opacity-90">
                Tiếp tục mua sắm
            </button>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            <h1 className="text-2xl font-bold text-dark mb-8">Giỏ hàng</h1>

            <div className="bg-white rounded-xl border border-borderCustom overflow-hidden mb-6">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-borderCustom">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Sản phẩm</th>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Đơn giá</th>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Số lượng</th>
                            <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Thành tiền</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map(item => (
                            <tr key={item.id} className="border-b border-borderCustom hover:bg-gray-50">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        {item.image && (
                                            <img
                                                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${item.image}`}
                                                alt={item.product_name}
                                                className="w-12 h-12 object-cover rounded border border-gray-200"
                                            />
                                        )}
                                        <p className="font-medium text-dark">{item.product_name}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-dark">
                                    {Number(item.price).toLocaleString('vi-VN')}đ
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}
                                            className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center text-xs hover:bg-gray-100">
                                            −
                                        </button>
                                        <span className="w-8 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center text-xs hover:bg-gray-100">
                                            +
                                        </button>
                                    </div>
                                </td>
                                <td className="px-4 py-3 font-medium text-dark">
                                    {Number(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                </td>
                                <td className="px-4 py-3">
                                    <button onClick={() => removeFromCart(item.id)}
                                        className="text-red-400 hover:text-red-600 text-xs">
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-center">
                <button onClick={() => clearCart()}
                    className="text-sm text-muted hover:text-red-500">
                    Xóa tất cả
                </button>
                <div className="text-right">
                    <p className="text-muted text-sm mb-1">Tổng tiền:</p>
                    <p className="text-2xl font-bold text-gold">
                        {Number(total).toLocaleString('vi-VN')}đ
                    </p>
                    <button
                        onClick={() => router.push('/checkout')}
                        className="mt-4 bg-gold text-white px-8 py-3 rounded-lg text-sm hover:opacity-90">
                        Thanh toán
                    </button>
                </div>
            </div>
        </div>
    );
}