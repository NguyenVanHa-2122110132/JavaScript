'use client';
import { useState, useEffect } from 'react';
import ProductList from '@/components/shop/product/ProductList';
import CategoryFilter from '@/components/shop/product/CategoryFilter';
import BrandFilter from '@/components/shop/product/BrandFilter';
import PriceFilter from '@/components/shop/product/PriceFilter';
import SortFilter from '@/components/shop/product/SortFilter';
import SearchBar from '@/components/shop/product/SearchBar';
import productServices from '@/services/productServices';
import categoryServices from '@/services/categoryServices';
import brandServices from '@/services/brandServices';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [currentCategory, setCurrentCategory] = useState('');
  const [currentBrand, setCurrentBrand] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [keyword, setKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const pageSize = 12;


  useEffect(() => {
    categoryServices.getActiveCategories()
      .then(setCategories)
      .catch(console.error);

    brandServices.getBrands()
      .then((data) => setBrands(data.data ?? data))
      .catch(console.error);
  }, []);


  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await productServices.getActiveProductsByPageSize(
          currentPage,
          pageSize,
          currentCategory,
          currentBrand,
          minPrice,
          maxPrice,
          sortBy,
          keyword
        );
        console.log('API response:', data);
        setProducts(data.data);
        setTotalPage(data.pagination.pageCount);
      } catch (error) {
        console.error('Lỗi load sản phẩm:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, currentCategory, currentBrand, minPrice, maxPrice, sortBy, keyword]);


  const handleFilterChange = (setter) => (value) => {
    setCurrentPage(1);
    setter(value);
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-400 text-sm">Đang tải...</p>
    </div>
  );

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-dark mb-6">Sản phẩm</h1>

      <div className="flex flex-wrap items-center gap-3 mb-3">
        <CategoryFilter
          categories={categories}
          value={currentCategory}
          onChange={handleFilterChange(setCurrentCategory)}
        />
        <BrandFilter
          brands={brands}
          value={currentBrand}
          onChange={handleFilterChange(setCurrentBrand)}
        />
        <SortFilter
          value={sortBy}
          onChange={handleFilterChange(setSortBy)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <PriceFilter
          onApply={(min, max) => {
            setCurrentPage(1);
            setMinPrice(min);
            setMaxPrice(max);
          }}
        />
        <SearchBar
          onSearch={handleFilterChange(setKeyword)}
        />
      </div>

      <ProductList products={products} />


      <div className="flex justify-center items-center gap-2 mt-10">
        <button
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded border text-sm disabled:opacity-40 hover:bg-gray-100"
        >
          ← Trước
        </button>

        {Array.from({ length: totalPage }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 rounded border text-sm ${currentPage === page ? 'bg-gold text-white border-gold' : 'hover:bg-gray-100'
              }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPage))}
          disabled={currentPage === totalPage}
          className="px-4 py-2 rounded border text-sm disabled:opacity-40 hover:bg-gray-100"
        >
          Sau →
        </button>
      </div>
    </div>
  );
}