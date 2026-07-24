'use client';
import { useRouter } from 'next/navigation';

export default function CheckoutSuccessPage() {
    const router = useRouter();

    return (
        <div className="max-w-md mx-auto px-6 py-20 text-center">
            <p className="text-5xl mb-6">🎉</p>
            <h1 className="text-2xl font-bold text-dark mb-3">Đặt hàng thành công!</h1>
            <p className="text-muted text-sm mb-8">
                Cảm ơn bạn đã mua hàng. Chúng tôi sẽ liên hệ xác nhận đơn hàng sớm nhất!
            </p>
            <div className="flex gap-3 justify-center">
                <button onClick={() => router.push('/')}
                    className="bg-gold text-white px-6 py-2 rounded-lg text-sm hover:opacity-90">
                    Về trang chủ
                </button>
                <button onClick={() => router.push('/products')}
                    className="border border-borderCustom px-6 py-2 rounded-lg text-sm hover:bg-gray-50">
                    Tiếp tục mua sắm
                </button>
            </div>
        </div>
    );
}