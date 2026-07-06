'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProtectedRoute({ children }) {
    const router = useRouter();
    const [checking, setChecking] = useState(true);
    const [allowed, setAllowed] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');
        if (token) {
            setAllowed(true);
        } else {
            router.replace('/login');
        }
        setChecking(false);
    }, []);

    if (checking) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-400 text-sm">Đang kiểm tra đăng nhập...</p>
            </div>
        );
    }

    return allowed ? children : null;
}