import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { universities, formatCurrency } from '../data/universities';
import { useUserShortlist } from '../hooks/useUserShortlist';
import { useDeadlines } from '../hooks/useDeadlines';
import { useAuth } from '../context/AuthContext';
import ConfidenceBadge from '../components/ConfidenceBadge';
import { Icon } from '../components/Icon';
import './Dashboard.css';

// Import scholarships data for deadline integration
const SCHOLARSHIPS = [
    { id: 'nsp-central', name: 'National Scholarship Portal', deadline: '2026-01-31', award: '₹50K-2L', type: 'Govt' },
    { id: 'pm-scholarship', name: 'PM Scholarship Scheme', deadline: '2026-03-15', award: '₹36K', type: 'Govt' },
    { id: 'inspire', name: 'INSPIRE Scholarship', deadline: '2026-02-28', award: '₹80K', type: 'Govt' },
    { id: 'kvpy', name: 'KVPY Fellowship', deadline: '2026-02-15', award: '₹60-80K', type: 'Govt' },
    { id: 'aicte-pragati', name: 'AICTE Pragati (Girls)', deadline: '2026-01-15', award: '₹50K', type: 'Govt' },
    { id: 'tata-trust', name: 'Tata Education Trust', deadline: '2026-03-31', award: '₹50K-3L', type: 'Private' },
    { id: 'reliance-foundation', name: 'Reliance Foundation', deadline: '2026-04-15', award: '₹2-4L', type: 'Private' },
    { id: 'kind-foundation', name: 'Kind India Scholarship', deadline: '2026-03-31', award: '₹30-50K', type: 'Private' },
];

// Default shortlist for first-time users
const DEFAULT_SHORTLIST = [
    { id: 'iit-delhi', notes: 'Top choice, strong placement' },
    { id: 'iit-bombay', notes: 'Amazing campus, Mumbai location' },
    { id: 'bits-pilani', notes: 'Flexible curriculum backup' },
    { id: 'iiit-hyderabad', notes: 'Strong for CS/AI' }
];

const DEADLINE_TYPES = [
    { value: 'exam', label: 'Exam', icon: 'pencil' },
    { value: 'application', label: 'Application', icon: 'documentText' },
    { value: 'counselling', label: 'Counselling', icon: 'target' },
    { value: 'scholarship', label: 'Scholarship', icon: 'scholarship' },
    { value: 'other', label: 'Other', icon: 'pin' }
];

const APPLICATION_STATUSES = [
    { value: 'not_started', label: 'Not Started', icon: 'hourglass', color: '#8e8e93' },
    { value: 'researching', label: 'Researching', icon: 'search', color: '#007aff' },
    { value: 'applied', label: 'Applied', icon: 'paperAirplane', color: '#5856d6' },
    { value: 'interview', label: 'Interview', icon: 'microphone', color: '#ff9500' },
    { value: 'waitlisted', label: 'Waitlisted', icon: 'pause', color: '#ffcc00' },
    { value: 'accepted', label: 'Accepted', icon: 'checkCircle', color: '#34c759' },
    { value: 'rejected', label: 'Rejected', icon: 'xCircle', color: '#ff3b30' }
];

