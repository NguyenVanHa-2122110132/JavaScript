'use client';
import { useState } from 'react';
import { addToCart } from '@/utils/cart';

export default function ProductDetail({ product }) {
    const imageUrl = `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.image}`;
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const displayPrice = product.is_on_sale && product.sale_price
        ? product.sale_price
        : product.price;

    return (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-cream rounded-xl h-80 flex items-center justify-center overflow-hidden">
                <img
                    src={imageUrl}
                    alt={product.product_name}
                    className="object-contain h-full w-full"
                />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-dark mb-4">{product.product_name}</h1>

                {/* Giá */}
                <div className="mb-6">
                    {product.is_on_sale && product.sale_price ? (
                        <div className="flex items-center gap-3">
                            <p className="text-2xl text-gold font-semibold">
                                {Number(product.sale_price).toLocaleString('vi-VN')}đ
                            </p>
                            <p className="text-sm text-muted line-through">
                                {Number(product.price).toLocaleString('vi-VN')}đ
                            </p>
                        </div>
                    ) : (
                        <p className="text-2xl text-gold font-semibold">
                            {Number(product.price).toLocaleString('vi-VN')}đ
                        </p>
                    )}
                </div>

                <p className="text-sm text-muted mb-6">{product.description}</p>

                {/* Số lượng */}
                <div className="flex items-center gap-3 mb-6">
                    <span className="text-sm text-dark">Số lượng:</span>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                            className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                            −
                        </button>
                        <span className="w-10 text-center font-medium">{quantity}</span>
                        <button
                            onClick={() => setQuantity(q => q + 1)}
                            className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                            +
                        </button>
                    </div>
                </div>

                <button
                    onClick={handleAddToCart}
                    className={`w-full py-3 rounded-lg text-sm font-medium transition-all ${added
                            ? 'bg-green-500 text-white'
                            : 'bg-gold text-white hover:opacity-90'
                        }`}>
                    {added ? '✓ Đã thêm vào giỏ hàng' : 'Thêm vào giỏ hàng'}
                </button>
            </div>
        </div>
    );
}