'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPostCreatePage() {
    const router = useRouter();
    const [form, setForm] = useState({ title: '', content: '', category: '' });

    const handleSave = () => {
        if (!form.title) return alert('Vui lòng nhập tiêu đề!');
        alert('Lưu thành công! (Chưa có backend)');
        router.push('/admin/posts');
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-blue-600">THÊM BÀI VIẾT MỚI</h1>
                <button onClick={() => router.push('/admin/posts')}
                    className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:opacity-90">
                    ← Quay lại
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col gap-5">
                {/* Tiêu đề */}
                <div>
                    <label className="font-medium text-sm mb-2 block">Tiêu đề:</label>
                    <input
                        value={form.title}
                        onChange={e => setForm({ ...form, title: e.target.value })}
                        placeholder="Nhập tiêu đề bài viết..."
                        className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
                    />
                </div>

                {/* Nội dung */}
                <div>
                    <label className="font-medium text-sm mb-2 block">Nội dung chi tiết:</label>
                    <textarea
                        value={form.content}
                        onChange={e => setForm({ ...form, content: e.target.value })}
                        rows={8}
                        className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400 resize-none"
                    />
                </div>

                {/* Ảnh */}
                <div>
                    <label className="font-medium text-sm mb-2 block">Ảnh bài viết:</label>
                    <input type="file" accept="image/*"
                        className="text-sm text-gray-500 file:mr-3 file:py-1 file:px-3 file:border file:rounded file:text-sm file:bg-white file:text-gray-600 hover:file:bg-gray-50" />
                </div>

                {/* Danh mục */}
                <div>
                    <label className="font-medium text-sm mb-2 block">Danh mục:</label>
                    <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                        className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                        <option value="">-- Chọn danh mục --</option>
                        <option value="thoitrang">Thời trang</option>
                        <option value="nuochoa">Nước hoa</option>
                        <option value="mypham">Mỹ phẩm</option>
                        <option value="phukien">Phụ kiện</option>
                    </select>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                    <button onClick={handleSave}
                        className="bg-green-600 text-white px-5 py-2 rounded text-sm hover:opacity-90">
                        💾 Lưu vào hệ thống
                    </button>
                    <button onClick={() => router.push('/admin/posts')}
                        className="bg-gray-400 text-white px-5 py-2 rounded text-sm hover:opacity-90">
                        Hủy bỏ
                    </button>
                </div>
            </div>
        </div>
    );
}