'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import productServices from '@/services/productServices';
import categoryServices from '@/services/categoryServices';
import brandServices from '@/services/brandServices';

function slugify(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

export default function NewProductPage() {
    const router = useRouter();
    // Kiểm tra đăng nhập và quyền admin
    useEffect(() => {
        const userData = localStorage.getItem('admin_user');
        const token = localStorage.getItem('admin_token');
        if (!userData || !token) {
            router.push('/admin/login');
            return;
        }
        const user = JSON.parse(userData);
        if (!['admin', 'Admin', 'Editor'].includes(user.role)) {
            router.push('/admin');
        }
    }, []);
    const fileInputRef = useRef(null);

    const [form, setForm] = useState({
        product_name: '',
        slug: '',
        cat_id: '',
        brand_id: '',
        price: '',
        sale_price: 0,
        qty: '',
        description: '',
        is_on_sale: 0,
        status: '1',
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');

    useEffect(() => {
        categoryServices.getCategories().then(data => setCategories(data ?? []));
        brandServices.getBrands().then(data => setBrands(data ?? []));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => {
            const updated = { ...prev, [name]: value };
            if (name === 'product_name') updated.slug = slugify(value);
            return updated;
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };
    const validate = () => {
        const newErrors = {};
        if (!form.product_name.trim()) newErrors.product_name = 'Tên sản phẩm không được để trống.';
        if (!form.price || Number(form.price) <= 0) newErrors.price = 'Giá phải là số lớn hơn 0.';
        if (!form.cat_id) newErrors.cat_id = 'Vui lòng chọn danh mục.';
        return newErrors;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setSaving(true);
        setErrors({})
        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, val]) => {
                if (key === 'brand_id' && val === '') return;
                formData.append(key, val);
            });
            if (imageFile) formData.append('image', imageFile);
            await productServices.createProduct(formData);
            router.push('/admin/products');
        } catch (err) {
            const errs = err?.response?.data?.errors;
            const msg = errs
                ? Object.values(errs).flat().join(', ')
                : err?.response?.data?.message || 'Tạo sản phẩm thất bại.';
            setError(msg);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-2xl">
            <h1 className="text-2xl font-bold mb-6">Thêm sản phẩm mới</h1>
            {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Tên sản phẩm</label>
                    <input type="text" name="product_name" value={form.product_name}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.product_name ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                            }`} />
                    {errors.product_name && <p className="text-red-500 text-xs mt-1">{errors.product_name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Slug</label>
                    <input type="text" name="slug" value={form.slug}
                        onChange={handleChange} required
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                </div>

                {/* Ảnh */}
                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Ảnh sản phẩm</label>
                    {imagePreview ? (
                        <div className="relative w-32 h-32">
                            <img src={imagePreview} alt="Preview"
                                className="w-32 h-32 object-cover rounded-lg border border-gray-200" />
                            <button type="button"
                                onClick={() => { setImageFile(null); setImagePreview(null); fileInputRef.current.value = ''; }}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                                ✕
                            </button>
                        </div>
                    ) : (
                        <div onClick={() => fileInputRef.current?.click()}
                            className="w-32 h-32 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gold transition-colors">
                            <span className="text-2xl text-gray-300">+</span>
                            <span className="text-xs text-gray-400 mt-1">Chọn ảnh</span>
                        </div>
                    )}
                    <input ref={fileInputRef} type="file" accept="image/*"
                        onChange={handleImageChange} className="hidden" />
                </div>

                {/* Danh mục & Thương hiệu */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Danh mục</label>
                        <select name="cat_id" value={form.cat_id} onChange={handleChange}
                            className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.cat_id ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                                }`}>
                            <option value="">-- Chọn danh mục --</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.category_name}</option>)}
                        </select>
                        {errors.cat_id && <p className="text-red-500 text-xs mt-1">{errors.cat_id}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Thương hiệu</label>
                        <select name="brand_id" value={form.brand_id} onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                            <option value="">-- Không có --</option>
                            {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)} {/* ✅ sửa b.brand_name → b.name */}
                        </select>
                    </div>
                </div>

                {/* Giá & Giá sale */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Giá</label>
                        <input type="number" name="price" value={form.price}
                            onChange={handleChange} min={0}
                            className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.price ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                                }`} />
                        {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Giá sale</label>
                        <input type="number" name="sale_price" value={form.sale_price}
                            onChange={handleChange} min={0}
                            disabled={String(form.is_on_sale) === '0'}
                            className={`w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold ${String(form.is_on_sale) === '0' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''
                                }`} />
                        {String(form.is_on_sale) === '0' && (
                            <p className="text-xs text-gray-400 mt-1">Bật "Đang sale" để nhập giá sale</p>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Số lượng</label>
                    <input type="number" name="qty" value={form.qty}
                        onChange={handleChange} min={0}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Mô tả</label>
                    <textarea name="description" value={form.description}
                        onChange={handleChange} rows={4}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                </div>

                {/* Đang sale & Trạng thái */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Đang sale?</label>
                        <select name="is_on_sale" value={form.is_on_sale} onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                            <option value={0}>Không</option>
                            <option value={1}>Có</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Trạng thái</label>
                        <select name="status" value={form.status} onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                            <option value="1">Hiển thị</option>
                            <option value="0">Ẩn</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-3 pt-2">
                    <button type="submit" disabled={saving}
                        className="bg-gold text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 disabled:opacity-50">
                        {saving ? 'Đang lưu...' : 'Tạo sản phẩm'}
                    </button>
                    <button type="button" onClick={() => router.push('/admin/products')}
                        className="border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}