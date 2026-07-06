'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import authServices from '@/services/authServices';

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: '', username: '', email: '', password: '',
        confirmPassword: '', phone: '', address: '',
        birthday: '', gender: '1', image: null,
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setForm({ ...form, [name]: files && files.length > 0 ? files[0] : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        if (form.password !== form.confirmPassword) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }
        setLoading(true);
        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (key !== 'confirmPassword' && value !== null && value !== '') {
                    formData.append(key, value);
                }
            });
            await authServices.register(formData);
            setSuccess('Đăng ký thành công! Đang chuyển đến trang đăng nhập...');
            setTimeout(() => router.push('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Đăng ký thất bại, vui lòng thử lại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600&display=swap');

                @property --angle {
                    syntax: '<angle>';
                    initial-value: 0deg;
                    inherits: false;
                }
                @keyframes spin { to { --angle: 360deg; } }
                @keyframes pulse-heart {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.3); opacity: 0.7; }
                }
                @keyframes fadeDown {
                    from { opacity: 0; transform: translateY(-12px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .register-page {
                    position: fixed;
                    inset: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #0d0d0f;
                    font-family: 'Rajdhani', sans-serif;
                    background-image:
                        linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px);
                    background-size: 40px 40px;
                    overflow-y: auto;
                    padding: 40px 0;
                }

                .card-wrap {
                    position: relative;
                    width: 520px;
                    padding: 3px;
                    border-radius: 20px;
                }

                .card-wrap::before {
                    content: '';
                    position: absolute;
                    inset: -2px;
                    border-radius: 22px;
                    background: repeating-conic-gradient(
                        from var(--angle),
                        #00f5ff 0%, #00f5ff 5%,
                        transparent 5%, transparent 40%,
                        #ff2d78 50%
                    );
                    filter: drop-shadow(0 0 18px rgba(0,245,255,0.5)) drop-shadow(0 0 35px rgba(255,45,120,0.3));
                    animation: spin 3s linear infinite;
                    z-index: 0;
                }

                .card-wrap::after {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border-radius: 24px;
                    background: repeating-conic-gradient(
                        from var(--angle),
                        #00f5ff 0%, #00f5ff 5%,
                        transparent 5%, transparent 40%,
                        #ff2d78 50%
                    );
                    filter: blur(14px);
                    opacity: 0.5;
                    animation: spin 3s linear infinite;
                    z-index: 0;
                }

                .card {
                    position: relative;
                    z-index: 1;
                    background: #111116;
                    border-radius: 18px;
                    padding: 10px;
                }

                .card-inner {
                    background: #0a0a0d;
                    border-radius: 12px;
                    padding: 36px;
                    animation: fadeDown 0.5s ease;
                }

                .register-title {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    margin-bottom: 28px;
                }

                .register-title h1 {
                    color: #fff;
                    font-family: 'Orbitron', sans-serif;
                    font-size: 20px;
                    font-weight: 700;
                    letter-spacing: 4px;
                    margin: 0;
                }

                .register-title .arrow { color: #00f5ff; font-size: 22px; }
                .register-title .star {
                    color: #00f5ff;
                    font-size: 18px;
                    animation: pulse-heart 1.4s ease-in-out infinite;
                    display: inline-block;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                    margin-bottom: 12px;
                }

                .form-full { grid-column: 1 / -1; }

                .reg-input {
                    width: 100%;
                    background: transparent;
                    border: 1.5px solid rgba(255,255,255,0.15);
                    border-radius: 50px;
                    padding: 11px 18px;
                    color: rgba(255,255,255,0.7);
                    font-family: 'Rajdhani', sans-serif;
                    font-size: 14px;
                    letter-spacing: 1px;
                    outline: none;
                    transition: border-color 0.3s, box-shadow 0.3s;
                    box-sizing: border-box;
                }

                .reg-input::placeholder { color: rgba(255,255,255,0.35); }
                .reg-input:focus {
                    border-color: #00f5ff;
                    box-shadow: 0 0 0 2px rgba(0,245,255,0.1);
                }

                .gender-group {
                    border: 1.5px solid rgba(255,255,255,0.15);
                    border-radius: 50px;
                    padding: 11px 18px;
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }

                .gender-label {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    color: rgba(255,255,255,0.6);
                    font-size: 14px;
                    cursor: pointer;
                    letter-spacing: 0.5px;
                }

                .file-input {
                    width: 100%;
                    background: transparent;
                    border: 1.5px solid rgba(255,255,255,0.15);
                    border-radius: 12px;
                    padding: 10px 18px;
                    color: rgba(255,255,255,0.5);
                    font-family: 'Rajdhani', sans-serif;
                    font-size: 13px;
                    outline: none;
                    cursor: pointer;
                    box-sizing: border-box;
                }

                .btn-register {
                    width: 100%;
                    padding: 14px;
                    background: #00f5ff;
                    border: none;
                    border-radius: 50px;
                    color: #000;
                    font-family: 'Orbitron', sans-serif;
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 2px;
                    cursor: pointer;
                    margin-top: 16px;
                    box-shadow: 0 0 20px rgba(0,245,255,0.4), 0 0 40px rgba(0,245,255,0.2);
                    transition: transform 0.2s, box-shadow 0.3s;
                }

                .btn-register:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 0 30px rgba(0,245,255,0.6), 0 0 60px rgba(0,245,255,0.3);
                }

                .btn-register:disabled { opacity: 0.6; cursor: not-allowed; }

                .form-footer {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 8px;
                    margin-top: 18px;
                    font-size: 13px;
                    border-top: 1px solid rgba(255,255,255,0.07);
                    padding-top: 18px;
                    color: rgba(255,255,255,0.4);
                }

                .login-link {
                    color: #ff2d78;
                    font-weight: 600;
                    text-shadow: 0 0 8px rgba(255,45,120,0.4);
                    text-decoration: none;
                }

                .error-box {
                    background: rgba(255,45,120,0.1);
                    border: 1px solid rgba(255,45,120,0.3);
                    border-radius: 8px;
                    color: #ff2d78;
                    font-size: 13px;
                    padding: 10px 16px;
                    margin-bottom: 16px;
                }

                .success-box {
                    background: rgba(0,245,255,0.1);
                    border: 1px solid rgba(0,245,255,0.3);
                    border-radius: 8px;
                    color: #00f5ff;
                    font-size: 13px;
                    padding: 10px 16px;
                    margin-bottom: 16px;
                }
            `}</style>

            <div className="register-page">
                <div className="card-wrap">
                    <div className="card">
                        <div className="card-inner">

                            {/* Title luôn hiển thị, không cần click */}
                            <div className="register-title">
                                <span className="arrow">⇒</span>
                                <h1>ĐĂNG KÝ</h1>
                                <span className="star">★</span>
                            </div>

                            {error && <div className="error-box">{error}</div>}
                            {success && <div className="success-box">{success}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="form-grid">
                                    <input className="reg-input" type="text" name="name"
                                        value={form.name} onChange={handleChange}
                                        placeholder="Họ và tên" required autoFocus />
                                    <input className="reg-input" type="text" name="username"
                                        value={form.username} onChange={handleChange}
                                        placeholder="Username" required />
                                    <input className="reg-input" type="email" name="email"
                                        value={form.email} onChange={handleChange}
                                        placeholder="Email" required />
                                    <input className="reg-input" type="password" name="password"
                                        value={form.password} onChange={handleChange}
                                        placeholder="Mật khẩu" required />
                                    <input className="reg-input" type="password" name="confirmPassword"
                                        value={form.confirmPassword} onChange={handleChange}
                                        placeholder="Xác nhận mật khẩu" required />
                                    <input className="reg-input" type="text" name="phone"
                                        value={form.phone} onChange={handleChange}
                                        placeholder="Số điện thoại" />
                                    <div className="form-full">
                                        <input className="reg-input" type="text" name="address"
                                            value={form.address} onChange={handleChange}
                                            placeholder="Địa chỉ" />
                                    </div>
                                    <input className="reg-input" type="date" name="birthday"
                                        value={form.birthday} onChange={handleChange} />
                                    <div className="gender-group">
                                        <label className="gender-label">
                                            <input type="radio" name="gender" value="1"
                                                checked={form.gender === '1'} onChange={handleChange} />
                                            Nam
                                        </label>
                                        <label className="gender-label">
                                            <input type="radio" name="gender" value="0"
                                                checked={form.gender === '0'} onChange={handleChange} />
                                            Nữ
                                        </label>
                                    </div>
                                    <div className="form-full">
                                        <input className="file-input" type="file" name="image"
                                            accept="image/*" onChange={handleChange} />
                                    </div>
                                </div>

                                <button type="submit" disabled={loading} className="btn-register">
                                    {loading ? 'ĐANG ĐĂNG KÝ...' : 'REGISTER'}
                                </button>
                            </form>

                            <div className="form-footer">
                                <span>Đã có tài khoản?</span>
                                <Link href="/login" className="login-link">Đăng nhập ngay</Link>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
