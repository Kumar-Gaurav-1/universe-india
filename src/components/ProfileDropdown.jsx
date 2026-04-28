import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUserShortlist } from '../hooks/useUserShortlist';
import './ProfileDropdown.css';

export default function ProfileDropdown() {
    const { user, logout } = useAuth();
    const { shortlist } = useUserShortlist();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close dropdown on escape key
    useEffect(() => {
        function handleEscape(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        }
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    if (!user) return null;

    const initials = user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const handleLogout = () => {
        setIsOpen(false);
        logout();
    };

    return (
        <div className="profile-dropdown" ref={dropdownRef}>
            <button
                className="profile-trigger"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <div className="profile-avatar">
                    {user.avatar ? (
                        <img src={user.avatar} alt={user.name} />
                    ) : (
                        <span>{initials}</span>
                    )}
                </div>
                <span className="profile-name">{user.name.split(' ')[0]}</span>
                <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▾</span>
            </button>

            {isOpen && (
                <div className="profile-menu">
                    <div className="profile-menu-header">
                        <div className="profile-avatar large">
                            {user.avatar ? (
                                <img src={user.avatar} alt={user.name} />
                            ) : (
                                <span>{initials}</span>
                            )}
                        </div>
                        <div className="profile-info">
                            <span className="profile-full-name">{user.name}</span>
                            <span className="profile-email">{user.email}</span>
                        </div>
                    </div>

                    <div className="profile-stats">
                        <div className="profile-stat">
                            <span className="stat-number">{shortlist.length}</span>
                            <span className="stat-label">Shortlisted</span>
                        </div>
                        {user.profile?.jeeRank && (
                            <div className="profile-stat">
                                <span className="stat-number">{user.profile.jeeRank.toLocaleString()}</span>
                                <span className="stat-label">JEE Rank</span>
                            </div>
                        )}
                    </div>

                    <nav className="profile-menu-nav">
                        <Link to="/profile" className="menu-item" onClick={() => setIsOpen(false)}>
                            <span className="menu-icon">👤</span>
                            My Profile
                        </Link>
                        <Link to="/dashboard" className="menu-item" onClick={() => setIsOpen(false)}>
                            <span className="menu-icon">📊</span>
                            Dashboard
                        </Link>
                        <Link to="/compare" className="menu-item" onClick={() => setIsOpen(false)}>
                            <span className="menu-icon">⚖️</span>
                            Compare ({shortlist.length})
                        </Link>
                    </nav>

                    <div className="profile-menu-footer">
                        <button className="logout-btn" onClick={handleLogout}>
                            <span className="menu-icon">🚪</span>
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
