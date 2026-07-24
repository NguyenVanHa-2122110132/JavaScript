'use client';
import { useEffect, useState, createContext } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from "@/components/admin/Sidebar";

export const AdminAuthContext = createContext({ isAuthenticated: false });

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('admin_token');
        setIsAuthenticated(!!token);
        setChecking(false);
    }, [pathname]);

    // Trang login không có sidebar
    if (pathname === '/admin/login') return <>{children}</>;

    if (checking) return null;

    return (
        <AdminAuthContext.Provider value={{ isAuthenticated }}>
            <div className="flex min-h-screen bg-gray-100">
                <Sidebar />
                <main className="flex-1 p-8">
                    {isAuthenticated ? (
                        children
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full py-24 text-center">
                            <p className="text-gray-500 mb-4">Bạn cần đăng nhập để xem nội dung này.</p>
                            <a href="/admin/login"
                                className="bg-gold text-white px-6 py-2 rounded-lg text-sm hover:opacity-90">
                                Đăng nhập
                            </a>
                        </div>
                    )}
                </main>
            </div>
        </AdminAuthContext.Provider>
    );
}