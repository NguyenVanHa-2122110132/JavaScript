'use client';
import Link from 'next/link';
import { shopMenu } from '@/data/menu';

export default function Menu() {
    return (
        <nav className="flex gap-6">
            {shopMenu.map(item => (
                <Link key={item.href} href={item.href} className="text-sm hover:text-gold transition-colors">
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}