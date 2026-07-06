"use client";

import React, { useState, useEffect } from 'react';
import ProductList from '@/components/shop/product/ProductList';
import productServices from '@/services/productServices';

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [newProducts, setNewProducts] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [hotProducts, setHotProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const filterTabs = ['Tất cả', 'Thời trang', 'Nước hoa', 'Mỹ phẩm', 'Phụ kiện'];
  const categoryIcons = [
    { icon: '👔', label: 'Nam' },
    { icon: '👗', label: 'Nữ' },
    { icon: '🧒', label: 'Trẻ Em' },
    { icon: '🌸', label: 'Nước Hoa' },
    { icon: '💄', label: 'Mỹ Phẩm' },
    { icon: '👜', label: 'Phụ Kiện' },
  ];

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [newData, saleData, hotData] = await Promise.all([
          productServices.getNewProducts(8),
          productServices.getSaleProducts(8),
          productServices.getHotProducts(8),
        ]);
        setNewProducts(newData);
        setSaleProducts(saleData);
        setHotProducts(hotData);
      } catch (error) {
        console.error('Lỗi load sản phẩm:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <div className="bg-cream min-h-screen">

      {/* ══ HERO BANNER ══ */}
      <section className="bg-cream grid grid-cols-[1fr_340px] w-full min-h-[320px]">
        <div className="p-14 px-16 flex flex-col justify-center">
          <span className="text-[0.72rem] tracking-[3px] text-gold uppercase mb-4 font-medium">BỘ SƯU TẬP 2026</span>
          <h1 className="text-[3rem] font-light leading-[1.2] text-dark m-0 mb-2">Phong cách</h1>
          <h1 className="text-[3rem] font-normal italic leading-[1.2] text-gold m-0 mb-5">không giới hạn tuổi tác</h1>
        </div>
      </section>

      {/* ══ CATEGORY ICON TABS ══ */}
      <section className="bg-white border-t border-b border-borderCustom">
        <div className="max-w-[1200px] mx-auto flex justify-center">
          {categoryIcons.map((cat, i) => (
            <div key={i} className="flex-1 py-5 px-4 flex flex-col items-center gap-[7px]">
              <span className="text-[1.3rem]">{cat.icon}</span>
              <span className="text-[0.7rem] tracking-[1.5px] text-dark uppercase font-semibold">{cat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <p className="text-muted text-sm">Đang tải...</p>
        </div>
      ) : (
        <>
          {/* ══ SẢN PHẨM MỚI ══ */}
          <section className="max-w-[1200px] mx-auto py-10 px-6">
            <h2 className="text-[1.5rem] font-normal text-dark mb-6">🆕 Sản Phẩm Mới</h2>
            {newProducts.length > 0 ? (
              <ProductList products={newProducts} />
            ) : (
              <p className="text-muted text-sm">Chưa có sản phẩm mới.</p>
            )}
          </section>

          {/* ══ SẢN PHẨM SALE ══ */}
          <section className="bg-white py-10">
            <div className="max-w-[1200px] mx-auto px-6">
              <h2 className="text-[1.5rem] font-normal text-dark mb-6">🔥 Sản Phẩm Sale</h2>
              {saleProducts.length > 0 ? (
                <ProductList products={saleProducts} />
              ) : (
                <p className="text-muted text-sm">Chưa có sản phẩm sale.</p>
              )}
            </div>
          </section>

          {/* ══ SẢN PHẨM HOT ══ */}
          <section className="max-w-[1200px] mx-auto py-10 px-6">
            <h2 className="text-[1.5rem] font-normal text-dark mb-6">⭐ Sản Phẩm Hot</h2>
            {hotProducts.length > 0 ? (
              <ProductList products={hotProducts} />
            ) : (
              <p className="text-muted text-sm">Chưa có sản phẩm hot.</p>
            )}
          </section>
        </>
      )}

    </div>
  );
}