'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import authServices from '@/services/authServices';

export default function AdminLoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [hovered, setHovered] = useState(false);

    const handleLogin = async () => {
        if (!form.username || !form.password) return setError('Vui lòng điền đầy đủ!');
        setLoading(true);
        setError('');
        try {
            const data = await authServices.loginAdmin(form.username, form.password);
            localStorage.setItem('admin_token', data.access_token);
            localStorage.setItem('admin_user', JSON.stringify(data.data));
            router.push('/admin');
        } catch (error) {
            setError('Tên đăng nhập hoặc mật khẩu không đúng!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center overflow-hidden"
            style={{ background: '#0d0d0f', fontFamily: "'Rajdhani', sans-serif" }}
        >
            {/* Grid background */}
            <div className="fixed inset-0 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            {/* Card */}
            <div
                className="card-border relative w-[420px] p-[3px] rounded-[20px] cursor-pointer"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <div className="relative z-10 rounded-[18px] p-[10px]" style={{ background: '#111116' }}>
                    <div className="rounded-xl px-9 pt-9 pb-8 relative" style={{ background: '#0a0a0d' }}>

                        {/* Collapsed view — LOGIN button */}
                        <div className={`flex items-center justify-center transition-all duration-300 ${hovered ? 'mb-2' : ''}`}>
                            <div className="flex items-center gap-3 px-10 py-4 rounded-lg"
                                style={{
                                    background: 'rgba(0,0,0,0.6)',
                                    border: '1px solid rgba(255,45,120,0.3)',
                                    boxShadow: 'inset 0 0 20px rgba(255,45,120,0.05)'
                                }}>
                                <span style={{ color: '#ff2d78', fontSize: 20, textShadow: '0 0 8px #ff2d78' }}>⇒</span>
                                <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 18, fontWeight: 700, letterSpacing: 3, color: '#fff' }}>LOGIN</span>
                                <span className="pulse-heart" style={{ color: '#ff2d78', fontSize: 16, textShadow: '0 0 8px #ff2d78' }}>♥</span>
                            </div>
                        </div>

                        {/* Expanded view */}
                        <div className={`overflow-hidden transition-all duration-500 ${hovered ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>

                            {error && (
                                <div className="text-red-400 text-sm text-center mb-3 mt-2">{error}</div>
                            )}

                            {/* login */}
                            <div className="mb-4 mt-2">
                                <input
                                    type="text"
                                    placeholder="Tên đăng nhập"
                                    value={form.username}
                                    onChange={e => setForm({ ...form, username: e.target.value })}
                                    className="w-full bg-transparent rounded-full px-6 py-4 text-sm outline-none transition-all"
                                    style={{
                                        border: '1.5px solid rgba(255,255,255,0.15)',
                                        color: 'rgba(255,255,255,0.7)',
                                        letterSpacing: 1,
                                    }}
                                    onFocus={e => e.target.style.borderColor = '#00f5ff'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                                />
                            </div>

                            {/* Password */}
                            <div className="mb-4">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })}
                                    className="w-full bg-transparent rounded-full px-6 py-4 text-sm outline-none transition-all"
                                    style={{
                                        border: '1.5px solid rgba(255,255,255,0.15)',
                                        color: 'rgba(255,255,255,0.7)',
                                        letterSpacing: 1,
                                    }}
                                    onFocus={e => e.target.style.borderColor = '#00f5ff'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                                />
                            </div>

                            {/* Sign in button */}
                            <button
                                onClick={handleLogin}
                                disabled={loading}
                                className="w-full py-4 rounded-full font-bold text-sm tracking-widest transition-all disabled:opacity-50"
                                style={{
                                    background: '#00f5ff',
                                    color: '#000',
                                    fontFamily: "'Orbitron', sans-serif",
                                    letterSpacing: 2,
                                    boxShadow: '0 0 20px rgba(0,245,255,0.4), 0 0 40px rgba(0,245,255,0.2)'
                                }}
                                onMouseEnter={e => e.target.style.boxShadow = '0 0 30px rgba(0,245,255,0.6), 0 0 60px rgba(0,245,255,0.3)'}
                                onMouseLeave={e => e.target.style.boxShadow = '0 0 20px rgba(0,245,255,0.4), 0 0 40px rgba(0,245,255,0.2)'}
                            >
                                {loading ? 'Đang đăng nhập...' : 'SIGN IN'}
                            </button>

                            {/* Footer */}
                            <div className="h-px mt-5 mb-4" style={{ background: 'rgba(255,255,255,0.07)' }} />
                            <div className="flex justify-between text-xs tracking-wide">
                                <span className="cursor-pointer transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}
                                    onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
                                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                                    Forget Password
                                </span>
                                <span className="cursor-pointer font-semibold" style={{ color: '#ff2d78', textShadow: '0 0 8px rgba(255,45,120,0.4)' }}>
                                    Sign up
                                </span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Google Fonts */}
            <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600&display=swap" rel="stylesheet" />
        </div>
    );
}