'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useContext, useEffect, useState } from 'react';
import { AdminAuthContext } from '@/app/admin/layout';

const adminMenu = [
    { label: "🏠 Bảng điều khiển", href: "/admin", roles: [] },
    { label: "⊞ Quản lý Thương Hiệu", href: "/admin/brands", roles: [] },
    { label: "⊞ Quản lý Danh mục", href: "/admin/categories", roles: [] },
    { label: "📄 Quản lý Bài viết", href: "/admin/posts", roles: [] },
    { label: "👤 Quản lý Thành viên", href: "/admin/members", roles: ['admin', 'Admin'] },
    { label: "👥 Quản lý Khách hàng", href: "/admin/customers", roles: [] },
    { label: "🛍️ Sản phẩm", href: "/admin/products", roles: [] },
    { label: "🛒 Đơn hàng", href: "/admin/orders", roles: [] },
    { label: "🧭 Quản lý Menu", href: "/admin/menu", roles: [] },
];

const getRoleLabel = (role) => {
    const labels = {
        'admin': 'Quản trị viên',
        'Admin': 'Quản trị viên',
        'Editor': 'Biên tập viên',
        'Sales': 'Nhân viên Sales',
        'Cashier': 'Thu ngân',
    };
    return labels[role] || role;
};

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState(null);
    const { isAuthenticated } = useContext(AdminAuthContext);

    useEffect(() => {
        const userData = localStorage.getItem('admin_user');
        if (userData) setUser(JSON.parse(userData));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        router.push('/admin/login');
    };

    const filteredMenu = adminMenu.filter(item => {
        if (item.roles.length === 0) return true;
        return item.roles.includes(user?.role);
    });

    return (
        <aside className="bg-gray-800 text-white min-h-screen w-64 flex flex-col">
            {/* Header */}
            <div className="p-4 text-center border-b border-gray-700">
                <h2 className="font-bold text-lg">Ha Admin</h2>

                {isAuthenticated ? (
                    <>
                        <p className="text-yellow-400 text-sm">
                            Chào, {user?.name || 'Người dùng'}
                        </p>
                        <p className="text-gray-400 text-xs">
                            ({getRoleLabel(user?.role)})
                        </p>
                        <button onClick={handleLogout}
                            className="mt-3 w-full border border-red-500 text-red-400 py-2 rounded text-sm hover:bg-red-500 hover:text-white transition-colors">
                            ↪ Đăng xuất
                        </button>
                    </>
                ) : (
                    <>
                        <p className="text-gray-400 text-sm">Bạn chưa đăng nhập</p>
                        <Link href="/admin/login"
                            className="mt-3 block w-full border border-yellow-400 text-yellow-400 py-2 rounded text-sm hover:bg-yellow-400 hover:text-gray-900 transition-colors">
                            → Đăng nhập
                        </Link>
                    </>
                )}
            </div>

            {/* Menu */}
            <nav className="py-2">
                {filteredMenu.map(item => (
                    isAuthenticated ? (
                        <Link key={item.href} href={item.href}
                            className={`flex items-center px-4 py-3 text-sm transition-colors ${pathname === item.href
                                ? 'bg-gray-600 text-white'
                                : 'text-gray-300 hover:bg-gray-700'
                                }`}>
                            {item.label}
                        </Link>
                    ) : (
                        <span key={item.href}
                            className="flex items-center px-4 py-3 text-sm text-gray-600 cursor-not-allowed select-none">
                            {item.label}
                        </span>
                    )
                ))}
            </nav>
        </aside>
    );
}