'use client';
import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import authServices from '@/services/authServices';

function LoginPageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get('redirect') || '/';
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [hovered, setHovered] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await authServices.login(email, password);
            console.log('Login response:', res); // thêm dòng này
            if (remember) {
                localStorage.setItem('token', res.access_token);
                localStorage.setItem('user', JSON.stringify(res.data));
            } else {
                sessionStorage.setItem('token', res.access_token);
                sessionStorage.setItem('user', JSON.stringify(res.data));
            }
            router.push(redirectTo);
            router.refresh();
        } catch (err) {
            setError(err.response?.data?.message || 'Email hoặc mật khẩu không đúng');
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
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .login-page {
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
                }

                .card-wrap {
                    position: relative;
                    width: 420px;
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
                }

                .login-pill {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    background: rgba(0,0,0,0.6);
                    border: 1px solid rgba(255,45,120,0.3);
                    border-radius: 8px;
                    padding: 14px 40px;
                    color: #fff;
                    font-family: 'Orbitron', sans-serif;
                    font-size: 18px;
                    font-weight: 700;
                    letter-spacing: 3px;
                    margin-bottom: ${hovered ? '24px' : '0'};
                    transition: margin 0.3s;
                }

                .login-pill .arrow { color: #ff2d78; font-size: 20px; }
                .login-pill .heart {
                    color: #ff2d78;
                    font-size: 16px;
                    animation: pulse-heart 1.4s ease-in-out infinite;
                    display: inline-block;
                }

                .form-area { animation: fadeDown 0.4s ease; }

                .login-input {
                    width: 100%;
                    background: transparent;
                    border: 1.5px solid rgba(255,255,255,0.15);
                    border-radius: 50px;
                    padding: 13px 22px;
                    color: rgba(255,255,255,0.7);
                    font-family: 'Rajdhani', sans-serif;
                    font-size: 15px;
                    letter-spacing: 1px;
                    outline: none;
                    margin-bottom: 14px;
                    display: block;
                    transition: border-color 0.3s, box-shadow 0.3s;
                }

                .login-input::placeholder { color: rgba(255,255,255,0.35); }
                .login-input:focus {
                    border-color: #00f5ff;
                    box-shadow: 0 0 0 2px rgba(0,245,255,0.1);
                }

                .remember-label {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: rgba(255,255,255,0.5);
                    font-size: 13px;
                    margin-bottom: 16px;
                    cursor: pointer;
                }

                .btn-signin {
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
                    box-shadow: 0 0 20px rgba(0,245,255,0.4), 0 0 40px rgba(0,245,255,0.2);
                    transition: transform 0.2s, box-shadow 0.3s;
                }

                .btn-signin:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 0 30px rgba(0,245,255,0.6), 0 0 60px rgba(0,245,255,0.3);
                }

                .btn-signin:disabled { opacity: 0.6; cursor: not-allowed; }

                .form-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 18px;
                    font-size: 13px;
                    border-top: 1px solid rgba(255,255,255,0.07);
                    padding-top: 18px;
                }

                .forgot { color: rgba(255,255,255,0.5); }
                .signup {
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
            `}</style>

            <div className="login-page">
                <div
                    className="card-wrap"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                >
                    <div className="card">
                        <div className="card-inner">
                            <div className="login-pill">
                                <span className="arrow">⇒</span>
                                ĐĂNG NHẬP
                                <span className="heart">♥</span>
                            </div>

                            {hovered && (
                                <div className="form-area">
                                    {error && <div className="error-box">{error}</div>}
                                    <form onSubmit={handleSubmit}>
                                        <input type="email" placeholder="Email"
                                            value={email} onChange={(e) => setEmail(e.target.value)}
                                            required className="login-input" autoFocus />
                                        <input type="password" placeholder="Mật khẩu"
                                            value={password} onChange={(e) => setPassword(e.target.value)}
                                            required className="login-input" />
                                        <label className="remember-label">
                                            <input type="checkbox" checked={remember}
                                                onChange={(e) => setRemember(e.target.checked)} />
                                            Ghi nhớ đăng nhập
                                        </label>
                                        <button type="submit" disabled={loading} className="btn-signin">
                                            {loading ? 'ĐANG ĐĂNG NHẬP...' : 'SIGN IN'}
                                        </button>
                                    </form>
                                    <div className="form-footer">
                                        <span className="forgot">Quên mật khẩu?</span>
                                        <Link href="/register" className="signup">Đăng ký ngay</Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={null}>
            <LoginPageContent />
        </Suspense>
    );
}