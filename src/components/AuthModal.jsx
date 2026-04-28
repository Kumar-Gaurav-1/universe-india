import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Icon } from './Icon';
import './AuthModal.css';

const STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
    'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
];

const STREAMS = ['Engineering', 'Medical', 'Management', 'Science', 'Arts & Humanities', 'Law'];
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS'];

export default function AuthModal() {
    const { authModalOpen, authModalTab, setAuthModalTab, closeAuthModal, login, signup } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Login form state
    const [loginData, setLoginData] = useState({ email: '', password: '' });

    // Signup form state
    const [signupData, setSignupData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        jeeRank: '',
        class12Percentage: '',
        stream: 'Engineering',
        category: 'General',
        homeState: '',
        budget: ''
    });

    if (!authModalOpen) return null;

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (!loginData.email || !loginData.password) {
                throw new Error('Please fill in all fields');
            }
            login(loginData.email, loginData.password);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (!signupData.name || !signupData.email || !signupData.password) {
                throw new Error('Please fill in all required fields');
            }
            if (signupData.password.length < 6) {
                throw new Error('Password must be at least 6 characters');
            }
            if (signupData.password !== signupData.confirmPassword) {
                throw new Error('Passwords do not match');
            }

            signup({
                name: signupData.name,
                email: signupData.email,
                password: signupData.password,
                jeeRank: signupData.jeeRank ? parseInt(signupData.jeeRank) : null,
                class12Percentage: signupData.class12Percentage ? parseFloat(signupData.class12Percentage) : null,
                stream: signupData.stream,
                category: signupData.category,
                homeState: signupData.homeState,
                budget: signupData.budget ? parseInt(signupData.budget) : 2000000
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            closeAuthModal();
        }
    };

    return (
        <div className="auth-modal-backdrop" onClick={handleBackdropClick}>
            <div className="auth-modal">
                <button className="auth-close-btn" onClick={closeAuthModal} aria-label="Close">
                    <Icon name="xMark" size={20} />
                </button>

                <div className="auth-header">
                    <div className="auth-logo"><Icon name="scholarship" size={32} /></div>
                    <h2 className="auth-title">Welcome to UniVerse</h2>
                    <p className="auth-subtitle">Your journey to the right university starts here</p>
                </div>

                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${authModalTab === 'login' ? 'active' : ''}`}
                        onClick={() => { setAuthModalTab('login'); setError(''); }}
                    >
                        Login
                    </button>
                    <button
                        className={`auth-tab ${authModalTab === 'signup' ? 'active' : ''}`}
                        onClick={() => { setAuthModalTab('signup'); setError(''); }}
                    >
                        Sign Up
                    </button>
                </div>

                {error && (
                    <div className="auth-error">
                        <span><Icon name="bell" size={14} /></span> {error}
                    </div>
                )}

                {authModalTab === 'login' ? (
                    <form className="auth-form" onSubmit={handleLoginSubmit}>
                        <div className="form-group">
                            <label htmlFor="login-email">Email</label>
                            <input
                                id="login-email"
                                type="email"
                                className="input"
                                placeholder="you@example.com"
                                value={loginData.email}
                                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="login-password">Password</label>
                            <div className="password-input-wrapper">
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    className="input"
                                    placeholder="••••••••"
                                    value={loginData.password}
                                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                    autoComplete="current-password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <Icon name="eyeOff" size={16} /> : <Icon name="eye" size={16} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>

                        <p className="auth-footer-text">
                            Don't have an account?{' '}
                            <button type="button" onClick={() => setAuthModalTab('signup')}>
                                Sign up
                            </button>
                        </p>
                    </form>
                ) : (
                    <form className="auth-form" onSubmit={handleSignupSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="signup-name">Full Name *</label>
                                <input
                                    id="signup-name"
                                    type="text"
                                    className="input"
                                    placeholder="Arjun Sharma"
                                    value={signupData.name}
                                    onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="signup-email">Email *</label>
                                <input
                                    id="signup-email"
                                    type="email"
                                    className="input"
                                    placeholder="you@example.com"
                                    value={signupData.email}
                                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="signup-password">Password *</label>
                                <input
                                    id="signup-password"
                                    type={showPassword ? 'text' : 'password'}
                                    className="input"
                                    placeholder="Min 6 characters"
                                    value={signupData.password}
                                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="signup-confirm">Confirm Password *</label>
                                <input
                                    id="signup-confirm"
                                    type={showPassword ? 'text' : 'password'}
                                    className="input"
                                    placeholder="••••••••"
                                    value={signupData.confirmPassword}
                                    onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-divider">
                            <span>Academic Profile (Optional)</span>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="signup-jee">JEE Main Rank</label>
                                <input
                                    id="signup-jee"
                                    type="number"
                                    className="input"
                                    placeholder="e.g., 4500"
                                    value={signupData.jeeRank}
                                    onChange={(e) => setSignupData({ ...signupData, jeeRank: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="signup-percentage">Class 12 %</label>
                                <input
                                    id="signup-percentage"
                                    type="number"
                                    className="input"
                                    placeholder="e.g., 92"
                                    min="0"
                                    max="100"
                                    step="0.1"
                                    value={signupData.class12Percentage}
                                    onChange={(e) => setSignupData({ ...signupData, class12Percentage: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="signup-stream">Preferred Stream</label>
                                <select
                                    id="signup-stream"
                                    className="input"
                                    value={signupData.stream}
                                    onChange={(e) => setSignupData({ ...signupData, stream: e.target.value })}
                                >
                                    {STREAMS.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="signup-category">Category</label>
                                <select
                                    id="signup-category"
                                    className="input"
                                    value={signupData.category}
                                    onChange={(e) => setSignupData({ ...signupData, category: e.target.value })}
                                >
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="signup-state">Home State</label>
                                <select
                                    id="signup-state"
                                    className="input"
                                    value={signupData.homeState}
                                    onChange={(e) => setSignupData({ ...signupData, homeState: e.target.value })}
                                >
                                    <option value="">Select state</option>
                                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="signup-budget">Budget (₹/year)</label>
                                <input
                                    id="signup-budget"
                                    type="number"
                                    className="input"
                                    placeholder="e.g., 500000"
                                    value={signupData.budget}
                                    onChange={(e) => setSignupData({ ...signupData, budget: e.target.value })}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                            {isLoading ? 'Creating account...' : 'Create Account'}
                        </button>

                        <p className="auth-footer-text">
                            Already have an account?{' '}
                            <button type="button" onClick={() => setAuthModalTab('login')}>
                                Login
                            </button>
                        </p>
                    </form>
                )}
            </div>
        </div>
    );
}
