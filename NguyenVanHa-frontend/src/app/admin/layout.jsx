'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Sidebar from "@/components/admin/Sidebar";

export default function AdminLayout({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('admin_token');
        if (!token && pathname !== '/admin/login') {
            router.push('/admin/login');
        }
        setChecking(false);
    }, [pathname]);

    // Trang login không có sidebar
    if (pathname === '/admin/login') return <>{children}</>;

    if (checking) return null;

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />
            <main className="flex-1 p-8">{children}</main>
        </div>
    );
}