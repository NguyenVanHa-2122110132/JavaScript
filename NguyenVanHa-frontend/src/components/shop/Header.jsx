'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Menu from './Menu';
import { getCartCount } from '@/utils/cart';
import LogoutButton from '@/components/common/LogoutButton';

export default function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        try {
            const stored = localStorage.getItem('user') || sessionStorage.getItem('user');
            if (stored && stored !== 'undefined') {
                setIsAuthenticated(JSON.parse(stored));
            } else {
                setIsAuthenticated(null);
            }
        } catch (_) {
            setIsAuthenticated(null);
        }
    }, [pathname]);

    useEffect(() => {
        setCartCount(getCartCount());
        const handleCartUpdate = () => setCartCount(getCartCount());
        window.addEventListener('cartUpdated', handleCartUpdate);
        return () => window.removeEventListener('cartUpdated', handleCartUpdate);
    }, []);

    const handleCartClick = (e) => {
        if (!isAuthenticated) {
            e.preventDefault();
            router.push('/login?redirect=/cart');
        }
    };

    return (
        <header className="border-b border-borderCustom bg-white sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="font-bold text-xl tracking-widest">
                    MAI TRINH <span className="text-xs font-normal block -mt-1 text-muted">STUDIO</span>
                </Link>
                <Menu />
                <div className="flex items-center gap-4 text-sm">
                    <Link href="/cart" onClick={handleCartClick} className="relative">
                        🛒
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    {isAuthenticated ? (
                        <div className="flex items-center gap-3">
                            <a href="/profile" className="flex items-center gap-2 hover:opacity-80">
                                {isAuthenticated.image ? (
                                    <img
                                        src={`http://localhost:8000/storage/${isAuthenticated.image}`}
                                        alt={isAuthenticated.name}
                                        className="w-8 h-8 rounded-full object-cover border border-gray-200"
                                    />
                                ) : (
                                    <span>👤</span>
                                )}
                                <span className="text-dark font-medium text-sm">
                                    {isAuthenticated.username || isAuthenticated.name}
                                </span>
                            </a>
                            <LogoutButton />
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/login" className="hover:text-gold text-sm">Đăng nhập</Link>
                            <Link href="/register" className="hover:text-gold text-sm">Đăng ký</Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}