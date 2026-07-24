'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import menuServices from '@/services/menuServices';

export default function EditMenuPage() {
    const { id } = useParams();
    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        link: '',
        position: 'mainmenu',
        sort_order: 0,
        parent_id: 0,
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

        const fetchMenu = async () => {
            try {
                const data = await menuServices.getMenuById(id);
                const menu = data?.data ?? data;
                setForm({
                    name: menu.name ?? '',
                    link: menu.link ?? '',
                    position: menu.position ?? 'mainmenu',
                    sort_order: menu.sort_order ?? 0,
                    parent_id: menu.parent_id ?? 0,
                    status: menu.status ?? 1,
                });
            } catch (err) {
                console.error('Lỗi load menu:', err);
                setError('Không tải được dữ liệu menu.');
            } finally {
                setLoading(false);
            }
        };
        fetchMenu();
    }, [id]);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Tên menu không được để trống.';
        if (!form.link.trim()) newErrors.link = 'Đường dẫn không được để trống.';
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
        setErrors({});
        setSaving(true);
        setError('');
        try {
            await menuServices.updateMenu(id, {
                ...form,
                sort_order: Number(form.sort_order) || 0,
                parent_id: Number(form.parent_id) || 0,
                status: Number(form.status),
            });
            router.push('/admin/menu');
        } catch (err) {
            const errs = err?.response?.data?.errors;
            const msg = errs
                ? Object.values(errs).flat().join(', ')
                : err?.response?.data?.message || 'Cập nhật menu thất bại.';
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
            <h1 className="text-2xl font-bold mb-6">Sửa menu</h1>
            {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Tên menu</label>
                    <input type="text" name="name" value={form.name}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.name ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                            }`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Đường dẫn (link)</label>
                    <input type="text" name="link" value={form.link}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${errors.link ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                            }`} />
                    {errors.link && <p className="text-red-500 text-xs mt-1">{errors.link}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-dark mb-1">Vị trí</label>
                    <select name="position" value={form.position} onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                        <option value="mainmenu">Menu chính</option>
                        <option value="footermenu">Menu chân trang</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Thứ tự sắp xếp</label>
                        <input type="number" name="sort_order" value={form.sort_order}
                            onChange={handleChange} min={0}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Menu cha (parent_id)</label>
                        <input type="number" name="parent_id" value={form.parent_id}
                            onChange={handleChange} min={0}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                    </div>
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
                    <button type="button" onClick={() => router.push('/admin/menu')}
                        className="border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}
