'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        router.push('/');
        router.refresh();
    };

    return (
        <button onClick={handleLogout} className="hover:text-red-500 text-sm">
            Đăng xuất
        </button>
    );
}