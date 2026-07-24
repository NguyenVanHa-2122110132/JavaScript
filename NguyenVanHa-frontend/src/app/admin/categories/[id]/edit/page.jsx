'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import categoryServices from '@/services/categoryServices';

export default function EditCategoryPage() {
    const { id } = useParams();
    const router = useRouter();

    const [form, setForm] = useState({
        category_name: '',
        slug: '',
        parent_id: 0,
        status: 1,
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const userData = localStorage.getItem('admin_user');
        const token = localStorage.getItem('admin_token');
        if (!userData || !token) { router.push('/admin/login'); return; }

        const fetchData = async () => {
            setLoading(true);
            try {
                const [category, allCategories] = await Promise.all([
                    categoryServices.getCategoryById(id),
                    categoryServices.getCategories(),
                ]);
                setForm({
                    category_name: category.category_name ?? '',
                    slug: category.slug ?? '',
                    parent_id: category.parent_id ?? 0,
                    status: category.status ?? 1,
                });
                setCategories(allCategories ?? []);
            } catch (err) {
                console.error('Lỗi load danh mục:', err);
                setError('Không tải được dữ liệu danh mục.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const validate = () => {
        const newErrors = {};
        if (!form.category_name.trim()) newErrors.category_name = 'Tên danh mục không được để trống.';
        if (!form.slug.trim()) newErrors.slug = 'Slug không được để trống.';
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === 'parent_id' || name === 'status' ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
        setErrors({});
        setSaving(true);
        setError('');
        try {
            await categoryServices.updateCategory(id, form);
            router.push('/admin/categories');
        } catch (err) {
            const errs = err?.response?.data?.errors;
            const msg = errs
                ? Object.values(errs).flat().join(', ')
                : err?.response?.data?.message || 'Cập nhật danh mục thất bại.';
            setError(msg);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <p className="text-gray-400 text-sm">Đang tải...</p>
        </div>
    );

    return (
        <div className="max-w-xl">
            <h1 className="text-2xl font-bold mb-6">Sửa danh mục</h1>

            {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Tên danh mục</label>
                    <input type="text" name="category_name" value={form.category_name}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.category_name ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                            }`} />
                    {errors.category_name && <p className="text-red-500 text-xs mt-1">{errors.category_name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Slug</label>
                    <input type="text" name="slug" value={form.slug}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.slug ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                            }`} />
                    {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Danh mục cha</label>
                    <select name="parent_id" value={form.parent_id} onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                        <option value={0}>Không có (danh mục gốc)</option>
                        {categories
                            .filter(c => String(c.id) !== String(id))
                            .map(c => (
                                <option key={c.id} value={c.id}>{c.category_name}</option>
                            ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Trạng thái</label>
                    <select name="status" value={form.status} onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                        <option value={1}>Hiển thị</option>
                        <option value={0}>Ẩn</option>
                    </select>
                </div>

                <div className="flex gap-3 pt-2">
                    <button type="submit" disabled={saving}
                        className="bg-gold text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 disabled:opacity-50">
                        {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </button>
                    <button type="button" onClick={() => router.push('/admin/categories')}
                        className="border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}