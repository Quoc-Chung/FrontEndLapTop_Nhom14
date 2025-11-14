import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../Redux/actions/UserThunk';
import { User, Lock, Loader2, X, LogIn } from 'lucide-react';
import "./Login.css"

const LoginModal = ({ isOpen, onClose, onSwitchToRegister, onLoginSuccess }) => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [inputErrors, setInputErrors] = useState({
        username: false,
        password: false
    });

    // Reset form when modal opens/closes
    useEffect(() => {
        if (!isOpen) {
            setFormData({
                username: '',
                password: '',
            });
            setError('');
            setInputErrors({
                username: false,
                password: false
            });
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: type === 'checkbox' ? checked : value
        }));

        // Clear error when user starts typing
        if (id === 'username' || id === 'password') {
            setInputErrors(prev => ({ ...prev, [id]: false }));
            if (error) setError('');
        }
    };

    const validateForm = () => {
        const errors = {
            username: !formData.username.trim(),
            password: !formData.password
        };

        setInputErrors(errors);

        if (errors.username || errors.password) {
            setError('Vui lòng điền đầy đủ thông tin');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        setError('');

        try {
            const result = await dispatch(loginUser({
                username: formData.username.trim(),
                password: formData.password
            }));
            if (result?.error) {
                throw new Error(result.error.message || 'Đăng nhập thất bại');
            }
            // Successful login
            if (localStorage.getItem('accessToken')) {
                onLoginSuccess?.(result); // Pass user data to parent
                window.location.href = "/admin/dashboard";
                onClose();
            } else {
                throw new Error('Không nhận được token đăng nhập');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(err.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={`login-modal ${isOpen ? 'open' : ''}`}>
            <div className="login-modal__overlay" onClick={onClose} />

            <div className="login-modal__content">
                {/* Decorative elements */}
                <div className="modal-decoration">
                    <div className="decoration-circle circle-1"></div>
                    <div className="decoration-circle circle-2"></div>
                    <div className="decoration-circle circle-3"></div>
                </div>

                <div className="login-modal__header">
                    <div className="header-icon-wrapper">
                        <LogIn className="sparkle-icon" size={24} />
                    </div>
                    <h2 className="login-modal__title">
                        Đăng nhập
                    </h2>
                    <p className="login-modal__subtitle">
                        Chào mừng bạn trở lại!
                    </p>
                    <button
                        className="login-modal__close"
                        onClick={onClose}
                        disabled={isLoading}
                        aria-label="Đóng"
                    >
                        <X size={20} />
                    </button>
                </div>

                {error && (
                    <div className="login-modal__error">
                        <div className="error-icon">⚠️</div>
                        <span>{error}</span>
                    </div>
                )}

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className={`form-group ${inputErrors.username ? 'error' : ''}`}>
                        <label htmlFor="username">
                            <User size={16} />
                            Tên đăng nhập
                        </label>
                        <div className="input-wrapper">
                            <User size={18} className="input-icon-left" />
                            <input
                                type="text"
                                id="username"
                                placeholder="Nhập tên đăng nhập"
                                value={formData.username}
                                onChange={handleChange}
                                disabled={isLoading}
                                autoComplete="username"
                            />
                        </div>
                        {inputErrors.username && (
                            <span className="error-message">Vui lòng nhập tên đăng nhập</span>
                        )}
                    </div>

                    <div className={`form-group ${inputErrors.password ? 'error' : ''}`}>
                        <label htmlFor="password">
                            <Lock size={16} />
                            Mật khẩu
                        </label>
                        <div className="input-wrapper">
                            <Lock size={18} className="input-icon-left" />
                            <input
                                type="password"
                                id="password"
                                placeholder="Nhập mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                                disabled={isLoading}
                                autoComplete="current-password"
                            />
                        </div>
                        {inputErrors.password && (
                            <span className="error-message">Vui lòng nhập mật khẩu</span>
                        )}
                    </div>
                    <button
                        type="submit"
                        className={`submit-button ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                <span>Đang xử lý...</span>
                            </>
                        ) : (
                            <>
                                <span>Đăng nhập</span>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </>
                        )}
                    </button>

                    <div className="register-prompt">
                        Chưa có tài khoản?{' '}
                        <button
                            type="button"
                            className="register-link"
                            onClick={(e) => {
                                e.preventDefault();
                                onSwitchToRegister();
                            }}
                            disabled={isLoading}
                        >
                            Đăng ký ngay
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginModal;