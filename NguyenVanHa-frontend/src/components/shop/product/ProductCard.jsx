import Card from '@/components/common/Card';
import Link from 'next/link';

export default function ProductCard({ product }) {
    const imageUrl = `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.image}`;
    const isSale = product.is_on_sale && product.sale_price;

    return (
        <Link href={`/products/${product.slug}`}>
            <Card>
                <div className="bg-cream rounded-lg h-48 flex items-center justify-center mb-3 overflow-hidden">
                    <img
                        src={imageUrl}
                        alt={product.product_name}
                        className="object-contain h-full w-full"
                    />
                </div>
                <p className="text-xs text-muted mb-1">
                    {product.category?.category_name ?? product.category?.name}
                </p>
                <h3 className="font-medium text-dark text-sm mb-2">{product.product_name}</h3>

                {isSale ? (
                    <div className="flex items-center gap-2">
                        <p className="text-red-500 font-semibold">
                            {Number(product.sale_price).toLocaleString('vi-VN')}đ
                        </p>
                        <p className="text-muted text-xs line-through">
                            {Number(product.price).toLocaleString('vi-VN')}đ
                        </p>
                    </div>
                ) : (
                    <p className="text-gold font-semibold">
                        {Number(product.price).toLocaleString('vi-VN')}đ
                    </p>
                )}
            </Card>
        </Link>
    );
}
