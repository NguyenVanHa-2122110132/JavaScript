'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import ProductDetail from '@/components/shop/product/ProductDetail';
import productServices from '@/services/productServices';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productServices.getProductBySlug(slug);
        setProduct(data);
      } catch (error) {
        console.error('Lỗi load chi tiết sản phẩm:', error);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchProduct();
  }, [slug]);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-400 text-sm">Đang tải...</p>
    </div>
  );

  if (!product) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-400 text-sm">Không tìm thấy sản phẩm</p>
    </div>
  );

  // ✅ Truyền props product xuống ProductDetail
  return <ProductDetail product={product} />;
}