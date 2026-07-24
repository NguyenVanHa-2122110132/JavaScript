'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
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

export default function EditBrandPage() {
    const { id } = useParams();
    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        slug: '',
        description: '',
        status: 1,
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const userData = localStorage.getItem('admin_user');
        const token = localStorage.getItem('admin_token');
        if (!userData || !token) { router.push('/admin/login'); return; }

        const fetchBrand = async () => {
            try {
                const data = await brandServices.getBrandById(id);
                setForm({
                    name: data.name ?? '',
                    slug: data.slug ?? '',
                    description: data.description ?? '',
                    status: data.status ?? 1,
                });
            } catch (err) {
                console.error('Lỗi load thương hiệu:', err);
                setError('Không tải được dữ liệu thương hiệu.');
            } finally {
                setLoading(false);
            }
        };
        fetchBrand();
    }, [id]);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Tên thương hiệu không được để trống.';
        if (!form.slug.trim()) newErrors.slug = 'Slug không được để trống.';
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => {
            const updated = { ...prev, [name]: value };
            if (name === 'name') updated.slug = slugify(value);
            return updated;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
        setErrors({});
        setSaving(true);
        setError('');
        try {
            await brandServices.updateBrand(id, {
                ...form,
                status: Number(form.status),
            });
            router.push('/admin/brands');
        } catch (err) {
            const errs = err?.response?.data?.errors;
            const msg = errs
                ? Object.values(errs).flat().join(', ')
                : err?.response?.data?.message || 'Cập nhật thương hiệu thất bại.';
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
            <h1 className="text-2xl font-bold mb-6">Sửa thương hiệu</h1>
            {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Tên thương hiệu</label>
                    <input type="text" name="name" value={form.name}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.name ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                            }`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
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
                    <label className="block text-sm font-medium text-dark mb-1">Mô tả</label>
                    <textarea name="description" value={form.description}
                        onChange={handleChange} rows={3}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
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
                    <button type="button" onClick={() => router.push('/admin/brands')}
                        className="border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}