export default function Dashboard() {
    const { user, isAuthenticated, openAuthModal } = useAuth();
    const { shortlist, removeFromShortlist, updatePriority, addToShortlist, updateApplicationStatus } = useUserShortlist();
    const { deadlines, addDeadline, updateDeadline, removeDeadline, scheduleReminder } = useDeadlines();
    const [activeTab, setActiveTab] = useState('shortlist');

    // Deadline modal state
    const [showDeadlineModal, setShowDeadlineModal] = useState(false);
    const [editingDeadline, setEditingDeadline] = useState(null);
    const [deadlineForm, setDeadlineForm] = useState({
        title: '',
        date: '',
        type: 'application',
        notes: ''
    });

    // Get user display info
    const displayName = user?.name?.split(' ')[0] || 'Guest';
    const userInitial = user?.name?.[0]?.toUpperCase() || 'G';
    const userProfile = user?.profile || {};
    const userPreferences = user?.preferences || {};

    // Initialize with default shortlist if empty (first time user)
    useEffect(() => {
        if (shortlist.length === 0) {
            DEFAULT_SHORTLIST.forEach(item => {
                addToShortlist(item.id, item.notes);
            });
        }
    }, []); // Only run once on mount

    const shortlistedUniversities = shortlist
        .map(item => ({
            ...item,
            university: universities.find(u => u.id === item.id)
        }))
        .filter(item => item.university)
        .sort((a, b) => a.priority - b.priority);

    const getDaysUntil = (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date();
        const days = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
        return Math.max(0, days); // Return 0 for past dates instead of negative
    };

    const getDeadlineIcon = (type) => {
        const found = DEADLINE_TYPES.find(t => t.value === type);
        return found?.icon || 'pin';
    };

    // Handle deadline form submission
    const handleDeadlineSubmit = (e) => {
        e.preventDefault();
        if (editingDeadline) {
            updateDeadline(editingDeadline.id, deadlineForm);
        } else {
            addDeadline(deadlineForm);
        }
        setShowDeadlineModal(false);
        setEditingDeadline(null);
        setDeadlineForm({ title: '', date: '', type: 'application', notes: '' });
    };

    // Open modal for editing
    const openEditDeadline = (deadline) => {
        setEditingDeadline(deadline);
        setDeadlineForm({
            title: deadline.title,
            date: deadline.date,
            type: deadline.type,
            notes: deadline.notes || ''
        });
        setShowDeadlineModal(true);
    };

    // Open modal for new deadline
    const openNewDeadline = () => {
        setEditingDeadline(null);
        setDeadlineForm({ title: '', date: '', type: 'application', notes: '' });
        setShowDeadlineModal(true);
    };

    // Calculate totals (guard against empty list)
    const totalCost = shortlistedUniversities.length > 0
        ? shortlistedUniversities.reduce((sum, item) =>
            sum + item.university.totalCost4Year, 0) / shortlistedUniversities.length
        : 0;
    const avgPlacement = shortlistedUniversities.length > 0
        ? shortlistedUniversities.reduce((sum, item) =>
            sum + item.university.stats.placementRate.value, 0) / shortlistedUniversities.length
        : 0;

    return (
        <div className="dashboard">
            <div className="container">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="user-info">
                        <div className="user-avatar">{userInitial}</div>
                        <div className="user-details">
                            <h1>
                                {isAuthenticated
                                    ? `Welcome back, ${displayName}`
                                    : 'Your University Dashboard'}
                            </h1>
                            {isAuthenticated && userProfile.stream ? (
                                <p className="user-profile-summary">
                                    {userProfile.stream}
                                    {userProfile.jeeRank && ` • JEE Rank ${userProfile.jeeRank}`}
                                    {userPreferences.budgetMax && ` • Budget ${formatCurrency(userPreferences.budgetMax)}`}
                                </p>
                            ) : !isAuthenticated ? (
                                <p className="user-profile-summary">
                                    <button
                                        className="login-prompt-link"
                                        onClick={() => openAuthModal('login')}
                                    >
                                        Login to save your preferences
                                    </button>
                                </p>
                            ) : (
                                <p className="user-profile-summary">
                                    <Link to="/profile">Complete your profile →</Link>
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="header-actions">
                        <Link to="/tools/decision-helper" className="btn btn-secondary btn-sm">
                            <Icon name="target" size={14} /> Decision Helper
                        </Link>
                        {isAuthenticated ? (
                            <Link to="/profile" className="btn btn-ghost btn-sm"><Icon name="settings" size={14} /> Profile</Link>
                        ) : (
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => openAuthModal('signup')}
                            >
                                Sign Up
                            </button>
                        )}
                    </div>
                </header>

                {/* Quick Stats */}
                <div className="quick-stats-row">
                    <div className="quick-stat-card">
                        <span className="stat-value">{shortlist.length}</span>
                        <span className="stat-label">Shortlisted</span>
                    </div>
                    <div className="quick-stat-card">
                        <span className="stat-value">{formatCurrency(totalCost)}</span>
                        <span className="stat-label">Avg 4-Year Cost</span>
                    </div>
                    <div className="quick-stat-card">
                        <span className="stat-value">{avgPlacement.toFixed(0)}%</span>
                        <span className="stat-label">Avg Placement</span>
                    </div>
                    <div className="quick-stat-card urgent">
                        <span className="stat-value">{deadlines.filter(d => getDaysUntil(d.date) <= 14).length}</span>
                        <span className="stat-label">Urgent Deadlines</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="dashboard-layout">
                    {/* Main Panel */}
                    <main className="main-panel">
                        {/* Tabs */}
                        <div className="panel-tabs">
                            <button
                                className={`panel-tab ${activeTab === 'shortlist' ? 'active' : ''}`}
                                onClick={() => setActiveTab('shortlist')}
                            >
                                My Shortlist ({shortlist.length})
                            </button>
                            <button
                                className={`panel-tab ${activeTab === 'applications' ? 'active' : ''}`}
                                onClick={() => setActiveTab('applications')}
                            >
                                Applications
                            </button>
                            <button
                                className={`panel-tab ${activeTab === 'scholarships' ? 'active' : ''}`}
                                onClick={() => setActiveTab('scholarships')}
                            >
                                <Icon name="scholarship" size={14} /> Scholarships
                                {SCHOLARSHIPS.filter(s => getDaysUntil(s.deadline) <= 14 && getDaysUntil(s.deadline) > 0).length > 0 && (
                                    <span className="tab-badge urgent">
                                        {SCHOLARSHIPS.filter(s => getDaysUntil(s.deadline) <= 14 && getDaysUntil(s.deadline) > 0).length}
                                    </span>
                                )}
                            </button>
                            <button
                                className={`panel-tab ${activeTab === 'compare' ? 'active' : ''}`}
                                onClick={() => setActiveTab('compare')}
                            >
                                Compare
                            </button>
                        </div>

                        {/* Shortlist Tab */}
                        {activeTab === 'shortlist' && (
                            <div className="shortlist-content">
                                {shortlistedUniversities.length > 0 ? (
                                    <div className="shortlist-list">
                                        {shortlistedUniversities.map((item, index) => (
                                            <div key={item.id} className="shortlist-card">
                                                <div className="priority-controls">
                                                    <button
                                                        className="priority-btn"
                                                        onClick={() => updatePriority(item.id, 'up')}
                                                        disabled={index === 0}
                                                    >
                                                        <Icon name="chevronUp" size={14} />
                                                    </button>
                                                    <span className="priority-number">{item.priority}</span>
                                                    <button
                                                        className="priority-btn"
                                                        onClick={() => updatePriority(item.id, 'down')}
                                                        disabled={index === shortlistedUniversities.length - 1}
                                                    >
                                                        <Icon name="chevronDown" size={14} />
                                                    </button>
                                                </div>

                                                <img
                                                    src={item.university.image}
                                                    alt=""
                                                    className="shortlist-thumb"
                                                />

                                                <div className="shortlist-info">
                                                    <Link to={`/university/${item.id}`} className="shortlist-name">
                                                        {item.university.shortName}
                                                    </Link>
                                                    <p className="shortlist-location">
                                                        {item.university.city}, {item.university.state}
                                                    </p>
                                                    {item.notes && (
                                                        <p className="shortlist-notes">{item.notes}</p>
                                                    )}
                                                </div>

                                                <div className="shortlist-stats">
                                                    <div className="mini-stat">
                                                        <span className="mini-value">{formatCurrency(item.university.stats.annualCost.value)}</span>
                                                        <span className="mini-label">/year</span>
                                                    </div>
                                                    <div className="mini-stat">
                                                        <span className="mini-value">{item.university.stats.placementRate.value}%</span>
                                                        <span className="mini-label">placed</span>
                                                        <ConfidenceBadge grade={item.university.stats.placementRate.confidence} size="sm" showTooltip={false} />
                                                    </div>
                                                    <div className="mini-stat">
                                                        <span className="mini-value">{formatCurrency(item.university.stats.medianCTC.value)}</span>
                                                        <span className="mini-label">median</span>
                                                    </div>
                                                </div>

                                                <div className="shortlist-actions">
                                                    <Link to={`/university/${item.id}`} className="btn btn-secondary btn-sm">
                                                        View
                                                    </Link>
                                                    <button
                                                        className="btn btn-ghost btn-sm remove-btn"
                                                        onClick={() => removeFromShortlist(item.id)}
                                                    >
                                                        <Icon name="xMark" size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="empty-state">
                                        <div className="empty-icon"><Icon name="library" size={48} /></div>
                                        <h3>No universities shortlisted yet</h3>
                                        <p>Browse universities and add them to your shortlist</p>
                                        <Link to="/universities" className="btn btn-primary">
                                            Browse Universities
                                        </Link>
                                    </div>
                                )}

                                {shortlistedUniversities.length > 1 && (
                                    <div className="shortlist-actions-bar">
                                        <Link
                                            to={`/compare?unis=${shortlist.map(s => s.id).join(',')}`}
                                            className="btn btn-primary"
                                        >
                                            Compare All ({shortlist.length})
                                        </Link>
                                        <Link to="/tools/cost-calculator" className="btn btn-secondary">
                                            Calculate Costs
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Applications Tab */}
                        {activeTab === 'applications' && (
                            <div className="applications-content">
                                {/* Status Summary */}
                                <div className="status-summary">
                                    {APPLICATION_STATUSES.map(status => {
                                        const count = shortlistedUniversities.filter(
                                            item => (item.applicationStatus || 'not_started') === status.value
                                        ).length;
                                        return (
                                            <div
                                                key={status.value}
                                                className="status-chip"
                                                style={{ '--status-color': status.color }}
                                            >
                                                <span className="status-icon"><Icon name={status.icon} size={14} color={status.color} /></span>
                                                <span className="status-count">{count}</span>
                                                <span className="status-label">{status.label}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Application Cards */}
                                <div className="applications-list">
                                    {shortlistedUniversities.map(item => {
                                        const currentStatus = APPLICATION_STATUSES.find(
                                            s => s.value === (item.applicationStatus || 'not_started')
                                        ) || APPLICATION_STATUSES[0];

                                        return (
                                            <div key={item.id} className="application-card">
                                                <img
                                                    src={item.university.image}
                                                    alt=""
                                                    className="application-thumb"
                                                />
                                                <div className="application-info">
                                                    <Link to={`/university/${item.id}`} className="application-name">
                                                        {item.university.shortName}
                                                    </Link>
                                                    <p className="application-location">
                                                        {item.university.city}, {item.university.state}
                                                    </p>
                                                </div>
                                                <div className="application-status-control">
                                                    <select
                                                        value={item.applicationStatus || 'not_started'}
                                                        onChange={(e) => updateApplicationStatus(item.id, e.target.value)}
                                                        className="status-select"
                                                        style={{
                                                            borderColor: currentStatus.color,
                                                            color: currentStatus.color
                                                        }}
                                                        aria-label={`Application status for ${item.university.shortName}`}
                                                    >
                                                        {APPLICATION_STATUSES.map(s => (
                                                            <option key={s.value} value={s.value}>
                                                                {s.icon} {s.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {item.statusUpdatedAt && (
                                                        <span className="status-updated">
                                                            Updated {new Date(item.statusUpdatedAt).toLocaleDateString('en-IN', {
                                                                day: 'numeric',
                                                                month: 'short'
                                                            })}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {shortlistedUniversities.length === 0 && (
                                    <div className="empty-state">
                                        <div className="empty-icon"><Icon name="clipboardList" size={48} /></div>
                                        <h3>No applications to track</h3>
                                        <p>Add universities to your shortlist to track application status</p>
                                        <Link to="/universities" className="btn btn-primary">
                                            Browse Universities
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Compare Tab */}
                        {/* Scholarships Tab */}
                        {activeTab === 'scholarships' && (
                            <div className="scholarships-content">
                                <div className="scholarships-header">
                                    <h3>Scholarship Deadlines</h3>
                                    <Link to="/scholarships" className="btn btn-secondary btn-sm">
                                        View All Scholarships →
                                    </Link>
                                </div>
                                <p className="scholarships-description">
                                    Track upcoming scholarship deadlines. Visit the <Link to="/scholarships">Scholarships page</Link> to check eligibility.
                                </p>

                                <div className="scholarship-deadline-list">
                                    {SCHOLARSHIPS
                                        .filter(s => getDaysUntil(s.deadline) > 0)
                                        .sort((a, b) => getDaysUntil(a.deadline) - getDaysUntil(b.deadline))
                                        .map(scholarship => {
                                            const daysLeft = getDaysUntil(scholarship.deadline);
                                            const isUrgent = daysLeft <= 14;
                                            const isVerySoon = daysLeft <= 7;

                                            return (
                                                <div
                                                    key={scholarship.id}
                                                    className={`scholarship-deadline-card ${isUrgent ? 'urgent' : ''} ${isVerySoon ? 'very-soon' : ''}`}
                                                >
                                                    <div className="scholarship-main">
                                                        <div className="scholarship-icon"><Icon name="scholarship" size={20} /></div>
                                                        <div className="scholarship-info">
                                                            <span className="scholarship-name">{scholarship.name}</span>
                                                            <span className="scholarship-meta">
                                                                {scholarship.type} • Award: {scholarship.award}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="scholarship-deadline-info">
                                                        <div className={`days-countdown ${isVerySoon ? 'danger' : isUrgent ? 'warning' : ''}`}>
                                                            <span className="days-number">{daysLeft}</span>
                                                            <span className="days-label">days left</span>
                                                        </div>
                                                        <span className="deadline-date-text">
                                                            {new Date(scholarship.deadline).toLocaleDateString('en-IN', {
                                                                day: 'numeric',
                                                                month: 'short'
                                                            })}
                                                        </span>
                                                    </div>
                                                    <button
                                                        className="btn btn-sm btn-outline add-reminder-btn"
                                                        onClick={() => {
                                                            addDeadline({
                                                                title: `${scholarship.name} Application`,
                                                                date: scholarship.deadline,
                                                                type: 'scholarship',
                                                                notes: `Award: ${scholarship.award}`
                                                            });
                                                            alert(`✓ Reminder added for ${scholarship.name}`);
                                                        }}
                                                        title="Add to my deadlines"
                                                    >
                                                        <Icon name="bell" size={14} /> Remind Me
                                                    </button>
                                                </div>
                                            );
                                        })}

                                    {SCHOLARSHIPS.filter(s => getDaysUntil(s.deadline) > 0).length === 0 && (
                                        <div className="empty-scholarships">
                                            <p>No upcoming scholarship deadlines.</p>
                                            <Link to="/scholarships" className="btn btn-primary btn-sm">
                                                Explore Scholarships
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'compare' && (
                            <div className="compare-preview">
                                <Link to="/compare" className="compare-link-card">
                                    <div className="compare-icon"><Icon name="scale" size={32} /></div>
                                    <div className="compare-text">
                                        <h3>Compare Your Shortlisted Universities</h3>
                                        <p>Side-by-side comparison on costs, placements, and what matters to you</p>
                                    </div>
                                    <span className="compare-arrow">→</span>
                                </Link>
                            </div>
                        )}
                    </main>

                    {/* Sidebar */}
                    <aside className="sidebar">
                        {/* Upcoming Deadlines */}
                        <div className="sidebar-card">
                            <h3 className="sidebar-title">Upcoming Deadlines</h3>
                            <div className="deadlines-list">
                                {deadlines
                                    .sort((a, b) => new Date(a.date) - new Date(b.date))
                                    .slice(0, 5)
                                    .map(deadline => {
                                        const daysLeft = getDaysUntil(deadline.date);
                                        const isUrgent = daysLeft <= 14;

                                        return (
                                            <div key={deadline.id} className={`deadline-item ${isUrgent ? 'urgent' : ''}`}>
                                                <span className="deadline-icon"><Icon name={getDeadlineIcon(deadline.type)} size={16} /></span>
                                                <div className="deadline-info">
                                                    <span className="deadline-title">{deadline.title}</span>
                                                    <span className="deadline-date">
                                                        {new Date(deadline.date).toLocaleDateString('en-IN', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                </div>
                                                <div className="deadline-actions">
                                                    {isUrgent && (
                                                        <span className="days-badge">{daysLeft}d</span>
                                                    )}
                                                    <button
                                                        className="deadline-btn"
                                                        onClick={() => openEditDeadline(deadline)}
                                                        title="Edit"
                                                    >
                                                        <Icon name="edit" size={14} />
                                                    </button>
                                                    <button
                                                        className="deadline-btn danger"
                                                        onClick={() => removeDeadline(deadline.id)}
                                                        title="Delete"
                                                    >
                                                        <Icon name="xMark" size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                            </div>
                            <button className="btn btn-ghost w-full mt-3" onClick={openNewDeadline}>+ Add Deadline</button>
                        </div>

                        {/* Quick Links */}
                        <div className="sidebar-card">
                            <h3 className="sidebar-title">Quick Actions</h3>
                            <div className="quick-links">
                                <Link to="/scholarships" className="quick-link">
                                    <Icon name="scholarship" size={16} /> Find Scholarships
                                </Link>
                                <Link to="/tools/decision-helper" className="quick-link">
                                    <Icon name="target" size={16} /> Decision Helper
                                </Link>
                                <Link to="/tools/cost-calculator" className="quick-link">
                                    <Icon name="calculator" size={16} /> Cost Calculator
                                </Link>
                                <Link to="/universities" className="quick-link">
                                    <Icon name="building" size={16} /> Browse Universities
                                </Link>
                            </div>
                        </div>

                        {/* Admission Eligibility */}
                        <div className="sidebar-card">
                            <h3 className="sidebar-title">Your Eligibility</h3>
                            {isAuthenticated && userProfile.jeeRank ? (
                                <div className="eligibility-summary">
                                    <div className="eligibility-item">
                                        <span className="eligibility-label">JEE Main Rank</span>
                                        <span className="eligibility-value">~{userProfile.jeeRank}</span>
                                    </div>
                                    <div className="eligibility-item">
                                        <span className="eligibility-label">12th Percentage</span>
                                        <span className="eligibility-value">{userProfile.class12Percentage || 'N/A'}%</span>
                                    </div>
                                    <div className="eligibility-item">
                                        <span className="eligibility-label">Category</span>
                                        <span className="eligibility-value">{userProfile.category || 'General'}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="eligibility-empty">
                                    <p>Add your academic details to see eligible colleges</p>
                                    {isAuthenticated ? (
                                        <Link to="/profile" className="btn btn-secondary btn-sm w-full">
                                            Complete Profile
                                        </Link>
                                    ) : (
                                        <button
                                            className="btn btn-primary btn-sm w-full"
                                            onClick={() => openAuthModal('signup')}
                                        >
                                            Sign Up to Track
                                        </button>
                                    )}
                                </div>
                            )}
                            {isAuthenticated && userProfile.jeeRank && (
                                <Link to="/profile" className="btn btn-secondary btn-sm w-full mt-3">
                                    Edit Profile
                                </Link>
                            )}
                        </div>
                    </aside>
                </div>

                {/* Deadline Add/Edit Modal */}
                {showDeadlineModal && (
                    <div className="modal-overlay" onClick={() => setShowDeadlineModal(false)}>
                        <div className="modal-content" onClick={e => e.stopPropagation()}>
                            <h3>{editingDeadline ? 'Edit Deadline' : 'Add New Deadline'}</h3>
                            <form onSubmit={handleDeadlineSubmit}>
                                <div className="form-group">
                                    <label htmlFor="deadline-title">Title</label>
                                    <input
                                        id="deadline-title"
                                        type="text"
                                        value={deadlineForm.title}
                                        onChange={e => setDeadlineForm(f => ({ ...f, title: e.target.value }))}
                                        required
                                        placeholder="e.g., JEE Advanced Registration"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="deadline-date">Date</label>
                                    <input
                                        id="deadline-date"
                                        type="date"
                                        value={deadlineForm.date}
                                        onChange={e => setDeadlineForm(f => ({ ...f, date: e.target.value }))}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="deadline-type">Type</label>
                                    <select
                                        id="deadline-type"
                                        value={deadlineForm.type}
                                        onChange={e => setDeadlineForm(f => ({ ...f, type: e.target.value }))}
                                    >
                                        {DEADLINE_TYPES.map(t => (
                                            <option key={t.value} value={t.value}>
                                                {t.icon} {t.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="deadline-notes">Notes (optional)</label>
                                    <input
                                        id="deadline-notes"
                                        type="text"
                                        value={deadlineForm.notes}
                                        onChange={e => setDeadlineForm(f => ({ ...f, notes: e.target.value }))}
                                        placeholder="Any additional notes..."
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowDeadlineModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        {editingDeadline ? 'Update Deadline' : 'Add Deadline'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
