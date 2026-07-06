import Image from 'next/image';

export default function ProductDetail({ product }) {
    const imageUrl = `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.image}`;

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
                <p className="text-2xl text-gold font-semibold mb-6">
                    {product.price?.toLocaleString('vi-VN')}đ
                </p>
                <p className="text-sm text-muted mb-6">{product.description}</p>
                <button className="bg-gold text-white px-6 py-3 rounded-lg hover:opacity-90 w-full">
                    Thêm vào giỏ hàng
                </button>
            </div>
        </div>
    );
}