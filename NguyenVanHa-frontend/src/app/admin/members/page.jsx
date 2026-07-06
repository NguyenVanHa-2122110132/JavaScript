'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axiosClient from '@/lib/axiosClient';

const ROLES = ['Admin', 'Sales', 'Cashier', 'Editor'];

const emptyForm = { name: '', username: '', email: '', phone: '', password: '', role: 'Admin' };

export default function MembersPage() {
    const router = useRouter(); // ✅ phải nằm trong component
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [total, setTotal] = useState(0);
    const pageSize = 10;

    const [showModal, setShowModal] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    // Kiểm tra quyền truy cập
    useEffect(() => {
        const userData = localStorage.getItem('admin_user');
        const user = userData ? JSON.parse(userData) : null;
        if (!user || !['admin', 'Admin'].includes(user.role)) {
            router.push('/admin');
        }
    }, []);

    useEffect(() => { fetchMembers(page); }, [page]);

    const fetchMembers = async (p) => {
        setLoading(true);
        try {
            const token = localStorage.getItem('admin_token');
            const res = await axiosClient.get('/adminsByPageSize', {
                params: { 'pagination[page]': p, 'pagination[pageSize]': pageSize },
                headers: { Authorization: `Bearer ${token}` },
            });
            setMembers(res.data ?? []);
            setTotal(res.pagination?.total ?? 0);
            setTotalPage(res.pagination?.pageCount ?? 1);
        } catch (err) {
            console.error('Lỗi lấy danh sách thành viên:', err);
        } finally {
            setLoading(false);
        }
    };

    const openAdd = () => {
        setEditTarget(null);
        setForm(emptyForm);
        setImageFile(null);
        setImagePreview(null);
        setShowModal(true);
    };

    const openEdit = (m) => {
        setEditTarget(m);
        setForm({ name: m.name || '', username: m.username || '', email: m.email || '', phone: m.phone || '', password: '', role: m.role || 'Admin' });
        setImageFile(null);
        setImagePreview(m.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${m.image}` : null);
        setShowModal(true);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const token = localStorage.getItem('admin_token');
            const headers = {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            };
            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('username', form.username);
            formData.append('email', form.email);
            formData.append('phone', form.phone);
            formData.append('role', form.role);
            if (form.password) formData.append('password', form.password);
            if (imageFile) formData.append('image', imageFile);

            if (editTarget) {
                formData.append('_method', 'PUT');
                await axiosClient.post(`/users/${editTarget.id}`, formData, { headers });
            } else {
                await axiosClient.post('/users', formData, { headers });
            }
            setShowModal(false);
            fetchMembers(page);
        } catch (err) {
            const errors = err?.response?.data?.errors;
            if (errors) {
                alert(Object.values(errors).flat().join('\n'));
            } else {
                alert(err?.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại!');
            }
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        try {
            const token = localStorage.getItem('admin_token');
            await axiosClient.delete(`/users/${deleteId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDeleteId(null);
            fetchMembers(page);
        } catch (err) {
            console.error('Lỗi xóa thành viên:', err);
            alert('Có lỗi xảy ra khi xóa!');
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-dark">Quản lý thành viên</h1>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-muted">Tổng: {total} thành viên</span>
                    <button onClick={openAdd}
                        className="bg-gold text-white text-sm px-4 py-2 rounded-lg hover:opacity-90">
                        + Thêm thành viên
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <p className="text-muted text-sm">Đang tải...</p>
                </div>
            ) : (
                <>
                    <div className="bg-white rounded-xl border border-borderCustom overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b border-borderCustom">
                                <tr>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">ID</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Thành viên</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Email</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Số điện thoại</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Vai trò</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Ngày tạo</th>
                                    <th className="text-left px-4 py-3 text-xs text-muted font-semibold">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {members.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-10 text-muted text-sm">
                                            Không có thành viên nào
                                        </td>
                                    </tr>
                                ) : (
                                    members.map((m) => (
                                        <tr key={m.id} className="border-b border-borderCustom hover:bg-gray-50">
                                            <td className="px-4 py-3 text-muted">{m.id}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    {m.image ? (
                                                        <img src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${m.image}`}
                                                            alt={m.name}
                                                            className="w-8 h-8 rounded-full object-cover border border-gray-200" />
                                                    ) : (
                                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">👤</div>
                                                    )}
                                                    <div>
                                                        <p className="font-medium text-dark">{m.name}</p>
                                                        <p className="text-xs text-muted">{m.username}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-dark">{m.email}</td>
                                            <td className="px-4 py-3 text-dark">{m.phone || '—'}</td>
                                            <td className="px-4 py-3">
                                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-50 text-red-500">
                                                    {m.role || 'Admin'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-muted">
                                                {m.created_at ? new Date(m.created_at).toLocaleDateString('vi-VN') : '—'}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-2">
                                                    <button onClick={() => openEdit(m)}
                                                        className="px-3 py-1 text-xs rounded border border-blue-300 text-blue-600 hover:bg-blue-50">
                                                        Sửa
                                                    </button>
                                                    <button onClick={() => setDeleteId(m.id)}
                                                        className="px-3 py-1 text-xs rounded border border-red-300 text-red-500 hover:bg-red-50">
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {totalPage > 1 && (
                        <div className="flex justify-center gap-2 mt-6">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="px-3 py-1 border border-borderCustom rounded text-sm disabled:opacity-40 hover:bg-gray-50">
                                ← Trước
                            </button>
                            {Array.from({ length: totalPage }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={`px-3 py-1 rounded text-sm border ${page === p ? 'bg-dark text-white border-dark' : 'border-borderCustom hover:bg-gray-50'}`}>
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(totalPage, p + 1))} disabled={page === totalPage}
                                className="px-3 py-1 border border-borderCustom rounded text-sm disabled:opacity-40 hover:bg-gray-50">
                                Sau →
                            </button>
                        </div>
                    )}
                </>
            )}

            {/* Modal Thêm/Sửa */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-lg font-bold text-dark mb-5">
                            {editTarget ? 'Sửa thành viên' : 'Thêm thành viên'}
                        </h2>
                        <div className="flex flex-col gap-4">
                            <div>
                                <label className="text-xs text-muted mb-1 block">Họ tên</label>
                                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                            </div>
                            <div>
                                <label className="text-xs text-muted mb-1 block">Username</label>
                                <input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })}
                                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                            </div>
                            <div>
                                <label className="text-xs text-muted mb-1 block">Email</label>
                                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                            </div>
                            <div>
                                <label className="text-xs text-muted mb-1 block">Số điện thoại</label>
                                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                            </div>
                            <div>
                                <label className="text-xs text-muted mb-1 block">
                                    Mật khẩu {editTarget && <span className="text-gray-400">(để trống nếu không đổi)</span>}
                                </label>
                                <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold" />
                            </div>
                            <div>
                                <label className="text-xs text-muted mb-1 block">Ảnh đại diện</label>
                                <div className="flex items-center gap-4">
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="preview"
                                            className="w-16 h-16 rounded-full object-cover border border-gray-200" />
                                    ) : (
                                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl">👤</div>
                                    )}
                                    <label className="cursor-pointer px-3 py-2 text-xs border border-borderCustom rounded-lg hover:bg-gray-50">
                                        Chọn ảnh
                                        <input type="file" accept="image/*" className="hidden"
                                            onChange={e => {
                                                const file = e.target.files[0];
                                                if (file) {
                                                    setImageFile(file);
                                                    setImagePreview(URL.createObjectURL(file));
                                                }
                                            }} />
                                    </label>
                                    {imagePreview && (
                                        <button onClick={() => { setImageFile(null); setImagePreview(null); }}
                                            className="text-xs text-red-400 hover:text-red-600">
                                            Xóa ảnh
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-muted mb-1 block">Vai trò</label>
                                <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold">
                                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-6">
                            <button onClick={() => setShowModal(false)}
                                className="px-4 py-2 text-sm border border-borderCustom rounded-lg hover:bg-gray-50">
                                Hủy
                            </button>
                            <button onClick={handleSave} disabled={saving}
                                className="px-4 py-2 text-sm bg-gold text-white rounded-lg hover:opacity-90 disabled:opacity-50">
                                {saving ? 'Đang lưu...' : 'Lưu'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Xác nhận Xóa */}
            {deleteId && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 text-center">
                        <p className="text-2xl mb-3">🗑️</p>
                        <h2 className="text-lg font-bold text-dark mb-2">Xác nhận xóa</h2>
                        <p className="text-sm text-muted mb-6">Bạn có chắc muốn xóa thành viên này không?</p>
                        <div className="flex justify-center gap-3">
                            <button onClick={() => setDeleteId(null)}
                                className="px-4 py-2 text-sm border border-borderCustom rounded-lg hover:bg-gray-50">
                                Hủy
                            </button>
                            <button onClick={handleDelete}
                                className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600">
                                Xóa
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}