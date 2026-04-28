import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProfileDropdown from './ProfileDropdown';
import { Icon } from './Icon';
import './Navbar.css';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { isAuthenticated, openAuthModal } = useAuth();

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    return (
        <nav className="navbar" role="navigation" aria-label="Main navigation">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
                    <span className="logo-icon"><Icon name="globe" size={20} /></span>
                    <span className="logo-text">UniVerse</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/universities" className={`nav-link ${location.pathname === '/universities' ? 'active' : ''}`}>Universities</Link>
                    <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
                    <Link to="/scholarships" className={`nav-link ${location.pathname === '/scholarships' ? 'active' : ''}`}>Scholarships</Link>
                    <Link to="/stories" className={`nav-link ${location.pathname.startsWith('/stories') ? 'active' : ''}`}>Stories</Link>
                </div>

                <div className="navbar-actions">
                    {isAuthenticated ? (
                        <ProfileDropdown />
                    ) : (
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => openAuthModal('login')}
                        >
                            Login
                        </button>
                    )}
                    <button
                        className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
                        onClick={toggleMobileMenu}
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-content">
                    <Link
                        to="/universities"
                        className={`mobile-nav-link ${location.pathname === '/universities' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="building" size={18} /> Universities
                    </Link>
                    <Link
                        to="/dashboard"
                        className={`mobile-nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="clipboardList" size={18} /> Dashboard
                    </Link>
                    <Link
                        to="/compare"
                        className={`mobile-nav-link ${location.pathname === '/compare' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="scale" size={18} /> Compare
                    </Link>
                    <Link
                        to="/tools/cost-calculator"
                        className={`mobile-nav-link ${location.pathname === '/tools/cost-calculator' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="calculator" size={18} /> Cost Calculator
                    </Link>
                    <Link
                        to="/scholarships"
                        className={`mobile-nav-link ${location.pathname === '/scholarships' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="scholarship" size={18} /> Scholarships
                    </Link>
                    <Link
                        to="/tools/decision-helper"
                        className={`mobile-nav-link ${location.pathname === '/tools/decision-helper' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="target" size={18} /> Decision Helper
                    </Link>
                    <Link
                        to="/stories"
                        className={`mobile-nav-link ${location.pathname === '/stories' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Icon name="book" size={18} /> Stories
                    </Link>

                    {/* Mobile auth actions */}
                    {isAuthenticated ? (
                        <Link
                            to="/profile"
                            className={`mobile-nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
                            onClick={closeMobileMenu}
                        >
                            <Icon name="userGroup" size={18} /> My Profile
                        </Link>
                    ) : (
                        <button
                            className="mobile-nav-link mobile-login-btn"
                            onClick={() => {
                                closeMobileMenu();
                                openAuthModal('login');
                            }}
                        >
                            <Icon name="shield" size={18} /> Login / Sign Up
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}
