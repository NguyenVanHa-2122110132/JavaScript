import ProductCard from './ProductCard';
import Empty from '@/components/common/Empty';

export default function ProductList({ products }) {
    if (!products?.length) return <Empty message="Không có sản phẩm nào" />;
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
    );
}