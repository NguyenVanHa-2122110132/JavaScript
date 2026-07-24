'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { shopMenu } from '@/data/menu';
import menuServices from '@/services/menuServices';

export default function Menu() {
    // Mặc định dùng menu tĩnh, sau đó thay bằng menu động lấy từ CSDL nếu có
    const [items, setItems] = useState(shopMenu);

    useEffect(() => {
        let mounted = true;
        menuServices.getActiveMenus()
            .then((data) => {
                if (!mounted) return;
                const menus = data?.data ?? data ?? [];
                const mainMenu = menus
                    .filter((m) => m.position === 'mainmenu')
                    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
                    .map((m) => ({ label: m.name, href: m.link }));
                if (mainMenu.length > 0) setItems(mainMenu);
            })
            .catch((error) => {
                // Nếu API lỗi, giữ nguyên menu tĩnh mặc định
                console.error('Lỗi khi lấy menu động, dùng menu mặc định:', error);
            });
        return () => { mounted = false; };
    }, []);

    return (
        <nav className="flex gap-6">
            {items.map(item => (
                <Link key={item.href} href={item.href} className="text-sm hover:text-gold transition-colors">
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}